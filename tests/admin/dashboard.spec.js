const { test, expect } = require('../../fixtures/roleFixtures');
const { AdminDashboardPage } = require('../../pages/admin/dashboard.page');

test.describe('Admin Dashboard', () => {
  test('dashboard loads with all stat cards after login', async ({ adminPage }) => {
    const dashboard = new AdminDashboardPage(adminPage);

    await expect(dashboard.heading).toBeVisible();
    await expect(dashboard.totalUsersCount).toBeVisible();
    await expect(dashboard.totalDoctorsCount).toBeVisible();
    await expect(dashboard.totalAppointmentsCount).toBeVisible();
    await expect(dashboard.totalPatientsCount).toBeVisible();
    await expect(dashboard.totalNewQueriesCount).toBeVisible();
  });

  test.only('sidebar navigation items are visible', async ({ adminPage }) => {
    const dashboard = new AdminDashboardPage(adminPage);

    await expect(dashboard.sidebarDoctors).toBeVisible();
    await expect(dashboard.sidebarUsers).toBeVisible();
    await expect(dashboard.sidebarPatients).toBeVisible();
    await expect(dashboard.sidebarAppointmentHistory).toBeVisible();
  });
});
