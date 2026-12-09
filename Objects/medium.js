// 4.6 Report card.
const scores = { maths: 78, science: 85, english: 92, history: 64 };
let total = 0;
let count = 0;
for (const subject in scores) {
total += scores[subject]; // subject is the KEY, a string
count++;
}
console.log(total, count, (total / count).toFixed(2)); // 319 4 79.75

// 4.7  Keys, values and entries.
console.log(Object.keys(scores).length); // 4
let sum = 0;
for (const v of Object.values(scores)) sum += v;
console.log(sum); //319

for (const [subject, mark] of Object.entries(scores)) {
console.log(`${subject}: ${mark}`);
}

// maths: 78
// science: 85
// english: 92
// history: 64

// 4.8 Class list. You have an array of objects
let top = students[0];
let total = 0;
for (const s of students) {
total += s.score;
if (s.score > top.score) top = s;
}
console.log(top.name, top.score); 
console.log(total / students.length); // 79.75

const passed = [];
for (const s of students) {
if (s.score >= 70) passed.push(s.name);
}
console.log(passed); // ["Asha", "Ravi", "Zoya"]
// or: students.filter(s => s.score >= 70).map(s => s.name)

// 4.9 Nested objects.
const user = {
name: "Asha",
address: { city: "Pune", pin: "411001" }
};
user.address.city = "Mumbai";
console.log(user.address.city);                   // Mumbai
console.log(user.contact?.phone ?? "no phone");   // no phone

// 4.10  Letter counter
const word = "mississippi";
const counts = {};
for (const ch of word) {
if (counts[ch] === undefined) {
counts[ch] = 1;} 
else {
counts[ch]++;
}
}
console.log(counts); // output  { m: 1, i: 4, s: 4, p: 2 }

