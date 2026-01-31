//String Manipulation Functions://
//1-Reverse a String//
function reverseString(str) {
  return str.split("").reverse().join("");
}

//2-Count Characters//
function countCharacters(str) {
    return str.length;
}

//3-Capitalize Words//
function capitalizeWords(sentence) {
  let words = sentence.split(' ');
  for (let i = 0; i < words.length; i++){
    let word = words[i];
    if (word.length > 0) {
      let firstLetter = word[0].toUpperCase();
      let restOfWord = word.slice(1).toLowerCase();
      words[i] = firstLetter + restOfWord;
    }
  }
  return words.join(' ');
}



//Array Functions//
//1-Find Maximum and Minimum//
function minMax(arr) {
    let min = arr[0];
    let max = arr[0];
    for (let i = 1 ; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return [min, max];
}

//2-Sum of Array//
function sumArray(num) {
    let sum = 0;
    for (let i = 0; i < num.length; i++) {
        total += num[i];
    }
    return sum;
}

//3-Filter Array//
function filterArray(arr, condition) {
    return arr.filter(condition);
}



//Mathematical Functions//
//1-Factorial//
function calculateFactorial(n) {
    let Factorial = 1;
    for (let i = 1; i <= n; i++) {
        Factorial = Factorial * i;
    }
    
    return Factorial;
}

//2-Prime Number Check//
function primeCheck(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; 
        }
    }
    return true;
}

//3-Fibonacci Sequence//
function fibonacci(n) {
    let sequence = [0, 1];
    if (n <= 0) return [];
    if (n === 1) return [0];
    for (let i = 2; i < n; i++) {
        let nextNumber = sequence[i - 1] + sequence[i - 2];
        sequence.push(nextNumber);
    }
    return sequence;
}
