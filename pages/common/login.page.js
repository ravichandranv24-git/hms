const { BasePage } = require('../base.page');
const { ROUTES } = require('../../utils/constants');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // Same form shape across admin/doctor/patient logins per the recordings.
    this.usernameInput = page.locator('input[type="text"], input[name="username"], input[name="email"]').first();
    this.passwordInput = page.locator('input[type="password"]').first();
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.forgotPasswordLink = page.getByText(/forgot password/i);
    this.createAccountLink = page.getByText(/create an account/i); // patient login only
    this.errorMessage = page.locator('.alert, .error, .invalid-feedback').first();
  }

  async gotoAdminLogin() {
    await this.goto(ROUTES.adminLogin);
  }

  async gotoDoctorLogin() {
    await this.goto(ROUTES.doctorLogin);
  }

  async gotoPatientLogin() {
    await this.goto(ROUTES.patientLogin);
  }

  async login(username, password) {
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async getErrorMessage() {
    return this.getText(this.errorMessage);
  }
}

module.exports = { LoginPage };
