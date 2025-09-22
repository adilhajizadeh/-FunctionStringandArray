function findOddEven(...numbers) {
  let odd = [];
  let even = [];

  numbers.forEach((num) => {
    if (num % 2 === 0) {
      even.push(num);
    } else {
      odd.push(num);
    }
  });

  return { odd, even };
}

console.log(findOddEven(14, 20, 35, 40, 57, 60, 100));
// { odd: [35, 57], even: [14, 20, 40, 60, 100] }
