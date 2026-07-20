const { test, expect } = require('../../fixtures/roleFixtures');
const { ManageDoctorsPage } = require('../../pages/admin/manageDoctors.page');
const { AdminDashboardPage } = require('../../pages/admin/dashboard.page');
const { readJSON } = require('../../utils/dataReader');

const doctors = readJSON('data/admin/doctors.json');

test.describe('Admin - Manage Doctors (data-driven)', () => {
  for (const doctor of doctors) {
    test(`add doctor - ${doctor.name} (${doctor.specialization})`, async ({ adminPage }) => {
      const dashboard = new AdminDashboardPage(adminPage);
      const manageDoctors = new ManageDoctorsPage(adminPage);

      await dashboard.clickElement(dashboard.sidebarDoctors);
      await manageDoctors.addDoctor(doctor);

      await expect(manageDoctors.getRowByDoctorName(doctor.name)).toBeVisible();
    });
  }
});
