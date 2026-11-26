import "dotenv/config";
import express from "express";
import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";

/*const app = express();
const port = Number(process.env.PORT) || 3001;
const mongoUri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || "campusly";

const courses = [
  {
    id: "design-fundamentals",
    title: "Design Fundamentals",
    category: "DESIGN",
    instructor: "Alex Morgan",
    progress: 72,
    color: "violet"
  },
  {
    id: "web-development",
    title: "Introduction to Web Development",
    category: "DEVELOPMENT",
    instructor: "Jordan Lee",
    progress: 48,
    color: "blue"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Essentials",
    category: "MARKETING",
    instructor: "Taylor Kim",
    progress: 26,
    color: "orange"
  }
];

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/courses", (_request, response) => {
  response.json(courses);
});

app.use(express.json({ limit: "10kb" }));

async function start() {
  if (!mongoUri) {
    throw new Error("MONGODB_URI is required. Set it in your .env file.");
  }

  const client = new MongoClient(mongoUri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();

  const users = client.db(databaseName).collection("users");
  await users.createIndex({ email: 1 }, { unique: true });

  app.post("/api/users", async (request, response) => {
    const { name, email, password, role } = request.body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof role !== "string"
    ) {
      return response.status(400).json({
        error: "Name, email, password, and role are required."
      });
    }

    if (!["student", "staff"].includes(role)) {
      return response.status(400).json({
        error: "Role must be either student or staff."
      });
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 1 || normalizedName.length > 100) {
      return response.status(400).json({
        error: "Name must be between 1 and 100 characters."
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return response.status(400).json({ error: "Enter a valid email address." });
    }

    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return response.status(400).json({
        error: "Password must be at least 8 characters and no more than 72 bytes."
      });
    }

    try {
      const passwordHash = await bcrypt.hash(password, 12);
      const createdAt = new Date();
      const result = await users.insertOne({
        name: normalizedName,
        email: normalizedEmail,
        role,
        passwordHash,
        createdAt
      });

      return response.status(201).json({
        user: {
          id: result.insertedId.toString(),
          name: normalizedName,
          email: normalizedEmail,
          role,
          createdAt
        }
      });
    } catch (error) {
      if (error?.code === 11000) {
        return response.status(409).json({ error: "An account with this email already exists." });
      }

      console.error("Failed to create user:", error);
      return response.status(500).json({ error: "Could not create the user." });
    }
  });

  app.listen(port, () => {
    console.log(`Campusly API listening on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error("Failed to start Campusly API:", error);
  process.exitCode = 1;
});

*/

// const fs = require('fs');
// console.log('Before file read');
// fs.readFile('myfile.txt', 'utf8', (err, data) => {
//   if (err) throw err;
//   console.log('File contents:', data);
// });
// console.log('After file read');


import fs from 'fs';

// console.log('Before file read');
// fs.readFile('myfile.txt', 'utf8', (err, data) => {
//   if (err) throw err;
//   console.log('File contents:', data);
// });
// console.log('After file read');


// Blocking code example
// console.log('Start of blocking code');
// const data = fs.readFileSync('myfile.txt', 'utf8'); // Blocks here
// console.log('Blocking operation completed');
// console.log('File contents:-------------', data);

// // Non-blocking code example
// console.log('Start of non-blocking code');

// fs.readFile('myfile.txt', 'utf8', (err, data) => {
//   if (err) throw err;
//   console.log('Non-blocking operation completed');
//   console.log('File contents:', data);
// });
// console.log('This runs before the file is read');


const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Task finished!");
  }, 500);
    // resolve("Task finished!");

});

myPromise.then((result) => {
    console.log(result); // Task finished!
});



// const login = new Promise((resolve, reject) => {
//   const isLoggedIn = false;

//   if (isLoggedIn) {
//     resolve("Login success");
//   } else {
//     reject("Login failed");
//   }
// });

// login
//   .then((msg) => console.log(msg))
//   .catch((err) => console.log(err));

