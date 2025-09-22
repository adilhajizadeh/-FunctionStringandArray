function sumDivisibleBy4And5(arr) {
  let sum = 0;

  arr.forEach((num) => {
    if (num % 4 === 0 && num % 5 === 0) {
      sum += num;
    }
  });

  return sum;
}

console.log(sumDivisibleBy4And5([14, 20, 35, 40, 57, 60, 100]));
// 220 (20 + 40 + 60 + 100)
