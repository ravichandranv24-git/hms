const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class ManagePatientsPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByPlaceholder(/search by name\/mobile/i);
    this.searchButton = page.getByRole('button', { name: /search/i });
    this.resultsTable = page.locator('table');
    this.resultRows = page.locator('table tbody tr');
  }

  async gotoPatientSearch() {
    await this.goto(ROUTES.adminPatientSearch);
  }

  async searchPatient(nameOrMobile) {
    await this.fillField(this.searchInput, nameOrMobile);
    await this.clickElement(this.searchButton);
  }

  getRowByPatientName(name) {
    return this.page.locator('table tbody tr', { hasText: name });
  }
}

module.exports = { ManagePatientsPage };
