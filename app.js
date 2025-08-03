// 1 1. Create a full name message using variables. Combine first and last name into fullName and alert it
var firstname = "Azan ";
 var lastname ="Ahmed ";
 let Fullname = firstname+lastname;
console.log(Fullname);
alert("Azan Ahmed")
// 2  What will be the output of
   let a = "5";
   let b = 2;
   let result = a + b;
   console.log(result)
//    the result is 52 because the js understand the "a" value as a string and the "b" value will be understand as a number 
// 3 Guess the output and explain:
  let e = 10;
   let f = 5;
   let g = ++e + f-- + --f;
   console.log(g)
// the result is 19 bcz "e" has the pre-increement so it become "11"and the second "f" in the expression have the post decreement so it becomes "4"
// and the last "f " contain pre-decreement so it will becomes "4" .

// 4  Convert string '20' to a number and multiply it with 3. Show the output
let s = "20";
let p = s*3;
console.log(p)


// 5 . Write an expression that gives the remainder 1 when divided by 3.
let q = 7;
let r = q%3;
console.log(r)

// 6 Using the variables below, alert the message:
     let student = "Azan";
   let score = 90;
  let Output= "Azan got 90 marks in JavaScript!";
  alert("Azan got 90 marks in JavaScript!")

//   7. Combine pre/post increment in one expression and explain the output
  let x = 6;
   let y = x++ + ++x - --x;
   console.log(y);
// the result is 7 bcz the first x has the post-increement so it becomes "6" same as first "x=7 now" the second "x"hass pre-increement so its value becomes 7 to 8
// and the last variable has the pre-decreement which makes the value 8 to "7" .so it subtract from 2nd variable so the value becomes  .
// then 1 add to first variable value so it becomes 7

// 8
// 1- let #m =1;
 let m =1;
// 2- let (n=3;
let n=3;
// 3- let 2o=2;
let o2=3;
// 4- let *i=5;
let i=5;
// 5- let b b=2;
let bb=3;

// 9. A perfume costs 2500 PKR. Write a JS expression to calculate the price of 4 perfumes and alert the bill
let perfumeprice=2500;
let allperfumeprice=perfumeprice*4
alert(allperfumeprice)

//  10. Create your own math expression using 3 operators and one variable, then explain it in comments
 let h=8;
 let k=h%h+h*h;
 console.log(k)
//  the answer is 64 .this is bcz when h is divide by h its ans is 0 then 0 adds h so its become 8 then h multiplied by h so it becomes 64 .


// Bonus: What will be the output of the following code and why
 let msg =  (5 + 5) * 2;
 alert(msg)
//  the ans is 20 bcz first we solve the brackets so it becms 10 the it will be multiplied by 2 so it becomes 20