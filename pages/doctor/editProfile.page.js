const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class DoctorEditProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /doctor \| edit doctor details/i });

    // Confirmed via OCR against the actual edit-profile.php recording
    this.specializationInput = page.getByLabel('Doctor Specialization');
    this.nameInput = page.getByLabel('Doctor Name');
    this.clinicAddressInput = page.getByLabel('Doctor Clinic Address');
    this.consultancyFeesInput = page.getByLabel('Doctor Consultancy Fees');
    this.contactNoInput = page.getByLabel('Doctor Contact no');
    this.emailInput = page.getByLabel('Doctor Email'); // read-only in the recording
    this.updateButton = page.getByRole('button', { name: /update/i });

    this.profileRegDate = page.getByText(/Profile Reg\. Date/);
    this.profileLastUpdationDate = page.getByText(/Profile Last Updation Date/);
  }

  async goto() {
    await super.goto(ROUTES.doctorEditProfile);
  }

  async updateProfile({ specialization, name, clinicAddress, consultancyFees, contactNo }) {
    if (specialization) await this.fillField(this.specializationInput, specialization);
    if (name) await this.fillField(this.nameInput, name);
    if (clinicAddress) await this.fillField(this.clinicAddressInput, clinicAddress);
    if (consultancyFees) await this.fillField(this.consultancyFeesInput, String(consultancyFees));
    if (contactNo) await this.fillField(this.contactNoInput, contactNo);
    await this.clickElement(this.updateButton);
  }
}

module.exports = { DoctorEditProfilePage };
