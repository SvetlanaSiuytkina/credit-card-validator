import { validateCardNumber } from './validator.js';
import { getCartType } from './card-type.js';
import visaIcon from './images/icons8-visa-48.png';
import unionpayIcon from './images/icons8-unionpay-48.png';
import mirIcon from './images/icons8-mir-48.png';
import amexIcon from './images/icons8-amex-40.png';

export default class App {
  constructor(rootSelector = '#app') {
    const root = document.querySelector(rootSelector);

    if (!root) {
      throw new Error(`Элемент ${rootSelector} не найден в DOM`);
    }

    this.root = root;
    this.init();
  }

  init() {
    const cardsContainer = document.createElement('div');
    cardsContainer.className = 'cards-container';
    cardsContainer.innerHTML = `
      <img src="${visaIcon}" data-type="VISA" alt="VISA" class="card-icon">
      <img src="${unionpayIcon}" data-type="UnionPay" alt="UnionPay" class="card-icon">
      <img src="${amexIcon}" data-type="American Express" alt="AmEx" class="card-icon">
      <img src="${mirIcon}" data-type="МИР" alt="MIR" class="card-icon">
    `;
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Введите номер карты';
    input.maxLength = '19';
    input.className = 'card-input';
    input.addEventListener('input', e => this.handlyInput(e.target.value));

    const button = document.createElement('button');
    button.textContent = 'Click to Validate';
    button.className = 'validate-btn';
    button.addEventListener('click', () => {
      const value = input.value;

      if (value.trim()) {
        this.handlyInput(value);
      }
    });

    const result = document.createElement('div');
    result.id = 'result';
    result.className = 'result-block';

    this.root.appendChild(cardsContainer);
    this.root.appendChild(input);
    this.root.appendChild(button);
    this.root.appendChild(result);
  }

  handlyInput(value) {
    const inputElement = this.root.querySelector('.card-input');
    const resultElement = document.getElementById('result');
    const icons = this.root.querySelectorAll('.card-icon');

    if (!value.trim()) {
      resultElement.textContent = '';
      inputElement.classList.remove('valid', 'invalid');
      icons.forEach(icon => icon.classList.remove('active'));
      return;
    }

    const type = getCartType(value);
    const isValid = validateCardNumber(value);

    icons.forEach(icon => {
      icon.classList.toggle('active', icon.dataset.type === type);
    });

    let text = '';
    if (type) {
      text += `Тип карты: ${type}\n`;
    } else {
      text += 'Тип карты не определен\n';
    } 
    text += `Валидность по алгоритму Луна: ${isValid ? 'да' : 'нет'}`;

    resultElement.textContent = text;
    
    inputElement.classList.remove('valid', 'invalid');
    inputElement.classList.add(isValid ? 'valid' : 'invalid');
  }
}