// PIC: Janatha Zhafran Indra Purnama (24670114) — PM / QA Lead
// Fitur 1: Beranda (/), Navigasi Global & Pencarian Produk

describe('F1 — Beranda, Navigasi Global & Pencarian Produk', () => {
  let data;

  before(() => {
    cy.fixture('testData').then((fixture) => {
      data = fixture;
    });
  });

  it('TC-HOME-01 [Positif]: Memuat beranda, navbar, hero carousel, bagian utama, dan aset gambar valid', () => {
    cy.visit(data.home.path);
    cy.title().should('include', data.home.expectedTitle);

    // Pastikan seluruh tautan utama pada header/navbar tersedia (regex case-insensitive karena teks memakai CSS uppercase)
    cy.get('header').within(() => {
      data.home.navLinks.forEach((label) => {
        cy.contains('a', new RegExp(`^\\s*${label}\\s*$`, 'i')).should('be.visible');
      });
    });

    // Pastikan kontrol hero carousel (3 slide) tersedia via atribut aria-label
    cy.get('button[aria-label="Slide 1"]').should('exist');
    cy.get('button[aria-label="Slide 2"]').should('exist');
    cy.get('button[aria-label="Slide 3"]').should('exist');

    // Pastikan bagian katalog ringkas di beranda tampil (scroll untuk memicu visibilitas section)
    cy.contains('h2', /brand highlights/i).scrollIntoView().should('be.visible');
    cy.contains('h2', /new release/i).scrollIntoView().should('be.visible');
    cy.contains('h2', /all collection/i).scrollIntoView().should('be.visible');

    // Verifikasi seluruh sumber gambar unik merespons HTTP < 400 dan tidak rusak
    cy.assertLoadedImagesValid();
  });

  it('TC-HOME-02 [Negatif]: Pencarian global produk (GET /collections?q=Blazer) tidak memicu HTTP 500', () => {
    cy.visit(data.home.path);

    // Buka overlay pencarian melalui tombol header
    cy.get('header').within(() => {
      cy.get('button[aria-label*="Cari"], button[title*="Cari"]').first().click({ force: true });
    });

    cy.get('input[name="q"]').should('be.visible').clear().type(data.home.searchKeyword);
    cy.get('input[name="q"]').closest('form').should('have.attr', 'action').and('include', '/collections');

    // Periksa status HTTP aktual secara diagnostik tanpa menghentikan skrip di level Cypress
    cy.request({
      url: data.home.searchPath,
      failOnStatusCode: false,
      timeout: 30000
    }).then((res) => {
      const bodyText = typeof res.body === 'string' ? res.body : '';
      const isServerErrorPage = /Server Error/i.test(bodyText) && res.status >= 500;

      // Kunjungi halaman hasil terlebih dahulu agar screenshot kegagalan menampilkan halaman 500 aktual
      if (res.status >= 500) {
        cy.visit(data.home.searchPath, { failOnStatusCode: false });
      }

      cy.then(() => {
        expect(
          res.status,
          `Pencarian global ${data.home.searchPath} mengembalikan HTTP ${res.status} (diharapkan < 500 dan bukan halaman Server Error).`
        ).to.be.lessThan(500);
        expect(isServerErrorPage, 'Halaman tidak boleh menampilkan 500 Server Error').to.equal(false);
      });
    });
  });

  it('TC-HOME-03 [Negatif]: Seluruh tautan kategori utama di navbar tidak mengembalikan HTTP 500 atau 404', () => {
    cy.checkRoutesNoServerError(data.home.categoryRoutes).then((results) => {
      const failedRoutes = results.filter((item) => item.status >= 400 || item.hasServerErrorText);

      if (failedRoutes.length > 0) {
        cy.visit(failedRoutes[0].route, { failOnStatusCode: false });
      }

      cy.then(() => {
        const detail = failedRoutes.map((item) => `${item.route} -> HTTP ${item.status}`).join('; ');
        expect(
          failedRoutes,
          `Ditemukan rute kategori utama gagal diakses: ${detail}`
        ).to.have.length(0);
      });
    });
  });
});
