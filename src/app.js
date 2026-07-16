import { validateCardNumber } from './validator.js';
import { getCartType } from './card-type.js';

export class App {
  constructor(rootSelector = '.app') {
    const root = document.querySelector(rootSelector);

    if (!root) {
      throw new Error(`Элемент ${rootSelector} не найден в DOM`);
    }

    this.root = root;
    this.init();
  }

  init() {
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Введите номер карты';
    input.maxLength = '19';
    input.className = 'card-input';

    input.addEventListener('input', e => this.handlyInput(e.target.value));

    const result = document.createElement('div');
    result.id = 'result';
    result.className = 'result-block';

    this.root.appendChild(input);
    this.root.appendChild(result);
  }

  handlyInput(value) {
    const resultElement = document.getElementById('result');

    if (!value.trim()) {
      resultElement.textContent = '';
      return;
    }

    const type = getCartType(value);
    const isValid = validateCardNumber(value);
  }
}