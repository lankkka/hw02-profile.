// ვსწავლობ, მარა ვერ ვსწავლობ

const name = "ლანა";
const city = "რუსთავი";

let completedLessons = 3;
let currentTopic = "რა არის ჯავა და JS საფუძვლები";
let isFocused = true;

// მოგვიანებით ვცვლით let ცვლადის მნიშვნელობას
completedLessons = completedLessons + 1;
currentTopic = "ცვლადები, template literal და typeof";

const card = `
==============================
სახელი: ${name}
ქალაქი: ${city}
გავლილი ლექციები: ${completedLessons}
მიმდინარე თემა: ${currentTopic}
კონცენტრირებული ვარ: ${isFocused}
==============================
`;

console.log(card);

console.log("typeof name:", typeof name);
console.log("typeof completedLessons:", typeof completedLessons);
console.log("typeof isFocused:", typeof isFocused);