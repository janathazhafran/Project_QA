// PIC: Muhammad Akbar Ramadhan (24670121) — Manual & Bug Analyst Lead
// Fitur 3: Keranjang Belanja (/cart) & Validasi Voucher/Checkout

describe('F3 — Keranjang Belanja (/cart) & Validasi Voucher/Checkout', () => {
  let data;

  before(() => {
    cy.fixture('testData').then((fixture) => {
      data = fixture;
    });
  });

  it('TC-CART-01 [Positif]: Menampilkan empty state keranjang kosong, indikator mode normal, dan total Rp0', () => {
    cy.visit(data.cart.path);
    cy.title().should('include', data.cart.expectedTitlePart);
    cy.contains(data.cart.expectedEmptyText).should('be.visible');
    cy.contains(new RegExp(data.cart.expectedNormalModeText, 'i')).should('be.visible');
    cy.contains('a', /JELAJAHI KOLEKSI/i).should('have.attr', 'href').and('include', '/collections');
    cy.contains(/Rp\s*0/).should('be.visible');
  });

  it('TC-CART-02 [Positif]: Toggle promo Combine Fashion dan tombol hapus voucher merespons tanpa galat JS', () => {
    cy.visit(data.cart.path);

    // Uji toggle mode Combine Fashion (state klien, non-destruktif)
    cy.contains('button, a', /MAU COBA COMBINE/i).should('be.visible').click();
    cy.wait(300);

    // Uji tombol hapus voucher ("×") jika tersedia dan pastikan input voucher menjadi kosong
    cy.get('input[placeholder*="voucher" i]').then(($input) => {
      expect($input.length, 'Kolom input kode voucher harus tersedia').to.be.greaterThan(0);

      cy.get('button').then(($buttons) => {
        const removeBtn = $buttons
          .toArray()
          .find((el) => {
            const label = `${el.getAttribute('aria-label') || ''} ${el.getAttribute('title') || ''} ${(el.textContent || '').trim()}`;
            return /hapus voucher/i.test(label) || label.trim() === '×';
          });

        expect(removeBtn, 'Tombol hapus voucher (×) harus tersedia').to.exist;
        cy.wrap(removeBtn).click({ force: true });
        cy.get('input[placeholder*="voucher" i]').should('have.value', '');
      });
    });
  });

  it('TC-CART-03 [Negatif]: Keranjang kosong tidak boleh prefill voucher, ongkir hardcoded, atau mengaktifkan checkout', () => {
    cy.visit(data.cart.path);
    const findings = [];

    cy.get('input[placeholder*="voucher" i]').then(($input) => {
      const val = String($input.val() || '').trim();
      if (val.toUpperCase() === data.cart.forbiddenPrefillVoucher) {
        findings.push(`Input kode voucher terisi otomatis "${val}" padahal keranjang kosong`);
      }
    });

    cy.get('body').then(($body) => {
      const text = $body.text();
      if (text.includes(data.cart.forbiddenHardcodedShipping)) {
        findings.push(`Estimasi ongkir menampilkan kode hardcoded "${data.cart.forbiddenHardcodedShipping}" pada keranjang kosong`);
      }
      if (text.includes(data.cart.forbiddenHardcodedCity)) {
        findings.push(`Estimasi ongkir menampilkan kota hardcoded "${data.cart.forbiddenHardcodedCity}" tanpa alamat pengguna`);
      }

      const checkoutEl = $body
        .find('a, button')
        .toArray()
        .find((el) => /LANJUT KE PEMBAYARAN/i.test(el.textContent || ''));

      if (checkoutEl) {
        const tag = checkoutEl.tagName.toLowerCase();
        const isDisabled =
          checkoutEl.hasAttribute('disabled') ||
          checkoutEl.getAttribute('aria-disabled') === 'true' ||
          /pointer-events-none|cursor-not-allowed/.test(checkoutEl.className || '');
        const href = checkoutEl.getAttribute('href') || '';

        if (!isDisabled && tag === 'a' && href.includes('/checkout')) {
          findings.push(`Tautan "LANJUT KE PEMBAYARAN" tetap aktif menuju "${href}" meski keranjang berisi 0 item`);
        }
      }

      expect(
        findings,
        `Pelanggaran validasi keranjang kosong: ${findings.join(' | ')}`
      ).to.have.length(0);
    });
  });
});
