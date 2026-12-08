//  . You save £75 every week, starting from £0.
let saved = 0;
let weeks = 0;
while (saved < 1000) {
saved += 75;
weeks++;
}
console.log(weeks, saved); output: 14 1050

// Digit sum. Add up the digits of 98765 using only %.

let n = 98765;
let sum = 0;
while (n > 0) {
sum += n % 10;          
// last digit
n = Math.floor(n / 10); // remove last digit
}
console.log(sum); // output: 35

// 2.8 Number reverser. Turn 12345 into 54321 using maths only, with no the number strings.
 let num = 12345;
let reversed = 0;
while (num > 0) {
    reversed = reversed * 10 + (num % 10); // last digit
    num = Math.floor(num / 10); // remove last digit
} 
console.log(reversed); // output: 54321 

// Doubling money. £1000 grows by 7% a year. How many whole years until it has at least doubled?
let money = 1000;
let years = 0;
while (money < 2000) {
money *= 1.07;
years++;
}
console.log(years, money.toFixed(2)); 
// output: 11 2103.83

//  Roll a six. Simulate rolling a dice until you get a 6.

let roll = 0;
let rolls = 0;
while (roll !== 6) {
roll = Math.floor(Math.random() * 6) + 1; // 1 to 6
rolls++;
console.log("Rolled", roll);
}
console.log(`Got a 6 after ${rolls} rolls`);

// output: Rolled 3, Rolled 5, Rolled 2, Rolled 6, Got a 6 after 4 rolls

