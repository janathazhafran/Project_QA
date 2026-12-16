// PIC: Hidayat Shidiq Rahmadhani (24670116) — Automation Engineer Lead
// Fitur 2: Koleksi Editorial (/collections-page) & Detail Produk

describe('F2 — Koleksi Editorial (/collections-page) & Detail Produk', () => {
  let data;

  before(() => {
    cy.fixture('testData').then((fixture) => {
      data = fixture;
    });
  });

  it('TC-COL-01 [Positif]: Memuat halaman /collections-page, statistik kurasi, tab filter kategori, dan carousel spotlight', () => {
    cy.visit(data.collections.editorialPath);
    cy.title().should('include', 'Collections');
    cy.contains(/HOME/i).should('be.visible');
    cy.get('h1').should('be.visible');

    // Verifikasi kartu statistik editorial tampil
    cy.contains(/12/i).should('be.visible');
    cy.contains(/96/i).should('be.visible');

    // Uji interaksi seluruh tab filter secara berurutan
    data.collections.filterTabs.forEach((tabLabel) => {
      cy.contains('button', new RegExp(`^\\s*${tabLabel}\\s*$`, 'i'))
        .scrollIntoView()
        .should('be.visible')
        .click();
    });

    // Pastikan tombol navigasi carousel spotlight dapat diklik jika tersedia
    cy.get('button').then(($btns) => {
      const nextBtn = $btns
        .toArray()
        .find((el) => /next|berikut|slide berikutnya/i.test(`${el.getAttribute('aria-label') || ''} ${el.textContent || ''}`));
      if (nextBtn) {
        cy.wrap(nextBtn).scrollIntoView().click({ force: true });
      }
    });
  });

  it('TC-COL-02 [Negatif]: Rute katalog utama (/collections) dan detail produk dari beranda tidak mengembalikan HTTP 500', () => {
    const routes = [data.collections.catalogPath, data.collections.productSlugPath];

    cy.checkRoutesNoServerError(routes).then((results) => {
      const failedRoutes = results.filter((item) => item.status >= 500 || item.hasServerErrorText);

      if (failedRoutes.length > 0) {
        cy.visit(failedRoutes[0].route, { failOnStatusCode: false });
      }

      cy.then(() => {
        const detail = failedRoutes.map((item) => `${item.route} -> HTTP ${item.status}`).join('; ');
        expect(
          failedRoutes,
          `Rute katalog/detail produk mengalami kesalahan server: ${detail}`
        ).to.have.length(0);
      });
    });
  });

  it('TC-COL-03 [Negatif]: Pencarian koleksi tanpa hasil & integritas tautan CTA utama (bukan "#")', () => {
    cy.visit(data.collections.editorialPath);
    const findings = [];

    // 1. Uji input pencarian yang terlihat (DOM memiliki 2 input: desktop & mobile)
    cy.get('input[placeholder*="Cari koleksi"]')
      .filter(':visible')
      .first()
      .scrollIntoView()
      .clear()
      .type(data.collections.unknownKeyword);
    cy.wait(400);

    cy.get('body').then(($body) => {
      const text = $body.text();
      const hasEmptyFeedback = /tidak ditemukan|tidak ada koleksi|no result|0 hasil|kosong/i.test(text);
      if (!hasEmptyFeedback) {
        findings.push(
          `Pencarian "${data.collections.unknownKeyword}" tidak menampilkan pesan hasil kosong (empty state) yang jelas`
        );
      }

      // 2. Periksa atribut href CTA utama di dalam <main>
      const mainLinks = $body.find('main a').toArray();
      data.collections.ctaLabels.forEach((label) => {
        const matched = mainLinks.find((el) => (el.textContent || '').trim().toUpperCase().includes(label));
        if (!matched) {
          findings.push(`CTA "${label}" tidak ditemukan sebagai tautan <a> pada area <main>`);
        } else {
          const href = (matched.getAttribute('href') || '').trim();
          if (!href || href === '#' || href.startsWith('javascript:')) {
            findings.push(`CTA "${label}" mengarah ke tautan buntu (href="${href}")`);
          }
        }
      });

      expect(
        findings,
        `Ditemukan ketidaksesuaian pada /collections-page: ${findings.join(' | ')}`
      ).to.have.length(0);
    });
  });
});
