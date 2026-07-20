# HMS Playwright Framework (POM + Data-Driven, JavaScript)

Automation framework for the Hospital Doctor Patient Management System at
`http://49.249.29.4:8081/TestServer/Build/Hospital_Doctor_Patient_Management_System/`.

## Structure

```
hms-playwright-framework/
├── playwright.config.js       # baseURL, HTML reporter, trace/screenshot/video on failure
├── package.json
├── .env                       # credentials + BASE_URL (never commit this)
├── data/                      # JSON test data, one folder per role
│   ├── admin/   login.json, doctors.json
│   ├── doctor/  login.json, editProfile.json
│   └── patient/ login.json, bookAppointment.json
├── pages/                     # Page Object Model
│   ├── base.page.js           # shared low-level actions every page object extends
│   ├── common/login.page.js   # one login page object for all 3 roles (same form shape)
│   ├── admin/    dashboard, manageDoctors, managePatients
│   ├── doctor/   dashboard, appointmentHistory, editProfile
│   └── patient/  dashboard, bookAppointment, appointmentHistory, medicalHistory, editProfile
├── fixtures/
│   └── roleFixtures.js        # adminPage / doctorPage / patientPage — pre-authenticated
├── utils/
│   ├── dataReader.js           # reads JSON data files
│   └── constants.js            # route paths + appointment status strings
└── tests/
    ├── admin/    login, dashboard, manageDoctors (data-driven)
    ├── doctor/   login, appointmentHistory, editProfile (data-driven)
    ├── patient/  login, bookAppointment (data-driven), appointmentHistory, medicalHistory
    └── e2e/      appointmentLifecycle.spec.js — cross-role flagship test
```

## Setup

```bash
npm install
npx playwright install
```

## Run

```bash
npm test                 # everything
npm run test:admin       # admin suite only
npm run test:doctor
npm run test:patient
npm run test:e2e         # cross-role lifecycle test
npm run test:headed      # see the browser
npm run report           # open the last HTML report
```

## Design notes

- **POM**: every page's locators and actions live in one file under `pages/`. If a
  selector changes, you edit one file — specs don't change.
- **Data-driven**: test data lives in `data/*.json`, loaded via `utils/dataReader.js`.
  Adding a new "add doctor" case is a JSON edit, not a code change
  (`tests/admin/manageDoctors.spec.js` loops over `data/admin/doctors.json`).
- **Fixtures**: `fixtures/roleFixtures.js` removes login duplication — any spec that
  needs to already be logged in as a role just declares `{ adminPage }`,
  `{ doctorPage }`, or `{ patientPage }` as its test argument.
- **Cross-role e2e**: `tests/e2e/appointmentLifecycle.spec.js` uses all 3 fixtures in
  one test to prove the roles interoperate against shared server state (an
  appointment booked by a patient shows up for the doctor and moves the admin's count).

## Known gaps to confirm against the live app before your first full run

These were not fully visible in the screen recordings used to build this scaffold —
confirm and adjust before relying on them:

1. `pages/patient/bookAppointment.page.js` — the Time field and Submit button were
   below the fold in the recording; locators are best-guess.
2. `pages/patient/editProfile.page.js` — form fields after City (state/contact/gender)
   weren't captured.
3. `pages/admin/manageDoctors.page.js` — the Add/Edit Doctor form itself (locators)
   wasn't shown in the admin recording, only the dashboard "Total Doctors" card.
4. Exact selectors throughout use role/label-based locators (`getByRole`, `getByLabel`)
   as a best practice starting point — swap for `data-testid` attributes if the app
   doesn't expose accessible labels/roles consistently.
