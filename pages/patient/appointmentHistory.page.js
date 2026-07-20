const { BasePage } = require('../base.page');
const { ROUTES, APPOINTMENT_STATUS } = require('../../utils/constants');

class PatientAppointmentHistoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /user \| appointment history/i });
    this.tableRows = page.locator('table tbody tr');
  }

  async goto() {
    await super.goto(ROUTES.patientAppointmentHistory);
  }

  getRow(doctorName, dateTime) {
    return this.tableRows.filter({ hasText: doctorName }).filter({ hasText: dateTime });
  }

  async getStatus(doctorName, dateTime) {
    const row = this.getRow(doctorName, dateTime);
    return this.getText(row.locator('td').nth(6)); // Current Status column
  }

  async cancelAppointment(doctorName, dateTime) {
    const row = this.getRow(doctorName, dateTime);
    await this.clickElement(row.getByRole('link', { name: /cancel/i }));
  }

  async isActive(doctorName, dateTime) {
    const status = await this.getStatus(doctorName, dateTime);
    return status === APPOINTMENT_STATUS.ACTIVE;
  }
}

module.exports = { PatientAppointmentHistoryPage };
