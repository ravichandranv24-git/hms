const { test, expect } = require('../../fixtures/roleFixtures');
const { PatientDashboardPage } = require('../../pages/patient/dashboard.page');
const { PatientAppointmentHistoryPage } = require('../../pages/patient/appointmentHistory.page');

test.describe('Patient - Appointment History', () => {
  test('patient can view appointment history from dashboard', async ({ patientPage }) => {
    const dashboard = new PatientDashboardPage(patientPage);
    const history = new PatientAppointmentHistoryPage(patientPage);

    await dashboard.openAppointmentHistory();

    await expect(patientPage).toHaveURL(/appointment-history\.php/);
    await expect(history.heading).toBeVisible();
    await expect(history.tableRows.first()).toBeVisible();
  });

  test('patient can cancel an active appointment', async ({ patientPage }) => {
    const history = new PatientAppointmentHistoryPage(patientPage);
    await history.goto();

    const doctorName = 'Anuj kumar';
    const dateTime = '2026-07-18 / 6:45 PM';

    if (await history.isActive(doctorName, dateTime)) {
      await history.cancelAppointment(doctorName, dateTime);
      const status = await history.getStatus(doctorName, dateTime);
      expect(status).toMatch(/Cancel/);
    } else {
      test.skip(true, 'No active appointment matching the given row at test time');
    }
  });
});
