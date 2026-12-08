//  Times table. Print the 7 times table from 1 to 12 in the format template literal.  Store a number in 7 x 3 = 21
 for (let i = 1; i <= 12; i++) {
console.log(`7 x ${i} = ${7 * i}`);
} // output: 7 x 1 = 7, 7 x 2 = 14, 7 x 3 = 21, 7 x 4 = 28, 7 x 5 = 35, 7 x 6 = 42, 7 x 7 = 49, 7 x 8 = 56, 7 x 9 = 63, 7 x 10 = 70, 7 x 11 = 77, 7 x 12 = 84

// Star bar. Store a number in const n = 8;. Use a loop to build a string of n stars(******** ) and print it once. Research: String.prototype.repeat() . Then do the same  one line without a loop.
const n = 8;
let bars="";
for (let i = 0; i < n; i++) {
    bars += "*";
}
console.log(bars); // output: ********
console.log("*".repeat(n)); // output: ********

//  Fizz or Buzz counter. How many numbers from 1 to 100 are divisible by 3 or by 5? Print only the count.
let count = 0;
for (let i = 1; i <= 100; i++) {
if (i % 3 === 0 || i % 5 === 0) {
count++;
}
}
console.log(count); // 47 

// 1.9 Vowel counter. Count the vowels in "JavaScript is awesome" . Loop over the stringwith an index (text[i] ) and use text.length as the stop condition. Capital letters mustcount too. Research: accessing characters of a string by index; toLowerCase() .
 const text = "JavaScript is awesome";
let vowelCount = 0;
for (let i = 0; i < text.length; i++) {
    const char = text[i].toLowerCase(); 
if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
vowelCount++;
}  
console.log(`Character: ${char}, Vowel Count: ${vowelCount}`);
} 
console.log(`Total Vowel Count: ${vowelCount}`); // output: Total Vowel Count: 8

// 1.10 Skip and stop. Loop from 1 to 50. Skip every multiple of 3. Add the other numbers to a unning sum . Stop the loop as soon as sum goes above 100. Print the last number youadded and the final sum. Research: the continue and break statements.
let sum = 0; 
let sum = 0;
let last = 0;
for (let i = 1; i <= 50; i++) {
if (i % 3 === 0) continue; // 
sum += i;
last = i;
if (sum > 100) break;      
console.log(last, sum); // 17 108

