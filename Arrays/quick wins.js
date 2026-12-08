//  Favourite foods. Make an array of 5 foods you like. Print the first item, the last item using length (not the number 4), and how many items there are.
 const foods = ["Pizza", "Nachos", "Burgers", "White Pasta", "Dosa"];
 console.log(foods[0]); // output: Pizza
 console.log(foods[foods.length - 1]); // output: Dosa
    console.log(foods.length); // output: 5

    //  Queue at the counter

const queue = ["Asha", "Ravi"];
queue.push("Zoya");
console.log(queue); // output: ["Asha", "Ravi", "Zoya"]
const left = queue.pop();
console.log(left, queue);      // output: Zoya ["Asha", "Ravi"]
queue.unshift("Dev");          // output: ["Dev", "Asha", "Ravi"]
console.log(queue);            // Zoya ["Asha", "Ravi"]
const served = queue.shift();
console.log(served, queue);    // output: Dev ["Asha", "Ravi"]

//  Numbered list. Loop over ["apple", "mango", "kiwi"]
const fruits = ["apple", "mango", "kiwi"];
for (let i = 0; i < fruits.length; i++) {
    console.log(`${i + 1}. ${fruits[i]}`); // output: 1. apple, 2. mango, 3. kiwi
} 

// 3.4 Is it in there? For const fruits = ["apple", "mango", "kiwi"]; ,
const fruits = ["apple", "mango", "kiwi"];
console.log(fruits.includes("kiwi"));  // true
console.log(fruits.indexOf("mango"));  // 1
console.log(fruits.indexOf("grape"));  // -1 (not found)
console.log(fruits.includes("Kiwi"));  // false: matches are case-sensitive

// 5 Predict: holes in the array. Predict both values, then run the code and also print the whole array
const a = [1, 2, 3];
a[5] = 6;
console.log(a.length, a[4]); 

// output: 6, undefined. The array has a length of 6 because the highest index is 5, but index 4 has not been assigned a value, so it is undefined. The array looks like [1, 2, 3, empty × 2, 6].

