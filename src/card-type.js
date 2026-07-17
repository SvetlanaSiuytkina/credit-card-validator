export function getCartType(number) {
  const cleaned = String(number).replace(/\D/g, '');

  const rules = [
    { name: 'Visa', pattern: /^4[0-9]{12}(?:[0-9]{3})?$/ },
    { name: 'AmericanExpress', pattern: /^3[47][0-9]{13}$/ },
    { name: 'UnionPay', pattern: /^(62|81)[0-9]{14,17}$/ },
    { name: 'МИР', pattern: /^220[0-9]{12,15}$/ }
  ];

  const match = rules.find(rule => {
    return rule.pattern.test(cleaned);
  });

  return match ? match.name : null;
}