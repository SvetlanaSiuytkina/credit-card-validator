import puppeteer from 'puppeteer';

describe('Inn Form', () => {
  beforeEach(async () => {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 100,
      devtools: true,
    });

    page = await browser.newPage();
  });

  test('form should render on page start', async () => {
    await page.goto('http://localhost:8080');
    await page.waitFor('.card-input');
  });

   test('the widget correctly displays the type and validity of the card', async () => {
    await page.goto('http://localhost:8080');
    await page.waitFor('.card-input');
    const form = await page.$('.card-input');
    const input = await form.$('.card-input');
    const submit = await form.$('.submit');

    await input.type('1234 0567 8190');
    await submit.click();

    await page.waitFor('.card-input .input.valid');
  });

  afterEach(async () => {
    await browser.close();
  })
});