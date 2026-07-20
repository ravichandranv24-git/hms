const { test, expect } = require('../../fixtures/roleFixtures');
const { DoctorEditProfilePage } = require('../../pages/doctor/editProfile.page');
const { readJSON } = require('../../utils/dataReader');

const profileData = readJSON('data/doctor/editProfile.json');

test.describe('Doctor - Edit Profile (data-driven)', () => {
  test('update consultancy fees only', async ({ doctorPage }) => {
    const editProfile = new DoctorEditProfilePage(doctorPage);
    await editProfile.goto();

    await editProfile.updateProfile(profileData.updateFeesOnly);

    await expect(editProfile.consultancyFeesInput).toHaveValue(
      String(profileData.updateFeesOnly.consultancyFees)
    );
  });

  test('update clinic address only', async ({ doctorPage }) => {
    const editProfile = new DoctorEditProfilePage(doctorPage);
    await editProfile.goto();

    await editProfile.updateProfile(profileData.updateClinicAddress);

    await expect(editProfile.clinicAddressInput).toHaveValue(
      profileData.updateClinicAddress.clinicAddress
    );
  });
});
