const { test, expect } = require('../../fixtures/roleFixtures');
const { DoctorDashboardPage } = require('../../pages/doctor/dashboard.page');
const { DoctorAppointmentHistoryPage } = require('../../pages/doctor/appointmentHistory.page');

test.describe('Doctor - Appointment History', () => {
  test('doctor can view appointment history from dashboard', async ({ doctorPage }) => {
    const dashboard = new DoctorDashboardPage(doctorPage);
    const history = new DoctorAppointmentHistoryPage(doctorPage);

    await dashboard.openAppointmentHistory();

    await expect(doctorPage).toHaveURL(/doctor\/appointment-history\.php/);
    await expect(history.heading).toBeVisible();
    await expect(history.tableRows.first()).toBeVisible();
  });

  test('doctor can cancel an active appointment', async ({ doctorPage }) => {
    const history = new DoctorAppointmentHistoryPage(doctorPage);
    await history.goto();

    // NOTE: adjust patientName/dateTime to a row that is genuinely "Active"
    // in your current test data before running this against the live server.
    const patientName = 'John Doe';
    const dateTime = '2026-07-18 / 6:45 PM';

    if (await history.isActive(patientName, dateTime)) {
      await history.cancelAppointment(patientName, dateTime);
      const status = await history.getStatus(patientName, dateTime);
      expect(status).toMatch(/Cancel/);
    } else {
      test.skip(true, 'No active appointment matching the given row at test time');
    }
  });
});
