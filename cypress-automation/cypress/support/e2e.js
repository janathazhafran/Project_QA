// Konfigurasi global Cypress & registrasi cypress-mochawesome-reporter
import './commands';
import 'cypress-mochawesome-reporter/register';

// Catatan QA: uncaught:exception SENGAJA TIDAK ditekan secara global
// agar galat runtime nyata pada aplikasi (seperti Alpine.js ReferenceError di /login)
// tetap tertangkap secara objektif saat pengujian.
