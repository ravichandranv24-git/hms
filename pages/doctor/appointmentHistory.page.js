const { BasePage } = require('../base.page');
const { ROUTES, APPOINTMENT_STATUS } = require('../../utils/constants');

class DoctorAppointmentHistoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /doctor \| appointment history/i });
    this.tableRows = page.locator('table tbody tr');
  }

  async goto() {
    await super.goto(ROUTES.doctorAppointmentHistory);
  }

  /** Row for a given patient name + appointment date/time (table has repeated patient names). */
  getRow(patientName, dateTime) {
    return this.tableRows.filter({ hasText: patientName }).filter({ hasText: dateTime });
  }

  async getStatus(patientName, dateTime) {
    const row = this.getRow(patientName, dateTime);
    return this.getText(row.locator('td').nth(6)); // Current Status column
  }

  async cancelAppointment(patientName, dateTime) {
    const row = this.getRow(patientName, dateTime);
    await this.clickElement(row.getByRole('link', { name: /cancel/i }));
  }

  async isActive(patientName, dateTime) {
    const status = await this.getStatus(patientName, dateTime);
    return status === APPOINTMENT_STATUS.ACTIVE;
  }
}

module.exports = { DoctorAppointmentHistoryPage };
