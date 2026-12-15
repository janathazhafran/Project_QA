const { defineConfig } = require('cypress');

const phase = process.env.REPORT_PHASE === 'retest' ? 'retest' : 'initial';
const phaseLabel = phase === 'retest' ? 'Retest' : 'Initial Run';

module.exports = defineConfig({
  projectId: 'fervent-apparel-qa',
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: `cypress/reports/${phase}`,
    charts: true,
    reportPageTitle: `Laporan Cypress (${phaseLabel}) — Fervent Apparel`,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    saveJson: true,
    overwrite: true,
    html: true
  },
  e2e: {
    baseUrl: 'https://fervent-apparel.onrender.com',
    viewportWidth: 1440,
    viewportHeight: 900,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    responseTimeout: 30000,
    requestTimeout: 30000,
    video: true,
    screenshotOnRunFailure: true,
    screenshotsFolder: `cypress/screenshots/${phase}`,
    videosFolder: `cypress/videos/${phase}`,
    env: {
      runPhase: phase,
      runPhaseLabel: phaseLabel
    },
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    }
  }
});
