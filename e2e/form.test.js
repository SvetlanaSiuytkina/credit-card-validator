import puppeteer from 'puppeteer';
import { test, describe, beforeEach, afterEach, expect } from 'vitest';

let browser;
let page;

describe('Inn Form', () => {
  beforeEach(async () => {
    browser = await puppeteer.launch({
      headless: false,
      slowMo: 100,
      devtools: true,
    });

    page = await browser.newPage();
  });
  
  afterEach(async () => {
    if (browser) {
      await browser.close();
    }
  });

  test('form should render on page start', async () => {
    await page.goto('http://localhost:8080', { waitUntil: 'networkidle0' });
    await page.waitForSelector('.card-input', { timeout: 15000 });
   
    const input = await page.$('.card-input');
    expect(input).toBeDefined('Инпут .card-input не найден. Проверь HTML/CSS классы');
  });

   test('the widget correctly displays the type and validity of the card', async () => {
    await page.goto('http://localhost:8080', { waitUntil: 'networkidle0' });
    await page.waitForSelector('.card-input', { timeout: 15000 });

    const input = await page.$('.card-input');
    expect(input).toBeDefined('Не найден элемент .card-input. Проверь HTML');
    
    const submitBtn = await page.$('.validate-btn');
    expect(submitBtn).toBeDefined('Не найдена кнопка .validate-btn. Проверь HTML');

    await input.type('4111111111111111');
    await new Promise(r => setTimeout(r, 300));
    await submitBtn.click();

    await page.waitForSelector('.card-input.valid', { timeout: 15000 });

    await page.waitForFunction(() => {
      const el = document.getElementById('result');
      return el && el.textContent.trim().length > 0;
    }, { timeout: 15000 });
  }, 20000);
});