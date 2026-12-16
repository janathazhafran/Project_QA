// Custom commands untuk pengujian non-destruktif Fervent Apparel

Cypress.Commands.add('warmupApp', (maxWaitMs = 120000) => {
  const startedAt = Date.now();

  function check() {
    return cy
      .request({
        url: '/',
        failOnStatusCode: false,
        timeout: 30000
      })
      .then((res) => {
        const bodyText = typeof res.body === 'string' ? res.body : JSON.stringify(res.body);
        const ready = res.status === 200 && !bodyText.includes('Application loading');
        if (ready) {
          return res;
        }
        if (Date.now() - startedAt >= maxWaitMs) {
          throw new Error(`Aplikasi belum siap setelah ${maxWaitMs / 1000} detik (status terakhir: HTTP ${res.status}).`);
        }
        cy.wait(3000);
        return check();
      });
  }

  return check();
});

Cypress.Commands.add('checkRoutesNoServerError', (routes) => {
  const results = [];

  return cy
    .wrap(routes)
    .each((route) => {
      cy.request({
        url: route,
        failOnStatusCode: false,
        followRedirect: true,
        timeout: 30000
      }).then((res) => {
        const bodyText = typeof res.body === 'string' ? res.body : '';
        const hasServerErrorText = /500\s*[\n\r]*\s*Server Error/i.test(bodyText) || /<title>\s*Server Error\s*<\/title>/i.test(bodyText);
        results.push({
          route,
          status: res.status,
          hasServerErrorText
        });
      });
    })
    .then(() => results);
});

Cypress.Commands.add('assertLoadedImagesValid', () => {
  return cy.get('img').then(($imgs) => {
    const uniqueUrls = [...new Set($imgs.toArray().map((img) => img.currentSrc || img.getAttribute('src')).filter(Boolean))];
    const brokenImages = [];

    expect(uniqueUrls.length, 'Jumlah sumber gambar unik pada halaman').to.be.greaterThan(0);

    return cy
      .wrap(uniqueUrls)
      .each((src) => {
        if (/^https?:\/\//i.test(src) || src.startsWith('/')) {
          cy.request({
            url: src,
            failOnStatusCode: false,
            timeout: 20000
          }).then((res) => {
            if (res.status >= 400) {
              brokenImages.push(`${src} (HTTP ${res.status})`);
            }
          });
        }
      })
      .then(() => {
        // Periksa juga gambar eager yang sudah selesai dimuat di DOM
        $imgs.each((_, img) => {
          if (img.complete && img.getAttribute('src') && img.naturalWidth === 0) {
            brokenImages.push(`${img.getAttribute('src')} (naturalWidth = 0)`);
          }
        });

        expect(
          brokenImages,
          `Ditemukan gambar rusak atau gagal dimuat: ${brokenImages.join(', ')}`
        ).to.have.length(0);
      });
  });
});
