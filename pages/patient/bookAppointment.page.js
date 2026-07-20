const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class BookAppointmentPage extends BasePage {
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /user \| book appointment/i });

    // Confirmed via OCR: Specialization dropdown drives the Doctors dropdown,
    // which in turn auto-populates the read-only Consultancy Fees field.
    this.specializationDropdown = page.locator('select').filter({ hasText: /select specialization/i })
      .or(page.getByLabel('Doctor Specialization'));
    this.doctorsDropdown = page.locator('select').filter({ hasText: /select doctor/i })
      .or(page.getByLabel('Doctors'));
    this.consultancyFeesField = page.getByLabel('Consultancy Fees'); // read-only, auto-populated
    this.dateInput = page.getByLabel('Date');
    // Time field and Submit/Book button were below the fold in the recording —
    // confirm exact locator against the live page before relying on this.
    this.timeInput = page.locator('input[name*="time"], select[name*="time"]');
    this.submitButton = page.getByRole('button', { name: /book|submit/i });
  }

  async goto() {
    await super.goto(ROUTES.patientBookAppointment);
  }

  async selectSpecialization(specialization) {
    await this.selectDropdownByLabel(this.specializationDropdown, specialization);
    // Doctors dropdown is dependent — give the app a moment to repopulate options.
    await this.page.waitForTimeout(300);
  }

  async selectDoctor(doctorName) {
    await this.selectDropdownByLabel(this.doctorsDropdown, doctorName);
  }

  async getConsultancyFee() {
    return this.getText(this.consultancyFeesField);
  }

  async bookAppointment({ specialization, doctorName, date, time }) {
    await this.selectSpecialization(specialization);
    await this.selectDoctor(doctorName);
    if (date) await this.fillField(this.dateInput, date);
    if (time) await this.fillField(this.timeInput, time);
    await this.clickElement(this.submitButton);
  }
}

module.exports = { BookAppointmentPage };
