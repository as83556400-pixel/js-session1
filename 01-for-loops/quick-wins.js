//  Write a for loop that prints the numbers 1 to 10, one per line
for (let i = 1; i <= 10; i++) {
    console.log(i); // output: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10

    // Even steps. Print the even numbers from 2 to 20. Do not use %. Change the after each round part of the loop instead
for (let i = 2; i <= 20; i += 2) {
    console.log(i); // output: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
}
// 3 Countdown. Print 10, 9, 8 … 1 and then  Liftoff! after the loop has finished
for (let i = 10; i >= 1; i--) {
    console.log(i); // output: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
}
console.log("Liftoff!"); // output: Liftoff!

//  Big sum. Use a loop to add up every whole number from 1 to 100. Print only the final total
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total); // output: 5050

// 1.5 Predict: where did i go? Predict the output of each snippet, then run it. Explain thedifference using what the slides said about scope
for (let i = 0; i < 3; i++) { }
console.log(i);

// The output will be an error because 'i' is declared with 'let' inside the for loop, which means it has block scope and is not accessible outside of the loop.