// 1 Book card. Create a book object
const book = { title: "Dune", author: "Frank Herbert", year: 1965, read: 
false };
console.log(`${book.title} by ${book.author} (${book.year})`);
book.read = true;
console.log(book.read); // True

// 4.2  Square brackets. 
const key = "author";
console.log(book[key]);          
// Frank Herbert
book["page count"] = 412;
console.log(book["page count"]); // 412

// 4.3  Remove and check.
delete book.year;
console.log("year" in book);              // false
console.log(Object.hasOwn(book, "title")); // true
console.log("toString" in book);          // true
console.log(Object.hasOwn(book, "toString")); // false

// 4.4 Predict The missing 
const p = { a: 1 }; 
console.log(p.b);  // output undefinded
console.log(p.b === undefined); // True'
console.log(p.b.c);  // TypeError: Cannot read properties of undefined (reading 'c')
console.log(p.b?.c) // undefined

// 4.5  Objects that do things.
const dog = {
name: "Momo",
sound: "woof",
speak() {
return `${this.name} says ${this.sound}`;
}
};
console.log(dog.speak()); // Momo says Woof
dog.name = "Bruno";
console.log(dog.speak()); // Bruno says woof
