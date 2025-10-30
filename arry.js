// let num =[22,33,44,55,66,77]
// let num1=num.map((val)=>{
//      return val*val

// })
// console.log(val);
// let num =[22,33,44,55,66,77]
// let num1=num.filter((val)=>{
//      return val >44;

// })
// console.log(num1);


// const numbers = [1, 2, 3, 4, 5];

// const multiply = numbers.reduce((accumulator, currentValue) => {
//   return accumulator * currentValue;
// } );

// console.log(multiply); // Output: 15


// let reduceer = [11,22,33,44,]
// let reduceer1 = reduceer.reduce((acc, crunt)=>{
//      return  acc + crunt;
// })
// console.log(reduceer1);

//  closure function 
//    function outer() {
//      let count =0

//     function  inner(){

//          count++
//           console.log(count);

//      }
//      return inner()
// }
//  outer()


// setTimeout(() => {  
//      console.log('one');
// }, 2000);

// setTimeout(() => { 
//      console.log('two');
// }, 2000);
// setTimeout(() => {

// }, 2000);
// setTimeout(() => {

//      console.log('three');
// }, 2000);
// setTimeout(() => {
//      console.log('four');

// }, 2000);
// console.log('five');


// setTimeout(()=>{
// console.log("HY akul");

// },2000)

// setInterval(() => {
// console.log('hy manees');


// // }, 2000);

// Event Listner  in javascript 

//  const name = new Array(2,'sonu',true,22,334,54,556,8);
// //  name.pop()
// // let name1=name.slice(2,4)  // cut pees of array
//  name.splice(3,0,'name')

//  console.log(name);



// let arr = [2,3,4,5,5]
//  let arr1=arr.map((num)=>{
//      return num*num
// })
// console.log(arr1);

// let arr = [2,3,4,5,5]
// let arr1=arr.forEach(()=>{

//      console.log(arr1);

// })

//      let arr= [22,33,'kunal',"ajay",7,5];
//      let arr1=arr.filter((val)=>{
//     if (typeof(val)=="string") {
//      return true

//     }
//     else{
//          return false
//      }

// })
// console.log(arr1);


// let arr= [2,3,4,5,6]
// let arr1=arr.reduce((Total,num)=>Total+num,0)
// console.log(arr1);


// let arr = [1, 2, 3, 4,6, 5];
// let max = Math.max(...arr);
// console.log(max)

// let  arr = [1, [2, 3], [4, [5, 6]]];
// let flat = arr.flat(4);
// console.log(flat);
// remove an duplicate value
// ...new keyword and spread operator ko use kerke duplicate value ko remove ker sakte hai
// Q remove to duplicate value in array write a function
// let arr =[22,33,44,55,22,33,77,6,6]
// let arr1 = [...new Set(arr)]
// console.log(arr1);

// Q write a faabonichi series function in code 

// function Fabonichi(num){
//      let fibo = [0,1]
//      for(let i = 2; i <=num; i++){
//           fibo[i]= fibo[i-1] + fibo[i-2]
//      }
//      return fibo
// }
// console.log(Fabonichi(10));




// let arr1 = [1, 2, 3];
// let arr2 = [3, 4, 5];
// let merged = [...new Set([...arr1, ...arr2])];
// console.log(merged)



// function fibonachi(n) {
//      let fibo = [0, 1]
//      for (let i = 2; i <= n; i++) {
//           fibo[i] = fibo[i - 1] + fibo[i - 2]
//      }
//      return fibo

// }
// console.log(fibonachi(6));


// let arr = [1, 2, 3, 4, 5];
// let max = Math.max(...arr);
// let min = Math.min(...arr);
// console.log(max - min)
// let sum = [2,3,4,5,6]
// let Reucer =sum.reduce((acc,cru)=>{
//      return acc + cru;
// },0)
// console.log(" the of reduce method",Reucer);
// let sum = [2,3,4,5,6]
// let Mapval =sum.map((val)=>{
//      return val * val;
// })
// console.log(mapval);

// let sum = [2,3,4,5,6]
// sum.forEach((val)=>{
//      return val * val;
// })
// console.log(sum);

//Q  write a function factoriyal on n numbers in js
// function factoriyal(n){
//      let result = 1;
//      for(let i =1; i<=n; i++){
//           result *= i;
//      }
//      return result
// }
// console.log( factoriyal(6));


// Q write a fubnction in fabonachi series n numbers
// function fabonachi(n){
//      let fibo = [0,1];
//      for(let i = 2; i <= n; i++){
//           fibo[i]= fibo[i - 1] + fibo [i-2];
//      }
//      return fibo;
// }

