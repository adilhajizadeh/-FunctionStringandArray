function countChar(sentence, char) {
  let count = 0;

  for (let c of sentence) {
    if (c === char) {
      count++;
    }
  }

  return count;
}

console.log(countChar("Salam necesen?", "a")); // 2
console.log(countChar("JavaScript", "J")); // 1
