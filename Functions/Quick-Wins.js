// 5.1 Square. Write a function
function square(n) {
return n * n;
}
console.log(square(4), square(9), square(square(2))); // Output 16,81,4

// 5.2 Arrow version.
const square = (n) => {
return n * n;
};
const square2 = n => n * n; //  implicit return: no braces, no return keyword

// 5.3 Two defaults.
function greet(name = "friend", greeting = "Hello") {
return `${greeting}, ${name}!`;
}
console.log(greet());    // Hello, friend!         
console.log(greet("Asha")); // Hello, Asha!
console.log(greet("Ravi", "Hey")); // Hey, Ravi!
console.log(greet(undefined, "Hi")); // Hi, friend!

//5.4 Predict: printing vs returning. 

// Output: hi , undefined , bye .Why: f prints but returns nothing, so r is undefined , as the “Printing is not returning”
// point on the slide said. In 
// g , return ends the function straight away, so the line after it never runs

// 5.5 isEven. 
function isEven(n) {
return n % 2 === 0; // the comparison already IS true or false
}
for (let i = 1; i <= 10; i++) {
if (isEven(i)) console.log(i);
}

