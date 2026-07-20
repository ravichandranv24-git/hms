const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/common/login.page');
const { AdminDashboardPage } = require('../../pages/admin/dashboard.page');
const { readJSON } = require('../../utils/dataReader');

const loginData = readJSON('data/admin/login.json');

test.describe('Admin Login', () => {
  test('valid admin credentials logs in and shows dashboard', async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new AdminDashboardPage(page);

    await login.gotoAdminLogin();
    await login.login(loginData.valid.username, loginData.valid.password);

    await expect(page).toHaveURL(/admin\/dashboard\.php/);
    await expect(dashboard.heading).toBeVisible();
    await expect(dashboard.manageUsersCard).toBeVisible();
    await expect(dashboard.manageDoctorsCard).toBeVisible();
    await expect(dashboard.appointmentsCard).toBeVisible();
    await expect(dashboard.managePatientsCard).toBeVisible();
  });

  test('invalid password shows an error and stays on login page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoAdminLogin();
    await login.login(loginData.invalidPassword.username, loginData.invalidPassword.password);

    await expect(page).toHaveURL(/admin\/$/);
    await expect(login.errorMessage).toBeVisible();
  });

  test('invalid username shows an error and stays on login page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoAdminLogin();
    await login.login(loginData.invalidUsername.username, loginData.invalidUsername.password);

    await expect(page).toHaveURL(/admin\/$/);
    await expect(login.errorMessage).toBeVisible();
  });

  test('empty credentials keep user on login page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.gotoAdminLogin();
    await login.login(loginData.empty.username, loginData.empty.password);

    await expect(page).toHaveURL(/admin\/$/);
  });
});
