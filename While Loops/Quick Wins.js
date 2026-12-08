//  Rewrite Exercise 1.1 (print 1 to 10) as a three parts of the for loop go now 
let i = 1;          
while (i <= 10) { 
console.log(i);
i++;              }

//  Halving. Start with while loop. Where does each of thelet x = 1000;. Keep halving it while it is 1 or more. Print how many halvings it took and the final value of x 
let x = 1000;
let halvings = 0;
while (x >= 1) {
    x /= 2;
    halvings++;
}
console.log(`Halvings: ${halvings}, Final value of x: ${x}`); // output: Halvings: 11, Final value of x: 0.48828125

//  Digit counter. Count the digits in 987654 without turning it into a string. Keep dividingby 10 and rounding down until nothing is left.
let number = 987654;
let digitCount = 0;
while (number > 0) {
    number = Math.floor(number / 10);
    digitCount++;
}
console.log(digits);/ output: 6

//  Predict: zero rounds or one? Predict both outputs, then run the code. Page 4 of 20 JavaScript Session 1 – Exercises: Loops, Arrays, Objects & Functions let i = 10; while (i < 5) { i++; }  console.log(i); let k = 10; do { k++; } while (k < 5); console.log(k);
// Output: 10 , then 11 .Why: a while loop checks its condition before the first round, so its body may never run.A do...while loop runs the body once and checks afterwards, so it always runs at least once

let n = 0;
while (n < 5) {
console.log(n);
}
let m = 0;
while (m = 5) {
console.log("m is five");
m++;
}

//Loop 1 never changes n, so n < 5 is always true. This is the “Loop never stops” row on the Debugging slide. Fix: add n++; inside the loop.Loop 2 uses = instead of === , which is the “Condition is always true” row. in m every round, and the value 5 counts as true. Fix: m = 5 stores 5 while (m === 5). In this example abetter condition is probably while (m < 5) 

