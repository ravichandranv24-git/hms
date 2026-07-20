const { BasePage } = require('../base.page');

class ManageDoctorsPage extends BasePage {
  constructor(page) {
    super(page);
    this.addDoctorLink = page.getByRole('link', { name: /add doctor/i });
    this.doctorTableRows = page.locator('table tbody tr');

    // Add/Edit Doctor form fields — align with fields confirmed on doctor's
    // own edit-profile.php (specialization, name, clinic address, fees, contact, email)
    this.specializationInput = page.locator('input[name*="specializ"], select[name*="specializ"]');
    this.nameInput = page.locator('input[name*="name"]').first();
    this.clinicAddressInput = page.locator('textarea[name*="address"], input[name*="address"]');
    this.consultancyFeesInput = page.locator('input[name*="fee"]');
    this.contactNoInput = page.locator('input[name*="contact"]');
    this.emailInput = page.locator('input[name*="email"]');
    this.submitButton = page.getByRole('button', { name: /add|update|save/i });
  }

  async addDoctor(doctor) {
    await this.clickElement(this.addDoctorLink);
    await this.fillField(this.nameInput, doctor.name);
    await this.fillField(this.specializationInput, doctor.specialization);
    await this.fillField(this.clinicAddressInput, doctor.clinicAddress);
    await this.fillField(this.consultancyFeesInput, String(doctor.consultancyFees));
    await this.fillField(this.contactNoInput, doctor.contactNo);
    await this.fillField(this.emailInput, doctor.email);
    await this.clickElement(this.submitButton);
  }

  getRowByDoctorName(name) {
    return this.page.locator('table tbody tr', { hasText: name });
  }

  async searchDoctor(name) {
    // TODO: confirm actual search input locator against the live Manage Doctors page —
    // not captured in the recordings yet.
  }
}

module.exports = { ManageDoctorsPage };
