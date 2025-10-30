// const http = require('http'); // Use 'require' for built-in Node.js modules
// const PORT = 3000;
// const HOST = 'localhost';

// // Create HTTP server
// const server = http.createServer((req, res) => {
//      console.log(req);
//   // Set CORS headers for all responses
//   res.setHeader('Access-Control-Allow-Origin', '*'); // Allow any origin
//   res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS'); // Allow POST and preflight (OPTIONS)
//   res.setHeader('Access-Control-Allow-Headers', 'Content-Type'); // Allow Content-Type header

//   if (req.method === 'OPTIONS') {
//     // Handle preflight request
//     res.writeHead(204); // No Content
//     res.end();
//     return;
//   }

//   if (req.method === 'POST') {
//     //res.writeHead(200, { 'Content-Type': 'text/plain' });
//     res.end(`Server running on PORT ${PORT}`);
//   } else {
//     res.writeHead(405, { 'Content-Type': 'text/plain' });
//     res.end('Only POST requests are allowed');
//   }
// });

// // Start server
// server.listen(PORT, HOST, () => {
//   console.log(`Server is running at http://${HOST}:${PORT}`);
// });


// let person ={
//   name : "Ahtasam Ansari",
//   contact : 7465917072,
//   addresh : "Noida",
//   pin : 246761,
// }
// let convertTojson = JSON.stringify(person)
// console.log(convertTojson);
// let convertToObj =JSON.parse(convertTojson)
// console.log(convertToObj);

// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   language: "",
//   set lang(lang) {
//     this.language = lang

//   }
// };
// person.lang="Javascript"
// console.log(person.language);



// let num = 1;
// ++num
// console.log(num);
// console.log(num);


// >=
//  ===
// ? 

// :

// && 


// || 

// let person={
//      Fullname: function(){
//           return this.firstName + " " + this.LastName;
//      }
// },
//  person1 ={
//  firstName : "Jhon",
//  LastName : "Doe",
//  }

//   let hy=  person.Fullname.apply(person1)
//  console.log(hy);

// Q1 what is array 
 // array is collection multiple value of data to store singal variable 
 
// Q2. How do you access elements in an array?

// let fruits = ["mango","greps","watermalon","stroberry"]
// console.log(fruits[0]);
// console.log(fruits.length);

//Q3. How do you add/remove elements?
  // add the array value of last indexing using push() method
// let  num = [22,33,44,55,66,77]
//      num.push(88)
//      console.log(num);

// remove the value of last index from array using pop ()method

     
// let  num = [22,33,44,55,66,77]
//      num.pop()
//      console.log(num);

// add the array value of staring inndex value using unshift() method
// let  num = [22,33,44,55,66,77]
//      num.unshift(21)
//      console.log(num);

// remove the array of first value of array using shift() method

// let  num = [22,33,44,55,66,77]
//      num.shift()
//      console.log(num);

// add the value of array in bitween using of splice() method


// let  num = [22,33,44,55,66,77]
//      num.splice(3, 0, 99)
//      console.log(num);

// remove of part from arary in using for slice () method



// let  num = [21,[22,33,44,55,66,77]]
//  let num1 = num[1].slice(2, 5)
//      console.log(num1);


// Q4. How do you check if a variable is an array

// let  num = [22,33,44,55,66,77];
// let num1 = Array.isArray(num)
// console.log(num1);

// Q5. What does map() do
// let num = [2,3,4,5,6,7,8]
// let num1 =num.map((val)=>{
//      return  val * val

// })

// console.log(num1);

//Q6 Filter method of arary 

// let num = [2,3,4,5,6,7,8]
// let num1 =num.filter((val)=>{
//      // return  (val %2==0)
//      return  (val > 5)

// })

// console.log(num1);

 //Q 7 What is reduce() used for?


// let num = [2,3,4,5,6,7,8]
// let num1 = num.reduce((accu , crun)=>{
//      return accu + crun

// } )
// console.log(num1);

// reduce method return a singal values not change a original array
// reduce not return  new array

// forEach not return a new array 
// map function return a new array


// this is a callback function
// let number = [2,3,4,5,6,7]
// number.forEach((val)=>{  
//      console.log(val * 2);
     
// })

// How do you remove duplicade value from araay
// let num = [2,2,33,44,5,5,4,4]

// let num1 = [...new Set(num)]
// console.log(num1);

// Set()

// let num = [44,[55,[6,6,[2,[4]]]]]
// let flat = num.flat(5)
// console.log(flat);
// console.log(num);




// let nested = [1, [2, [3, 4]]];
// let flat = nested.flat(2); // [1, 2, 3, 4]