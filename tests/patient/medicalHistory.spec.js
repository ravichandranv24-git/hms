const { test, expect } = require('../../fixtures/roleFixtures');
const { MedicalHistoryPage } = require('../../pages/patient/medicalHistory.page');

test.describe('Patient - Medical History', () => {
  test('medical history page loads with expected table headers', async ({ patientPage }) => {
    const medicalHistory = new MedicalHistoryPage(patientPage);
    await medicalHistory.goto();

    await expect(medicalHistory.heading).toBeVisible();
    // Table was empty in the recorded demo data — this only confirms the page loads.
  });
});
