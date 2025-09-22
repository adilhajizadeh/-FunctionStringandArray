function calculate(a, b, operator) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b !== 0 ? a / b : "0-a bölmək olmaz";
    default:
      return "Yanlış operator";
  }
}

console.log(calculate(10, 5, '+')); // 15
console.log(calculate(10, 5, '*')); // 50
