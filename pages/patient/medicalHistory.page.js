const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class MedicalHistoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /users \| medical history/i });
    this.tableRows = page.locator('table tbody tr');
    this.emptyState = page.locator('table tbody'); // table was empty in the recording — no dedicated empty-state message seen
  }

  async goto() {
    await super.goto(ROUTES.patientMedicalHistory);
  }

  async getRowCount() {
    return this.tableRows.count();
  }
}

module.exports = { MedicalHistoryPage };
