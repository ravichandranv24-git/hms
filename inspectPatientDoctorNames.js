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

  const testSpecs = ['ENT', 'Cardiology', 'Neurologists'];

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(base + 'hms/user-login.php');
  await page.fill('input[type=text], input[name=username], input[name=email]', user);
  await page.fill('input[type=password]', pass);
  await page.click('button:has-text("Login")');
  await page.waitForURL('**/dashboard.php', { timeout: 20000 });
  await page.goto(base + 'hms/book-appointment.php');
  await page.waitForSelector('select[name=Doctorspecialization]', { timeout: 20000 });

  for (const spec of testSpecs) {
    console.log('\nSPECIALIZATION:', spec);
    const found = await page.$$eval('select[name=Doctorspecialization] option', (opts, target) => opts.map(o => o.textContent.trim()).includes(target), spec);
    console.log('  present in dropdown:', found);
    if (found) {
      await page.selectOption('select[name=Doctorspecialization]', { label: spec });
      await page.waitForTimeout(1200);
      const doctors = await page.$$eval('select#doctor option', opts => opts.map(o => o.textContent.trim()));
      console.log('  doctors:', JSON.stringify(doctors, null, 2));
    }
  }

  await browser.close();
})();
