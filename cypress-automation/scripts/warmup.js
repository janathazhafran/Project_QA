const fs = require('fs');
const path = require('path');

const TARGET_URL = process.env.BASE_URL || 'https://fervent-apparel.onrender.com/';
const MAX_WAIT_MS = Number(process.env.WARMUP_TIMEOUT_MS || 120000);
const POLL_INTERVAL_MS = 4000;

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function warmup() {
  const startedAt = Date.now();
  const attempts = [];
  console.log(`[warmup] Memeriksa kesiapan ${TARGET_URL} (batas waktu ${MAX_WAIT_MS / 1000} detik)...`);

  while (Date.now() - startedAt < MAX_WAIT_MS) {
    const attemptStart = Date.now();
    try {
      const response = await fetch(TARGET_URL, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(25000),
        headers: {
          'User-Agent': 'FerventApparel-QA-Warmup/1.0'
        }
      });
      const text = await response.text();
      const durationMs = Date.now() - attemptStart;
      const isLoadingPage = text.includes('Application loading');

      attempts.push({
        timestamp: new Date().toISOString(),
        status: response.status,
        durationMs,
        isLoadingPage
      });

      console.log(
        `[warmup] Percobaan #${attempts.length}: HTTP ${response.status} (${durationMs} ms)${isLoadingPage ? ' [Render cold start]' : ''}`
      );

      if (response.status === 200 && !isLoadingPage) {
        const totalMs = Date.now() - startedAt;
        console.log(`[warmup] Aplikasi siap dalam ${totalMs} ms (${attempts.length} percobaan).`);

        const reportDir = path.join(__dirname, '..', 'cypress', 'reports');
        fs.mkdirSync(reportDir, { recursive: true });
        fs.writeFileSync(
          path.join(reportDir, 'last-warmup.json'),
          JSON.stringify(
            {
              targetUrl: TARGET_URL,
              ready: true,
              checkedAt: new Date().toISOString(),
              totalElapsedMs: totalMs,
              attemptCount: attempts.length,
              attempts
            },
            null,
            2
          )
        );
        return;
      }
    } catch (err) {
      const durationMs = Date.now() - attemptStart;
      attempts.push({
        timestamp: new Date().toISOString(),
        status: null,
        durationMs,
        error: err.message
      });
      console.log(`[warmup] Percobaan #${attempts.length} gagal sementara: ${err.message} (${durationMs} ms)`);
    }

    await sleep(POLL_INTERVAL_MS);
  }

  console.error(`[warmup] Gagal: aplikasi belum siap setelah ${MAX_WAIT_MS / 1000} detik.`);
  const reportDir = path.join(__dirname, '..', 'cypress', 'reports');
  fs.mkdirSync(reportDir, { recursive: true });
  fs.writeFileSync(
    path.join(reportDir, 'last-warmup.json'),
    JSON.stringify(
      {
        targetUrl: TARGET_URL,
        ready: false,
        checkedAt: new Date().toISOString(),
        totalElapsedMs: Date.now() - startedAt,
        attemptCount: attempts.length,
        attempts
      },
      null,
      2
    )
  );
  process.exit(1);
}

warmup();
