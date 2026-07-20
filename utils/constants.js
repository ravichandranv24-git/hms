// Central place for route fragments and status strings seen in the app.
// Keeps page objects free of magic strings scattered everywhere.

const ROUTES = {
  home: '',
  adminLogin: 'hms/admin/',
  adminDashboard: 'hms/admin/dashboard.php',
  adminUserLogs: 'hms/admin/user-logs.php',
  adminPatientSearch: 'hms/admin/patient-search.php',
  adminAboutUs: 'hms/admin/about-us.php',

  doctorLogin: 'hms/doctor/',
  doctorDashboard: 'hms/doctor/dashboard.php',
  doctorAppointmentHistory: 'hms/doctor/appointment-history.php',
  doctorEditProfile: 'hms/doctor/edit-profile.php',

  patientLogin: 'hms/user-login.php',
  patientDashboard: 'hms/dashboard.php',
  patientBookAppointment: 'hms/book-appointment.php',
  patientAppointmentHistory: 'hms/appointment-history.php',
  patientMedicalHistory: 'hms/manage-medhistory.php',
  patientEditProfile: 'hms/edit-profile.php',
};

const APPOINTMENT_STATUS = {
  ACTIVE: 'Active',
  CANCELED_BY_YOU: 'Cancel by You',
  CANCELED_BY_PATIENT: 'Cancel by Patient',
  CANCELED_BY_DOCTOR: 'Cancel by Doctor',
};

module.exports = { ROUTES, APPOINTMENT_STATUS };
