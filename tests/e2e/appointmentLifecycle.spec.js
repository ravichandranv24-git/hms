const { test, expect } = require('../../fixtures/roleFixtures');
const { PatientDashboardPage } = require('../../pages/patient/dashboard.page');
const { BookAppointmentPage } = require('../../pages/patient/bookAppointment.page');
const { PatientAppointmentHistoryPage } = require('../../pages/patient/appointmentHistory.page');
const { DoctorAppointmentHistoryPage } = require('../../pages/doctor/appointmentHistory.page');
const { AdminDashboardPage } = require('../../pages/admin/dashboard.page');

/**
 * This is the framework's flagship test: it proves the 3 role-based page-object
 * sets actually interoperate against one shared piece of server state (an appointment),
 * not just that each role's UI loads in isolation.
 *
 * Uses 3 separate browser contexts (one per fixture) so sessions don't collide.
 */
test.describe('E2E - Appointment lifecycle across roles', () => {
  test('patient books an appointment, doctor sees it, admin count reflects it', async ({
    patientPage,
    doctorPage,
    adminPage,
  }) => {
    const appt = {
      specialization: 'ENT',
      doctorName: 'Anuj kumar',
      date: '2026-08-10',
      time: '10:00 AM',
    };

    // 1. Admin: capture the "before" appointment count.
    const adminDashboard = new AdminDashboardPage(adminPage);
    await adminDashboard.goto();
    const countBefore = await adminDashboard.getCount(adminDashboard.totalAppointmentsCount);

    // 2. Patient: book the appointment.
    const patientDashboard = new PatientDashboardPage(patientPage);
    const bookAppointment = new BookAppointmentPage(patientPage);
    await patientDashboard.openBookAppointment();
    await bookAppointment.bookAppointment(appt);

    // 3. Doctor: the new appointment should show up as Active in their history.
    const doctorHistory = new DoctorAppointmentHistoryPage(doctorPage);
    await doctorHistory.goto();
    const dateTimeLabel = `${appt.date} / ${appt.time}`;
    await expect(doctorHistory.getRow('John Doe', dateTimeLabel)).toBeVisible();

    // 4. Admin: total appointment count should have incremented by 1.
    await adminDashboard.goto();
    const countAfter = await adminDashboard.getCount(adminDashboard.totalAppointmentsCount);
    expect(countAfter).toBe(countBefore + 1);

    // 5. Patient: cancel it, confirm doctor sees "Cancel by Patient".
    const patientHistory = new PatientAppointmentHistoryPage(patientPage);
    await patientHistory.goto();
    await patientHistory.cancelAppointment(appt.doctorName, dateTimeLabel);

    await doctorHistory.goto();
    const statusOnDoctorSide = await doctorHistory.getStatus('John Doe', dateTimeLabel);
    expect(statusOnDoctorSide).toBe('Cancel by Patient');
  });
});
