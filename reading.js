//reading.js - a week of reading

// ცვლადები
let sum = 0;
let bigDays = 0;
let readingDays = 0;

// ციკლი 7 დღეზე

for(let day = 1; day <=7; day++) {
if (day === 4)
    continue;
const pages = 10 + day;
sum += pages; 
readingDays++;

if (pages > 13)
    bigDays++;
 }

//საშუალოს გამოთვლა

const average = sum / readingDays;

//შედეგი

console.log("total pages:",sum);
console.log("days over 13 pages:" , bigDays);
console.log("average pages:", average)

//while cikli 200 gverdian wignze
let bookPages = 0;
let bookDays = 0;

while(bookPages < 200) {
    bookPages +=15;
    bookDays++;
}
console.log("Days to finish the book:", bookDays);
console.log("Pages read:", bookPages);
