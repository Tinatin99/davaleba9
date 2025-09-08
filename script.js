



// <!-- თემა 
// მონაცემთა ტიპები
// ცვლადები
// ოპერატორები.

// ჯავასკრიპტის სავარჯიშოები მოცემულია script.js ფაილში -->





// <!-- მთავარ კონტენტზე გადასვლა
// Google Classroom
// Classroom
// BTU- Mentorship program
// Front-End Development
// 9 ლექცია
// Nino Sopoian -->
// <!-- • -->
// <!-- 1 სექ
// თემა 
// მონაცემთა ტიპები
// ცვლადები
// ოპერატორები. -->

// <!-- ჯავასკრიპტის სავარჯიშოები მოცემულია script.js ფაილში -->

// New Microsoft Word Document.docx
// Microsoft Word

// script.js
// JavaScript

// four-card-feature-section-master.zip
// შეკუმშული არქივი
// კლასის კომენტარები

// კლასზე კომენტარის დამატება…

/*
====================================================
JavaScript-ის ძირითადი ინსტრუმენტები/ფუნქციები
====================================================
*/

/*
1️⃣ alert()- მცირე ფანჯარა ბრაუზერში.
- ძირითადად ვებ-დეველოპმენტში გამოსაყენებელია მომხმარებლისთვის ინფორმაციის საჩვენებლად.
*/
// alert("გამარჯობა, სტუდენტებო!");


// 2️⃣   console.log()
// - მონაცემების დაბეჭდვა კონსოლში (Debugging)

// console.log("Hello console!");
// console.error("Error example");
// console.warn("Warning example");

/*
3️⃣ prompt() და confirm()
- prompt() - ეკრანზე კითხულობს მომხმარებელს პასუხის მისაღებად
- confirm() - დიალოგი OK/Cancel ღილაკებით
*/

//  confirm("dawere Seni saxxeli");

// prompt("dawere Seni saxxeli");






// 07.09.2025



// მე გავაკეთე და გამომივიდა

//  let userName = prompt("What is your name?");
//  console.log(userName);


// let userName = prompt("What is your name?");
// console.log(userName);

// let userName = "Nino";
// console.log(userName);

// userName = "Tina";
// console.log(userName);





// let userName = "nino";
// userName = "Tina"

// console.log("gamarjoba" + " " + userName);

// console.log("gamarjoba" + + userName);

// userName = "TinaAA";
// console.log(userName);

// let proceed = confirm("Do you want to continue?");                      // OK

/*
====================================================
როგორ ხვდება ბრაუზერი კოდის ნაწილებიდან რომელია რეალურად კოდი?
====================================================
- quotation marks: " " ან ' '
- ყველაფერი, რაც მათ შიგნითა, string-ად ითვლება
- alert("Hello") → "Hello" არის ტექსტი, alert() არის ფუნქცია
*/

/*
====================================================
Data Types (მონაცემთა ტიპები)
====================================================
- String: ტექსტი "Hello"
- Number: რიცხვი 23, 3.14
- Boolean: true / false
- Null: ცარიელი მნიშვნელობა
- Undefined: ცვლადი არსებობს, მაგრამ მნიშვნელობა არაა
- Object: რთული მონაცემები
*/

// let x = 15  // number
// console.log(typeof x);

//  let x = "151"  // string
//  console.log(typeof x);


// "number"
// console.log(typeof "my name"); // "string"
// console.log(typeof false); // "boolean"

/*
====================================================
Variables (ცვლადები)
====================================================
- let: ცვლადი, შეიძლება შეიცვალოს
- const: მუდმივი, არ იცვლება
- var: ძველი სტილი, აღარ გამოიყენება

*/
// var userName = "nino";
// var userName = "Tina";

// console.log(userName);

// let age = 20;
// age = 21; // ✅ შესაძლებელია

// const (pi) = 3.14;
// const π = 3.14;
//  π = 3.14159; // ❌ შეცდომა, const ვერ იცვლება

// var oldVar = "ძველი სტილი";

/*
====================================================
// ცვლადები (Variables) – მონაცემების შენახვის გზები
====================================================
*/

// let myName = "Nino";
// console.log(myName);


// myName = "Maria";
// console.log(myName);

// ცვლადების კომბინაცია
// ====================================================
// პრაქტიკული სავაარჯიშო 1 
// ====================================================


// შექმენი ცვლადი myName და შენში შენი სახელი შეინახე.

// prompt()–ით ჰკითხე მომხმარებელს სახელი და შეინახე ცვლადში yourName.

// let myName = "Toma";
// console.log(myName);

// let yourName = prompt("what is your name?");
// console.log(yourName);




// let yourName = "Kakha";
// console.log(yourName);

// let myName = prompt("what is my name?")
// console.log(myName);








// ???????????????????????

// alert()–ით აჩვენე შეტყობინება:

// let myName = "Tamari";

// console.log(myName);

// alert("My name is Tamari" );

// let userName = "Nino";

// console.log(userName);

// alert("welcome to my course Nino");

// alert("My name is?" + myName + "welcome to my course?" + userName);











// ???????????????????????

// let myName = "Tamari";

// let userName = "Nino";

// // console.log(myName);

// // console.log(userName);

// alert("My name is " + myName + ", welcome to my course " + userName + "!");


// alert("My name is " + myName , + " welcome to my course " + userName + "!");


// My name is [შენი სახელი], welcome to my course [მომხმარებლის სახელი]!

// ====================================================




// სავარჯიშო 2

// ====================================================

// შექმენი ცვლადი gameLevel = 1. შემდეგ შეცვალე მნიშვნელობა 2-ზე.

// alert()–ით აჩვენე:


//დავწერე მე და გამომივიდა

