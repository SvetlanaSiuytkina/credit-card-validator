export function getCartType(number) {
  const cleaned = String(number).replace(/\D/g, '');

  const rules = [
    { name: 'Visa', pattern: /^4[0-9]{12}(?:[0-9]{3})?$/ },
    { name: 'Mastercard', pattern: /^(5[1-5][0-9]{2}|222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)[0-9]{12}$/ },
    { name: 'AmericanExpress', pattern: /^3[47][0-9]{13}$/ },
    { name: 'UnionPay', pattern: /^(62|81)[0-9]{14,17}$/ },
    { name: 'МИР', pattern: /^220[0-9]{12,15}$/ }
  ];

  const match = rules.find(rule => {
    return rule.pattern.test(cleaned);
  });

  return match ? match.name : null;
}