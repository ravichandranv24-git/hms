require('dotenv').config();
const base = require('@playwright/test');
const { LoginPage } = require('../pages/common/login.page');


const test = base.test.extend({
  adminPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.gotoAdminLogin();
    await login.login(process.env.ADMIN_USER, process.env.ADMIN_PASS);
    await page.waitForURL('**/admin/dashboard.php');
    await use(page);
  },

  doctorPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.gotoDoctorLogin();
    await login.login(process.env.DOCTOR_USER, process.env.DOCTOR_PASS);
    await page.waitForURL('**/doctor/dashboard.php');
    await use(page);
  },

  patientPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.gotoPatientLogin();
    await login.login(process.env.PATIENT_USER, process.env.PATIENT_PASS);
    await page.waitForURL('**/dashboard.php');
    await use(page);
  },
});

module.exports = { test, expect: base.expect };
