const dotenv = require('dotenv');
dotenv.config();
const { chromium } = require('playwright');

(async () => {
  const base = process.env.BASE_URL?.trim();
  const user = process.env.PATIENT_USER?.trim();
  const pass = process.env.PATIENT_PASS?.trim();
  if (!base || !user || !pass) {
    console.error('Missing BASE_URL or credentials');
    process.exit(1);
  }

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(base + 'hms/user-login.php');
  await page.fill('input[type=text], input[name=username], input[name=email]', user);
  await page.fill('input[type=password]', pass);
  await page.click('button:has-text("Login")');
  await page.waitForURL('**/dashboard.php', { timeout: 20000 });
  await page.goto(base + 'hms/book-appointment.php');
  await page.waitForSelector('select[name=Doctorspecialization]', { timeout: 20000 });

  const specOptions = await page.$$eval('select[name=Doctorspecialization] option', opts => opts.map(o => ({ value: o.value, label: o.textContent.trim() })));
  console.log('SPEC OPTIONS:', JSON.stringify(specOptions, null, 2));

  const doctorOptionsBefore = await page.$$eval('select#doctor option', opts => opts.map(o => ({ value: o.value, label: o.textContent.trim() })));
  console.log('DOCTOR OPTIONS BEFORE:', JSON.stringify(doctorOptionsBefore, null, 2));

  await page.selectOption('select[name=Doctorspecialization]', { label: 'ENT' });
  await page.waitForTimeout(1500);

  const doctorOptionsAfterENT = await page.$$eval('select#doctor option', opts => opts.map(o => ({ value: o.value, label: o.textContent.trim() })));
  console.log('DOCTOR OPTIONS AFTER ENT:', JSON.stringify(doctorOptionsAfterENT, null, 2));

  await browser.close();
})();
