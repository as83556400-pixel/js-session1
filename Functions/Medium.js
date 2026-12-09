// 5.6 Number cruncher, part 2
function sum(arr) {
let total = 0;
for (const x of arr) total += x;
return total;
}
function average(arr) {
if (arr.length === 0) return 0; // avoid 0 / 0 = NaN
return sum(arr) / arr.length;
}
function largest(arr) {
    let max = arr[0];
for (const x of arr) {
if (x > max) max = x;
}
return max;
}
const nums = [12, 45, 7, 89, 23, 56];
console.log(sum(nums), average(nums), largest(nums)); // 232 38.666666666666664 89
console.log(average([]), largest([]));               // 0 undefined

// 5.7 Temperature table
const cToF = c => c * 9 / 5 + 32;
const fToC = f => (f - 32) * 5 / 9;
NaN .for (let c = -10; c <= 40; c += 10)    {
console.log(`${c}°C = ${cToF(c).toFixed(1)}°F`);
}
console.log(fToC(cToF(37))); // 37

//5.8 Palindrome function.
function isPalindrome(text) {
const clean = text.toLowerCase().replaceAll(" ", "");
let reversed = "";
for (let i = clean.length - 1; i >= 0; i--) {
reversed += clean[i];
}
return clean === reversed;
}

console.log(isPalindrome("racecar"));                     // true
console.log(isPalindrome("rocket"));                      // false
console.log(isPalindrome("Never odd or even"));           // true
console.log(isPalindrome("A man a plan a canal Panama")); // true

//5.9  Returning several values
function stats(arr) {
let min = arr[0];
let max = arr[0];
let total = 0;
for (const x of arr) {
total += x;
if (x < min) min = x;
if (x > max) max = x;
}
return { min, max, mean: total / arr.length };
}
const { min, max, mean } = stats([4, 8, 15, 16, 23, 42]);
console.log(min, max, mean);

// output 4 42 18

// 5.10 Any number of inputs.\
function sumAll(...nums) {   // rest: gathers all arguments into an array
let total = 0;
for (const n of nums) total += n;
return total;
}
console.log(sumAll(), sumAll(5), sumAll(1, 2, 3, 4)); // 0 5 10
const list = [10, 20, 30];
console.log(sumAll(...list)); // spread: unpacks the array into arguments, 
gives 60

