// // console.log("fetching data please wait !");

// // setTimeout(() => {
// //   console.log("Code will be Execute after 3 second ");
// // }, 3000);

// // console.log("done!");

// // setInterval(() => {
// //      console.log("hello world");

// // },3000);

// //  setTimeout(() => {

// //      console.log("hello world ");

// // }, 3000);

// // deposit
// // widrawl
// // Total Amount
// // acccountNo
// // userName

// // let days = prompt("Enter days")

// let user

// switch () {
//     case 1:
//         console.log("sunday");

//         break;
//     case 2:
//         console.log("munday");

//         break;
//     case 3:
//         console.log("tuesday");

//         break;
//     case 4:
//         console.log("wednesday");

//         break;
//     case 5:
//         console.log("tursday");

//         break;
//     case 6:
//         console.log("friday");

//         break;
//     case 1:
//         console.log("saturday");

//         break;

// }

// Callback Function Example

// function greet(name, myFunction) {
//     console.log('Hello world');

//     // callback function

//     myFunction(name);
// }

// // callback function
// function sayName(name) {
//     console.log('Hello' + ' ' + name);
// }

// setTimeout(greet, 2000, 'John', sayName);

// function greet(name, myFunction) {
//     console.log("hello");
//     myFunction(name);

// }

//     function anotherFunction(name) {
//         console.log(name);
// }

// greet("jhon");
// sayName()
//
// setTimeout(()=>{
//   greet("jhon")
// },3000)

// function gatedata(userName, lastName) {
//     setTimeout(() => {

// console.log("first", userName);

//   if (lastName) {
//     lastName()

//   }
//     }, 3000);
// }

// gatedata("Ahtasam",()=>{
//   gatedata("Ansari")
// })

// promise function
// let say = new Promise((resolve, reject)=>{
//      console.log("Hello World");
//      resolve("succesful")

// });

// let myPromise = new Promise((resolve, reject)=>{
//      // let sucess = true;
//      let sucess = false;
//      if(sucess){
//           resolve("Operation Succesful")
//      }
//      else{
//           reject("Operation faild")
//      }
// })
// myPromise.then(result =>{
//      console.log(result);      //handlers succes

// })
// myPromise.catch(Error =>{      //handlers failds
//      console.log(Error);

// })

//////////////////////////////////////////////////////////

// create a promise function in javascript
// let myPromise = new Promise((resolve, reject) => {
//   let data = {
//     name: " ahtasam ansari",
//     age: 12
//   };

//   if (data) {
//     resolve("your data is full fild");
//   } else {
//     reject("data is lost");
//   }
// });

// myPromise
//   .then(data => {
//     console.log("succesful data");
//   })
//   .catch(Error => {
//     console.log("data is faild");
//   });
// myPromise.data


// let url = fetch("https://fakestoreapiserver.reactbd.com/smart")
// function asyncFunction() {
//      return new Promise((resolve, reject) => {
//           setTimeout(() => {
//                let a = 10;
//                let b = 20;
//                // console.log(a+b);
//                // resolve("success")
//                reject("error")

//           }, 3000);
//      })
// }
// let p1=asyncFunction()
// p1.then((result)=>{
//      console.log("data is succesfully submit");
     
// }).catch((Error)=>{
//      console.log("some Error");
     
// })





// let url = fetch("https://fakestoreapiserver.reactbd.com/smart")
// function async() {
//      return new Promise((resolve, reject) => {
//           setTimeout(() => {
               
//                resolve("success")
//                reject("error")

//           }, 3000);
//      })
// }
// let p1=async()
// p1.then((result)=>{
//      console.log("data is succesfully submit");
     
// }).catch((Error)=>{
//      console.log("some Error");
     
// })



// async function gatedata() {

//      let response = fetch('https://jsonplaceholder.typicode.com/posts/1/comments')
//      let data =   (await response).json()

//      console.log(data);
     
// }
// gatedata()

// function number (value) {
     
//                return new Promise((resolve, reject) => {
//                console.log("geting the data plese 1 second wait :");
//                setTimeout(() => {
//                document.writeln( value);
                    
                    
//                }, 2000);
//                },)
     
// }
// number(12)



// let getfects=async()=>{
// let url =  ('https://jsonplaceholder.typicode.com/posts/1/comments')
// // let response = await ( await fetch (url)).json()
// let response = (await fetch (url)).json()
// // let data = await (response.json());
// console.log(response);
// }
// getfects()



let getfects = async () => {
     let url = 'https://jsonplaceholder.typicode.com/posts/1/comments';
     
    try {
        let response = await fetch(url);
        let data = await response.json();

        // Target the correct <tbody> by ID
        let tbody = document.getElementById('table-body');
        tbody.innerHTML = ""; 

        data.forEach(comment => {
             let row = document.createElement('tr');
             
             row.innerHTML = 
            `<td>${comment.postId}</td>
             <td>${comment.id}</td>
             <td>${comment.name}</td>
             <td>${comment.body}</td>`;
             tbody.appendChild(row);
          });

     } catch (error) {
          console.error('Error fetching data:', error);
     }
};
getfects();



