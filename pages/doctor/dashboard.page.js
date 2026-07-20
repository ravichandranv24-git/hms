const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class DoctorDashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /doctor \| dashboard/i });
    this.myProfileCard = page.getByText('My Profile');
    this.updateProfileLink = page.getByRole('link', { name: /update profile/i });
    this.myAppointmentsCard = page.getByText('My Appointments');
    this.viewAppointmentHistoryLink = page.getByRole('link', { name: /view appointment history/i });

    // Sidebar
    this.sidebarDashboard = page.getByRole('link', { name: 'Dashboard' });
    this.sidebarAppointmentHistory = page.getByRole('link', { name: 'Appointment History' });
    this.sidebarPatients = page.getByRole('link', { name: 'Patients' });
    this.sidebarAddPatient = page.getByRole('link', { name: 'Add Patient' });
    this.sidebarManagePatient = page.getByRole('link', { name: 'Manage Patient' });
    this.sidebarSearch = page.getByRole('link', { name: 'Search' });
  }

  async goto() {
    await super.goto(ROUTES.doctorDashboard);
  }

  async openUpdateProfile() {
    await this.clickElement(this.updateProfileLink);
  }

  async openAppointmentHistory() {
    await this.clickElement(this.viewAppointmentHistoryLink);
  }
}

module.exports = { DoctorDashboardPage };
