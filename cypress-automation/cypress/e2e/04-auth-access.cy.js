// PIC: Tino Widiansyah (24670132) — Jira & Documentation Coordinator
// Fitur 4: Autentikasi (/login, /register, /forgot-password) & Proteksi Akses

describe('F4 — Autentikasi & Proteksi Akses', () => {
  let data;

  before(() => {
    cy.fixture('testData').then((fixture) => {
      data = fixture;
    });
  });

  it('TC-AUTH-01 [Positif]: Halaman auth memuat token CSRF, toggle visibilitas sandi berfungsi, dan tautan silang valid', () => {
    // Isolasi terukur: pada TC positif komponen UI ini, hanya exception Alpine yang sudah diketahui
    // dicatat agar pengujian DOM/CSRF/toggle tetap berjalan terpisah dari TC-AUTH-03.
    const isolatedAlpineErrors = [];
    cy.on('uncaught:exception', (err) => {
      if (/emailError|passwordError|errorMessage|Script error/i.test(err.message)) {
        isolatedAlpineErrors.push(err.message);
        Cypress.log({ name: 'isolated-bug', message: `Dicatat untuk TC-AUTH-03: ${err.message}` });
        return false;
      }
      return true;
    });

    cy.visit(data.auth.loginPath);
    cy.get('input[name="_token"]').should('exist').invoke('val').should('not.be.empty');

    // Verifikasi toggle tampilkan/sembunyikan kata sandi
    cy.get('#password').should('have.attr', 'type', 'password');
    cy.get('#password')
      .parent()
      .find('button')
      .first()
      .click();
    cy.get('#password').should('have.attr', 'type', 'text');
    cy.get('#password')
      .parent()
      .find('button')
      .first()
      .click();
    cy.get('#password').should('have.attr', 'type', 'password');

    // Verifikasi tautan silang ke /register dan /forgot-password/direct
    cy.get('a[href*="/register"]').should('be.visible');
    cy.get('a[href*="/forgot-password"]').should('be.visible');

    // Verifikasi /register dan /forgot-password dapat diakses dengan token CSRF
    [data.auth.registerPath, data.auth.forgotPasswordPath].forEach((route) => {
      cy.request({ url: route, failOnStatusCode: false }).then((res) => {
        expect(res.status, `${route} harus mengembalikan HTTP 200`).to.equal(200);
        expect(String(res.body), `${route} harus memuat input token CSRF (_token)`).to.include('name="_token"');
      });
    });
  });

  it('TC-AUTH-02 [Positif]: Rute privat mengalihkan pengguna belum login (guest) ke /login', () => {
    const failures = [];

    cy.wrap(data.auth.protectedRoutes)
      .each((route) => {
        cy.request({
          url: route,
          followRedirect: false,
          failOnStatusCode: false,
          timeout: 30000
        }).then((res) => {
          const location = String(res.headers.location || '');
          const redirectedToLogin = (res.status === 301 || res.status === 302) && location.includes('/login');
          if (!redirectedToLogin) {
            failures.push(`${route} -> HTTP ${res.status} (Location: "${location || '-'}")`);
          }
        });
      })
      .then(() => {
        expect(
          failures,
          `Rute privat gagal mengalihkan guest ke /login: ${failures.join(' | ')}`
        ).to.have.length(0);
      });
  });

  it('TC-AUTH-03 [Negatif]: Halaman /login bebas galat runtime JS dan menolak submit kosong/format email tidak valid', () => {
    const runtimeErrors = [];
    const consoleErrors = [];

    // Tangkap seluruh uncaught exception untuk dilaporkan secara utuh di akhir test case
    cy.on('uncaught:exception', (err) => {
      runtimeErrors.push(err.message);
      return false;
    });

    cy.visit(data.auth.loginPath, {
      onBeforeLoad(win) {
        cy.stub(win.console, 'error').callsFake((...args) => {
          consoleErrors.push(args.map((item) => (item && item.message ? item.message : String(item))).join(' '));
        });
      }
    });

    // Uji 1 (non-destruktif): submit formulir kosong (selektor spesifik ke form /login)
    cy.get('input#email').clear();
    cy.get('input#password').clear();
    cy.get('form[action*="/login"] button[type="submit"]').first().click();
    cy.location('pathname').should('eq', data.auth.loginPath);

    // Uji 2 (non-destruktif): submit format email tidak valid
    cy.get('input#email').clear().type(data.auth.invalidLoginFormat.email);
    cy.get('input#password').clear().type(data.auth.invalidLoginFormat.password);
    cy.get('form[action*="/login"] button[type="submit"]').first().click();
    cy.location('pathname').should('eq', data.auth.loginPath);

    cy.then(() => {
      const uniqueRuntime = [...new Set(runtimeErrors)];
      const alpineConsole = [...new Set(consoleErrors)].filter((msg) =>
        /Alpine Expression Error|ReferenceError|emailError|passwordError|errorMessage/i.test(msg)
      );

      expect(
        uniqueRuntime.length + alpineConsole.length,
        `Ditemukan galat runtime JavaScript pada /login. Uncaught: [${uniqueRuntime.join(' || ')}] | Console: [${alpineConsole.join(' || ')}]`
      ).to.equal(0);
    });
  });
});
