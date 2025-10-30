// console.log(4+5);
// operators in js 
// adition    +
// subtraction  -
// multiplication *
// dividtion      / 
// modulas        %
// increment operators  ++
// decrement operators --



// let a = 7;
// let b = 6;

// console.log("a =", a);  // 7
// console.log("b =", b);  // 6
// console.log("a + b =", a+b);  //13
// console.log("a - b =", a-b);  // 1
// console.log("a * b =", a*b);  // 42
// console.log("a/ b =", a/b);   // 
// console.log("a % b =", a % b); // 2




// let c = 2;
// let d = 3;
// console.log(" c ** d = ", c ** d);
// what is unary operators  
// post increment a++
// pree increment ++a
// post decrement a--
// pree decrement --a

// let a = 10 ;
// console.log("++a =", ++a);
// console.log('a++ =', a++);
// console.log(a);

// asignment operators  =+ ; =*; =5 ; =/

// let number = 90;
// number  += 10;
// console.log("Number is +=, ",number);
// number  -= 10;
// console.log("Number is -=, ",number);
//  number  *= 10;
//  console.log("Number is *=, ",number);
//  number  %= 10;
//  console.log("Number is %=, ",number);
//  number  /= 10;
//   console.log("Number is /=, ",number);

// comparision operators 
// ==  equal to
//!==  not equal to
// === strict equal


// let num1 = 20 ;
// let num2 = 30 ;
// console.log("num1 and num2 ==",num1 ==num2); // false
// console.log("num1 and num2 ==",num1 !==num2); // true
// console.log("num1 and num2 ==",num1 ===num2); // false

// > gretar than 
// >= gretar than equal to
// < less than 
//  <= less than equal to


// const  value1 = 600;
// const value2 = 650;

// console.log("value1 > value2 =", value1 > value2); // false
// console.log("value1 > value2 =", value1 >= value2); // false
// console.log("value1 > value2 =", value1 < value2); // true
// console.log("value1 > value2 =", value1 <= value2); // true

// Logical operator in && || !, and or not ye these are three operaor 
// let a = 6;
// let b = 5;
// cond1 = a===6; // true 
// cond2 = b==a;   // false
// console.log("cond1,&& cond2!", cond1 && cond2);
// console.log("cond1,&& cond2!", cond1 ||cond2);

// && and and operator ke me jab dono value true hongi tabhi true return krega else 1 bhi value false hogi to ye false hi return krega 

// || Logical operator if any one value true than return true ye nhi ye shi kerdo
// Logical && 
// Logical ||
// Logical !  true ko false false ko true convert this operator 

// let num = 10;
// let num2 = 20;

// console.log("Num , Num2=", !(num ==num2));

// if else condition in javascript 

// let mode = "Light";
// let color;
// if(mode ==="Dark"){
//     color = " Black";
// }
// if(mode==="Light"){
//      color= "White";
// }
// console.log("Mode is :",color);

// the program is check the even number and odd number ! let getsstarted 

// const num1 = 5;

// if (num1 %2===0){
//      console.log("number is proper Even ! " );

// }
// else {
//      console.log("number is proper Odd !");

// }
// console.log(num1);

// write the program is if else condition print to be age Lavel !

// const age = 19 ;
// if (age  > 60 ){
//      console.log("senior" ,age);

// }
// else if (age > 39 ) {
//      console.log("junior", age);

// }
// else if(age < 20){
//      console.log("Middle", age);

// }
// else{
//      console.log("Plese Enter the right Number");

// }


// Write the program check the background color in web page !

// let  mode ='';
// let Color;

// if (mode === "Dark"){
//      Color = "black";

// }
// else if (mode ==="Blue"){
//      Color = "Blue";

// }
// else if( mode ==="yellow"){
//      Color = "Yellow"

// }
//  else if (mode ==="orange"){
//      Color = " orange";

// }
// else{
//      Color = "Sky blue";
// }

// console.log(Color);

// ternary operator in javascript 
// ?  : these are ternary operator 
// let age = 20;

//  let res = age > 18 ? "Lets go to Movei" : "Lets go to Study"

// console.log(res);

// switch state ment in js


// let fruits = "papayas";
// switch (fruits) {
//      case 'Mango':
//           console.log("this is mango");

//           break;
//      case 'Orange':
//           console.log("this is orange");
//           break;
//      case 'papayas':
//           console.log(" this is papayas");
//           break;
//      default:
//           console.log(`sorry sorry ${fruits}`);

//           break;
// }

// get user to input number using prompt check if no. multiple 5 or not!
// let input = prompt("Enter the nuber")
// if (input %5===0) {
//      console.log(input,"You are Correct answer");   
// }
// else {
//      console.log(input,"Try again");
     
// }

// write a program which can give grades  student according to  there scores

// let score = prompt("Enter your marks  under 1 to 100 :");
// let grade ;

// if (score >= 90 && score <= 100 ){
//      grade = ' A';
// }
// else if (score >=70 && score <=89){
//      grade = 'B'
// }
// else if (score >=50 && score <=69){
//      grade = 'C'
// }
// else if (score >=33 && score <=49){
//      grade = 'D'
// }
// else {
//      console.log("sorry you faild try again !");
     
// }
// console.log("this is your grade :", grade);


// let a = 10 ;
// let b = 20;
// let tem ;

// tem=a;
// a=b;
// b=tem;

// console.log(`value of a: ${a} value of b:${b}`);


// let str = "javsacript ";
// // let str1=str.charAt(4)
// // let str1=str.indexOf('s')
// let str1=str.replace("hapodshsd ",'shh')
// console.log(str1);

// let str = "javascript";
// let str1 =str.substring(2,5)  // method mean some part of string
// let str1 =str.substr(2,5)  // method mean some part of string
// console.log(str1);
// let date = new Date()
// let today = date.getDate()
//      console.log(today);
     

// let today = new Date();
// let day = today.getDate();
// console.log(day); // Output: (Depends on the current date)
// let a = 10;
// console.log(++a);// 11
// console.log(a++); //10
// console.log(--a);// 9
// console.log(a--);  //9
// console.log(a);

// let num1 = '20';
// let num2 = 20;
// console.log(num1!==num2); //false

// let age = 20;
// let status = (age >= 20 ? " You can Vote" :"You cannot Vote"  ) 

//      console.log(status);

// let ans1 =(true && true && false)
// console.log(ans1);  // true

// let ans = (true || true || false)
// console.log(ans);


// false Value in 
// undefine
// false
// null
// nan
// 0
//  truthy value in 
// jo value false nhi hoti wo sab truthy hai 
// console.log(false || 3 ||4||57||8); // 3




 
     
// console.log(2&5);



let num1 = 10
let num2 = 60
let num3 = 40

if (num1 < num2 && num1 > num3) {
     console.log("num1 is small   number");
     
     
}

else if(num2 < num1 && num2 > num3) {
     console.log("num2 is largest  number");
     
     
}
else if (num3 > num1 && num3 > num2) {
     console.log("num3 is largest  number");
     
     
}
else {
     console.log("enter a valid number");

     
}