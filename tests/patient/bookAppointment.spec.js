const { test, expect } = require('../../fixtures/roleFixtures');
const { PatientDashboardPage } = require('../../pages/patient/dashboard.page');
const { BookAppointmentPage } = require('../../pages/patient/bookAppointment.page');
const { readJSON } = require('../../utils/dataReader');

const appointments = readJSON('data/patient/bookAppointment.json');

test.describe('Patient - Book Appointment (data-driven)', () => {
  for (const appt of appointments) {
    test(`book appointment with ${appt.doctorName} (${appt.specialization})`, async ({ patientPage }) => {
      const dashboard = new PatientDashboardPage(patientPage);
      const bookAppointment = new BookAppointmentPage(patientPage);

      await dashboard.openBookAppointment();
      await bookAppointment.selectSpecialization(appt.specialization);

      // Consultancy fee should auto-populate based on the selected specialization
      // before we even pick a doctor, per the cascading dropdown behavior observed.
      await bookAppointment.selectDoctor(appt.doctorName);
      const fee = await bookAppointment.getConsultancyFee();
      expect(fee).toContain(appt.expectedFee);

      await bookAppointment.bookAppointment(appt);
    });
  }
});
