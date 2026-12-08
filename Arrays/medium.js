// 3.6 Number cruncher, part 1
const nums = [12, 45, 7, 89, 23, 56];
let sum = 0;
let max = nums[0];
let min = nums[0];
for (const n of nums) {
sum += n;
if (n > max) max = n;
if (n < min) min = n;
}
console.log(sum, (sum / nums.length).toFixed(2), max, min);  // output: 232 38.67 89 7
console.log(Math.max(...nums)); // 89
console.log(Math.min(...nums)); // 7
console.log(Math.max(nums));    // NaN

// 3.7  Keep the evens. Use a loop and Math.max(numbers) give without thepush to build a new array containing only the even numbers from 1 to 20
const evens = [];
for (let i = 1; i <= 20; i++) {
if (i % 2 === 0) evens.push(i);
}
console.log(evens); // output: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

// with filter: needs an array to start from
const all = [];
for (let i = 1; i <= 20; i++) all.push(i);
console.log(all.filter(x => x % 2 === 0));

//3.8 3.8 Reverse it two ways.
const a = [1, 2, 3, 4];
const r = [];
for (let i = a.length - 1; i >= 0; i--) {
r.push(a[i]);
} 
console.log(r, a); // output: [4, 3, 2, 1] [1, 2, 3, 4]

const b = a.reverse();
console.log(a, b === a); // output: [4, 3, 2, 1] true

// 3.9  Reverse it two ways.

const sentence = "The quick brown fox jumps over the lazy dog";
const words = sentence.split(" ");
console.log(words.length); // 9
let longest = "";
for (const w of words) {
if (w.length > longest.length) longest = w;
}
console.log(longest);       // quick
console.log(words.join("-")); // output: The-quick-brown-fox-jumps-over-the-lazy-dog

// counting for unique 
const list = ["a", "b", "a", "c", "a", "b"];
let countA = 0;
const unique = [];
for (const x of list) {
if (x === "a") countA++;
if (!unique.includes(x)) unique.push(x);
}
console.log(countA, unique); // 3 ["a", "b", "c"]



