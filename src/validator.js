export function validateCardNumber(number) {
  //убираем пробелы
  const cleaned = String(number).replace(/\D/g, ''); 

  if (cleaned.length < 13 || cleaned.length > 19) {
    return false;
  }

  //по аолгоритму луна
  let sum = 0;
  let isEvenPosition = false; //начали справа

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i]);

    if (isEvenPosition) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEvenPosition = !isEvenPosition; //переключили позицию
  }

  return sum % 10 === 0;
}