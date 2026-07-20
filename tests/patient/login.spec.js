const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/common/login.page');
const { PatientDashboardPage } = require('../../pages/patient/dashboard.page');
const { readJSON } = require('../../utils/dataReader');

const loginData = readJSON('data/patient/login.json');

test.describe('Patient Login', () => {
  test('valid patient credentials logs in and shows dashboard', async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new PatientDashboardPage(page);

    await login.gotoPatientLogin();
    await login.login(loginData.valid.username, loginData.valid.password);

    await expect(page).toHaveURL(/dashboard\.php/);
    await expect(dashboard.heading).toBeVisible();
    await expect(dashboard.myProfileCard).toBeVisible();
    await expect(dashboard.myAppointmentsCard).toBeVisible();
    await expect(dashboard.bookMyAppointmentCard).toBeVisible();
  });

  test('invalid password shows an error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoPatientLogin();
    await login.login(loginData.invalidPassword.username, loginData.invalidPassword.password);

    await expect(page).toHaveURL(/user-login\.php/);
    await expect(login.errorMessage).toBeVisible();
  });

  test('"Create an account" link is visible for unregistered users', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoPatientLogin();

    await expect(login.createAccountLink).toBeVisible();
  });
});
