myFn();

// Dynamic
// Static
// kompilyatisya
// Assambly
// case-sensitive
// Scope - block, global, function
// Hoisting
// assign
// map
// iteratsiya
// do while va while farqi
// interpreter

// Static til - o'zgaruvchilar e'lon qilinganda ularning tiplari ham qo'shib qo'yiladi va keyin o'zgartirib bo'lmaydi. Misol: Go, java, rust

// let user:string = 'user'

// Dynamic til - o'zgaruvchilar e'lon qilinganda ularning tiplari e'lon qilinmaydi, dasturlash tilining o'zi ma'lumot turini aniqlaydi.
// Misol: js, python, php
// let num = 1n;

// Kompilatsiya - kodni to‘g‘ridan-to‘g‘ri mashina tiliga (ikkilik kodga) o‘girib, tez ishlaydigan mustaqil bajariladigan fayllarni (.exe) yaratadi. Asosiy tillarga C, C++, Rust, Go, Swift va Pascal kiradi.

// Assambly - low-level darajadagi, murakkab sintaksisga ega dasturlash tili
// case-sensitive - katta-kichik harflarni farqlaydi

// Scope - o'zgaruvchilarning ishlay oladigan chegarasi

let userName = "user"; // global, function

function myFn() {
  let userName = "my name 123333"; // block
  console.log(userName);
  let userAge = 20;
  let test = true;
}

console.log(userName);

// Hoisting - o'zgaruvchilarni va funksiyalarni o'z scope i bo'yicha yuqoriga ko'tarish

// assign - qiymat berish
// let myVar = 'asd'
// myVar = 19

// map - shart bo'yicha yangi array qaytaradi
let nums = [1, 2, 3];
let newNums = nums.map(el => el * 2);
console.log(newNums);
