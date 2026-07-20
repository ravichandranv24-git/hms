const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class PatientEditProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /user \| edit profile/i });
    this.profileRegDate = page.getByText(/Profile Reg\. Date/);
    this.userNameInput = page.getByLabel('User Name');
    this.addressInput = page.getByLabel('Address');
    this.cityInput = page.getByLabel('City');
    // Form continued below the fold in the recording (likely State/Contact/Gender/etc.)
    // — confirm remaining fields against the live page before writing update tests.
    this.updateButton = page.getByRole('button', { name: /update/i });
  }

  async goto() {
    await super.goto(ROUTES.patientEditProfile);
  }

  async updateProfile({ userName, address, city }) {
    if (userName) await this.fillField(this.userNameInput, userName);
    if (address) await this.fillField(this.addressInput, address);
    if (city) await this.fillField(this.cityInput, city);
    await this.clickElement(this.updateButton);
  }
}

module.exports = { PatientEditProfilePage };