// Your level is currently: 2

// let gameLevel = 1;
// gameLevel = 2;
// console.log(gameLevel);

// alert("Your level is currently:" + + gameLevel);

// ესეც გამოვიდა

// let myLesson = "mathematics";
// myLesson = "physics";
// console.log(myLesson);

// alert("Naw my leson is"+ +myLesson);




// prompt("What is your name?")

// // let uyorName = prompt("What is your name?");
// // uyorName = "nino";

// // console.log(uyorName);



// prompt("What is your name?")



// ჩემით დავწერე

// let myName = "Tina";
// console.log(myName);

// let yourName = prompt("What is your name?");
// console.log(myName + " " + yourName);




// // გასარკვევი-კითხვა მაქვს


// let userName = "nikolas-sinan";
// console.log(userName);

// let lestName = prompt("what user lest name?");


// // lestName = "Amanatidi";

// // console.log(lestName);

// console.log(userName + " " + lestName);



// დასრულდა












// ახალი თემა





// ====================================================
// var, let, const – სხვადასხვა მასშტაბები
// ====================================================


// 1️⃣ var – function scope + hoisting (ძველი სტილი, აღარ გამოიყენება)
// // hoisting – ცვლადის გამოცხადება წინ წაიწევს, მაგრამ მნიშვნელობა არაა მინიჭებული
// // console.log(x); // ReferenceError: Cannot access 'x' before initialization




// console.log(x); // undefined
// var x =5;
// console.log(x); // 5

/* 2️⃣ let – ბლოკური მასშტაბი block scope, 
Temporal Dead Zone – ვერ გამოძახებ, სანამ ცვლადს მნიშვნელობა მიენიჭება */


// let y = 10;
// y = 20;
// console.log(y); // 20

// {
//     let y = 5;
//     console.log(y); // 5 (ბლოკში)
// }
// console.log(y); // 20 (გარე)



// 3️⃣ const – მუდმივი, ბლოკური მასშტაბი block scope
// const c = 5;
// // c = 10; ❌ შეცდომა



// {
//     const c = 20; // სხვა ბლოკური ცვლადი
//     console.log(c); // 20
// }
// console.log(c); // 5

// ====================================================
// განსხვავება ბლოკურ და ფუნქციურ სკოუპებს შორის
// ფუნქციური სკოუპი (Function Scope)

// function test() {
//   if (true) {
//     var x = 10;
//   }
//   console.log("x =" + " " + x); // 10  (x ხელმისაწვდომია მთელ ფუნქციაში)
// }

// test();

// ბლოკური სკოუპი (Block Scope)

// function test() {
//   if (true) {
//     let y = 20;
//     const z = 30;
//   }
//   console.log(y); // Error (y არ არსებობს ამ ბლოკის გარეთ)
// }
// test();
// ====================================================







// ====================================================
// დავალება
// ====================================================









// მოცემულია:


// let a = "3";
// let b = "8";
// მიზანი: ცვლადების შეცვლა ისე, რომ კონსოლში გამოჩნდეს:
// a is 8
// b is 3
// მოცემული წესები:
// 1. არ შეცვალოთ let a და let b.
// 2. არ შეგიძლიათ დაწეროთ რიცხვი პირდაპირ.
// 3. არ შეგიძლიათ ხელახლა გამოაცხადოთ ცვლადები.








// მე ეს შევძელი, მაგრამ სწორია თუ არა არ ვიცი

// let a = "3";
// let b = "8";

//  a = prompt("a is" +b);

//  b = prompt("b is" +a);

// // prompt("a is" +a);


// // prompt("b is" +b);  



// console.log("a is " + a); //8
// console.log("b is " + b);//3





// ====================================================
// ოპერატორები
// ====================================================

// არითმეტიკული ოპერატორები 

// ესეც დავწერე

// let num1 = 5;
// let num2 = 3;



// console.log(num1 + num2);  შეკრება


// let num1 = 5;
// let num2 = 3;


// console.log(num1 - num2);  გამოკლება



// let num1 = 5;
// let num2 = 3;

// console.log(num1 * num2);  გამრავლება


// let num1 = 5;
// let num2 = 3;

// console.log(num1 / num2);  გაყოფა


// let num1 = 5;
// let num2 = 3;


// console.log(num2 / num1);  გაყოფა





// console.log(5 % 4);  ნაშთი

// console.log(5 % 2);  ნაშთი

// console.log(5 ** 3);  //ხარისხი


// let num1 = 5;
// let num2 = 3;


// console.log(++num1); // 6

// console.log(--num2); 

// console.log(num1 ++);


// console.log(num2 --);






// დარჩა ეს




/* მინიჭების ოპერატორები */
// let x = 5;
// x += 3;
// x -= 2;
// x *= 4;

// x /= 2;

// x %= 5;
// console.log(x);

/* შედარების ოპერატორები */
// console.log(5 == "5");
// console.log(5 === "5");
// console.log(5 != 3);
// console.log(5 !== "5");
// console.log(5 > 3);
// console.log(5 < 3);

/* ლოგიკური ოპერატორები */
// console.log(true && false);
// console.log(true || false);
// console.log(!true);
 /*
====================================================
საუკეთესო პრაქტიკა
====================================================
- გამოიყენეთ ===, !== – თავიდან აგაცილებთ გაუგებარ შედეგებს
- მინიჭების ოპერატორები გამოიყენეთ გასაგებად
- ლოგიკური ოპერატორები უნდა იყვნენ მკაფიოები
- არითმეტიკული ოპერატორები – მხოლოდ საჭიროების შემთხვევაში, მაგრამ გასაგებად
*/
// <!-- script.js
// ნაჩვენებია script.js -