// console.log( fabonachi(6));
// Q write the number of max.array
// let arr= [22,33,44,55,3,6]
// let arr1=Math.max.apply(null,arr)
// console.log(arr1);

// remove to duplicate value in array 
// let arr = [ 2,3,45,56,3,2]
// let arr1 = [... new Set(arr)]
// console.log(arr1);



// function fibonachi (n){
//      let fibo = [0, 1]
//      for (let i = 2; i<= n; i++){
//           fibo[i] =fibo[i-1]+fibo[i-2]; 
//      }
//      return fibo;
// }
// console.log(fibonachi(100))



// function fectorial(n){
//      let result = 1;
//      for(let i = 1; i <=n; i++){
//           result *= i 
//          }
//          return result;
// }

// console.log(fectorial(5));

// let arr = [ 2,3,44,5,56,77,778]
// let arr1  = Math.max.apply(null, arr)
// console.log(arr1);



// let arr = [2,3,4,5,5,6,8,8,2,3]
// let arr1= [... new Set(arr)]
// console.log(arr1);



// let arr =[]
// console.log(typeof arr);


// let Obj ={}
// console.log(typeof Obj);


// remove duplicate valu from array 
// the value remvoe from duplicate array usin [...new set(Num)]
// let Num = [2,3,4,56,75,44,3,4,5]
// let Num2 =[...new Set(Num)]
// console.log(Num2);




// let num = [2,3,4,5,6,7,8,65,44,33,3,4]
// let num1 = Math.max.apply(null, num)
// console.log(num1);


// let num = [2,3,4,5,6,7,8,65,44,33,3,4]
// let num1 = Math.min.apply(null, num)
// console.log(num1);

// function Factorial(n) {
//      let result = 1;
//       for(let i= 1; i <=n ; i++){
//           result *= i
//       }
//       return result

// }
// let  fact =Factorial(25) 
// console.log(fact);


// function fibonachiSe(n) {
//     let fibo=[0,1]
//     for(let i = 2; i <=n; i++){
//      fibo[i] = fibo[i-1]+fibo[i-2]

//     }
//     return fibo

// }
// console.log(fibonachiSe(10));

// this is closure function 
// closure functoion se ham outer function ko access ker sakte hai
// function outer() {
//      let str = 'Javascript';
//      function inner() {
//           console.log(str);


//      }
//      inner()

// }
// outer()


// slice method se ham apne array ki slice krete hai yani ke remove the value inside array 
// slice method 2 value leta hai indexing value and 

// let num = [2,3,4,5,643,2]
//  let num1=num.slice(4, num.length)
// console.log(num1);

// let num = [2,3,4,56,77,8,8]
// let num1= num.splice(5, 6, 20)
// console.log(num1);


// fecter number wo hite hai jo kisi bhi number se table me devide hote hai
// 

// function Factorial(InputNumber) {
//      if (InputNumber < 1) {
//           throw new Error('Input Number should be greter 1 ')
//      }
//      for (let i = 1; i <= InputNumber; i++) {
//           if (InputNumber % i === 0) {
//                console.log(i, "is number factor");
//           }
//           else {
//                console.log(i, 'is number not factor');

//           }
//      }
//      return InputNumber

// }
// Factorial(8)

// Even odd number 2 se devide kerne per remainder 0 Mil gya to Even hai verna odd hai

// program in prime Number 
// function EvenOd(InputNumber) {
//      if (InputNumber %2 ===0) {
//           console.log("number in Even");
          
          
//      }
//      else {
//           console.log("Odd");
          
//      }
//      return InputNumber
     
// }
// EvenOd(8)

// prime number wo hote hai jo khud se or one devide hote hai or remainder % 0 dete hai

// function fectorial(InputNumber) {
//      if (InputNumber <= 1) {
//           throw new Error("Length should be greter than 1")
          
//      }
//      for(let i =1; i <=InputNumber; i++){
//           if(InputNumber % i===0){
//                console.log(i,"is fector");
               
//           }
//           else{
//                console.log(i,"not a fecter");
               
//           }
//      }
//      return InputNumber
// }

// fectorial(6)


// function PrimeNumber(Input) {
//      let result=true;
//      for (let i= 2; i< Input; i++) {
          
          
//           if (Input % i===0) {
//                result =false
               
//                console.log(i);
//           }                  
//      }
     
// }
// console.log();
// PrimeNumber(7)


// console.dir("hello worlds");

let marks = [55,66,77,88,99,76]
let sum = 0;
for(let val of marks){
     sum += val
}
let avrage = sum/marks.length
  
console.log(`the avrage of marks student ${avrage}`);

