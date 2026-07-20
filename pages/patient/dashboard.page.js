const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class PatientDashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /user \| dashboard/i });
    this.myProfileCard = page.getByText('My Profile');
    this.updateProfileLink = page.getByRole('link', { name: /update profile/i });
    this.myAppointmentsCard = page.getByText('My Appointments');
    this.viewAppointmentHistoryLink = page.getByRole('link', { name: /view appointment history/i });
    this.bookMyAppointmentCard = page.getByText('Book My Appointment');
    this.bookAppointmentLink = page.getByRole('link', { name: /book appointment/i }).first();

    // Sidebar
    this.sidebarDashboard = page.getByRole('link', { name: 'Dashboard' });
    this.sidebarBookAppointment = page.getByRole('link', { name: 'Book Appointment' });
    this.sidebarAppointmentHistory = page.getByRole('link', { name: 'Appointment History' });
    this.sidebarMedicalHistory = page.getByRole('link', { name: 'Medical History' });
  }

  async goto() {
    await super.goto(ROUTES.patientDashboard);
  }

  async openBookAppointment() {
    await this.clickElement(this.bookAppointmentLink);
  }

  async openAppointmentHistory() {
    await this.clickElement(this.viewAppointmentHistoryLink);
  }
}

module.exports = { PatientDashboardPage };