//   fetch("https://jsonplaceholder.typicode.com/todos/7")
//   .then(
//       (response) => response.json())
//   .then(
//     (data) => console.log(data))
//    .catch((error) => console.log("Something went wrong:", error));


  
/*
function cookPizza() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Pizzasss is ready");
    }, 1000);
  });
}

cookPizza()
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });


*/
  // fetch("https://jsonplaceholder.typicode.com/users/565651")
  // .then((response) => {
  //   if (!response.ok) {
  //     throw new Error(`Request failed: ${response.status}`);
  //   }
  //   return response.json();
  // })
  // .then((data) => console.log(data))
  // .catch((error) => console.log("Something went wrong:", error));

  //async 
  
  /*  function getUser() {
  // const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  // const data = await response.json();
  fetch("https://jsonplaceholder.typicode.com/users/565651")
  .then((response) => { console.log("Raw response:", response);
    if (! response.ok) {
      console.log("Response not True:", response);
      throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.log("Something went wrong:", error));
}
// getUser();


 import { readFile } from "node:fs/promises";
 
const promise1 = Promise.resolve('First result by Anupama');
const promise2 = new Promise((resolve) => setTimeout(() => resolve('Second result by Ayansh'), 1000));
const promise3 = readFile('myfile.txt', 'utf8'); // Read local file instead of fetch

Promise.all([promise1, promise2, promise3])
  .then(results => {
    console.log('Results:', results);
    // results[0] is from promise1
    // results[1] is from promise2
    // results[2] is the content of data.txt
  })
  .catch(error => {
    console.error('Error in one of the promises:', error);
  });


  function reverseString(str) {

    for (let i = str.length - 1; i >= 0; i--) {
    
      console.log(str[i]);
    
    }

  }

  console.log("Reversed string:");
  reverseString("1234567890");


  console.log("Duplicates function executed.---------------------------- <br/>");


  getDuplicates([1, 2, 3, 4, 5, 1, 2, 6, 7,4,5,6, 8, 9, 10]);


  function getDuplicates(arr) {

    const duplicates = [];

    const notDuplicates = [];

    for (let i = 0; i < arr.length; i++) {
        
        console.log(arr[i]);  
         
        console.log('-----------------------------');   
        console.log("Current element:",arr.indexOf(arr[i]));
        if (arr.indexOf(arr[i]) !== i && !duplicates.includes(arr[i])) {
          duplicates.push(arr[i]);
        } else {
          notDuplicates.push(arr[i]);
        }
      
    }

    console.log("Duplicates:", duplicates);
    console.log("Not Duplicates:", notDuplicates);
  }


  // reverse.mjs
// function reverseString1(str) {
//   let result = '';
//   for (let i = str.length - 1; i >= 0; i--) {
//     result += str[i];
//   }
//     return result;
// }

// const input = process.argv[2] ?? 'Anupama Maduriya';
// console.log(reverseString1(input));

// console.log(process.argv[2]);






function reverseString2(str) {
          let result = '';
          let i=0;
      for(i=str.length-1; i>=0;i--){
            result +=str[i];
      }
      console.log(result);
}

reverseString2("Ayansh Maurya");



function secondLargest(arr) {
  let first = -Infinity;
  let second = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > first) {
      second = first;
      first = arr[i];
      console.log("First:", first, "Second:", second);
    } else if (arr[i] > second && arr[i] < first) {
      second = arr[i];
      console.log("else if First:", first, "else if Second:", second);
    }
  }
  return second;
}

console.log(secondLargest([22,7,13,46,32,49,20,42]));  // 42


console.log(Infinity);      // Infinity
console.log(-Infinity);     // -Infinity
console.log(typeof Infinity);


//Remove duplicate elements from an array.

function removeDuplicates(arr) {
  const uniqueElements = [];
  const duplicateElements = [];
  for (let i = 0; i < arr.length; i++) {
    if(!uniqueElements.includes(arr[i])){
      uniqueElements.push(arr[i]);
    }else{
      duplicateElements.push(arr[i]);
    }
  }

  console.log("Unique elements:", uniqueElements);
  console.log("Duplicate elements:", duplicateElements);
}

removeDuplicates([1, 2, 3, 4, 5, 1, 2, 6, 7,4,5,6, 8,7 ,9, 10]);


function checkFrequency(arr) {
          const FrequencyMapArray = {};

          for (let i =0; i<arr.length;i++){
                 if(FrequencyMapArray[arr[i]]){
                   FrequencyMapArray[arr[i]]++;
                 }else{
                    FrequencyMapArray[arr[i]]=1;
                 }
          }

          console.log("FrequencyMapArray:", FrequencyMapArray);
}

checkFrequency([1, 2,4,2,1,7,3,2,9, 3, 2, 1, 3, 4, 5, 4, 5]);

*/



let name = 'Node.js';
const version = 20;

// Function declaration
function greet(user) {
  return `Hello, ${user}!`; // Template literal (ES6)
}

// Arrow function (ES6+)
const add = (a, b) => a + b;

console.log(greet('Developer')); // Hello, Developer!
console.log(add(5, 3));


import http from "http";
http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello World!');
}).listen(3000, () => {
  console.log("Server running at http://localhost:3000");
})


const app = express();
app.get('/', (req, res) => res.send('Hello World! from Express'));
app.listen(5000);



const colors = ["red", "yellow", "blue"];
colors[5] = "purple";
colors.forEach((item, index) => {
  console.log(`${index}: ${item}`);
});
// Output:
// 0: red
// 1: yellow
// 2: blue
// 5: purple

colors.reverse(); // ['purple', empty × 2, 'blue', 'yellow', 'red']

const array = ["a", "b", "c", "d", "e"];

// Copy to index 0 the element at index 3
console.log(array.copyWithin(0, 3, 4));
// Expected output: Array ["d", "b", "c", "d", "e"]

// Copy to index 1 all elements from index 3 to the end
console.log(array.copyWithin(1, 3));
// Expected output: Array ["d", "d", "e", "d", "e"]
