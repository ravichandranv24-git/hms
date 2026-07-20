const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class AdminDashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /admin \| dashboard/i });
    this.manageUsersCard = page.getByText('Manage Users');
    this.manageDoctorsCard = page.getByText('Manage Doctors');
    this.appointmentsCard = page.getByText('Appointments', { exact: true });
    this.managePatientsCard = page.getByText('Manage Patients');
    this.newQueriesCard = page.getByText('New Queries');

    this.totalUsersCount = page.getByText(/Total Users\s*:\s*\d+/);
    this.totalDoctorsCount = page.getByText(/Total Doctors\s*:\s*\d+/);
    this.totalAppointmentsCount = page.getByText(/Total Appointments\s*:\s*\d+/);
    this.totalPatientsCount = page.getByText(/Total Patients\s*:\s*\d+/);
    this.totalNewQueriesCount = page.getByText(/Total New Queries\s*:\s*\d+/);

    // Sidebar
    this.sidebarDoctors = page.locator('//a[@href="javascript:void(0)"]/descendant::span[.=" Doctors "]');
   // this.sidebarDoctors = page.getByRole('link', { name: 'Doctors' });
    this.sidebarUsers = page.locator('//a[@href="javascript:void(0)"]/descendant::span[.=" Users "]' );
    this.sidebarPatients = page.locator('//a[@href="javascript:void(0)"]/descendant::span[.=" Patients "]');
    this.sidebarAppointmentHistory = page.locator('//a[@href="appointment-history.php"]/descendant::span[contains(.," Appointment")]');
    this.sidebarUserSessionLogs = page.getByRole('link', { name: 'User Session Logs' });
    this.sidebarDoctorSessionLogs = page.getByRole('link', { name: 'Doctor Session Logs' });
    this.sidebarReports = page.getByRole('link', { name: 'Reports' });
    this.sidebarPages = page.getByRole('link', { name: 'Pages' });
    this.sidebarPatientSearch = page.getByRole('link', { name: 'Patient Search' });
  }

  async goto() {
    await super.goto(ROUTES.adminDashboard);
  }

  /** Extracts the integer count out of a "Total X : N" stat card. */
  async getCount(locator) {
    const text = await this.getText(locator);
    const match = text?.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : null;
  }
}

module.exports = { AdminDashboardPage };
