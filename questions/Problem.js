const user1 = { name: "Alice", age: 25 };
const user2 = user1;

user2.age = 30;

console.log(user1.age);

/*
Mysterious Mutation

Object Reference Mystery #02


Description Content
The Output: 30

The Explanation:

Pass by Reference: In JavaScript, objects are not copied by value. When you write const user2 = user1, you aren't creating a new object. Instead, both user1 and user2 now point to the same location in memory.

The Mutation: Because they point to the same object, changing user2.age also changes user1.age. This is called a "side effect."

The Solution: To create a truly separate copy, you should "spread" the object: const user2 = { ...user1 }; Now, changing user2 won't affect user1!

#javascript #codingtips #webdev #programming #softwaredevelopment #jstutorial #cleancode #javascriptlearning #codingbugs #interviewprep


*/



console.log(a); // Result 1
console.log(b); // Result 2

var a = "Hello";
let b = "World";


/*
Temporal Dead Zone
Var vs Let: The Hoisting Nightmare! 👻 | JavaScript Challenge

Description Content
The Answer:

Result 1: undefined

Result 2: ReferenceError: Cannot access 'b' before initialization

The Explanation:

Hoisting with var: When you use var, JavaScript "hoists" the declaration to the top of the scope and initializes it as undefined. This is why you don't get an error, just an empty value.

Hoisting with let & const: These are also hoisted, but they are not initialized. They enter what is called the Temporal Dead Zone (TDZ).

The Bug: Accessing a variable in the TDZ throws a ReferenceError. Even though the variable exists in memory, you aren't allowed to touch it until the code actually reaches the line where it is defined.


YouTube Tags
#javascript #hoisting #codingtips #webdevelopment #programming #jsbug #softwareengineering #letvsvar #codinginterview #webdev


*/


function createCounter() {
  let count = 0;
  
  return function() {
    count++;
    console.log(count);
  };
}

const counter = createCounter();

counter(); // Output A
counter(); // Output B


/* 
Closures are often considered the "final boss" of JavaScript interviews. This question is perfect for a Short because it shows how a function can "remember" things even after it has finished running.

The "Memory Leak" Mystery
The Code Snippet (For your video):

JavaScript

function createCounter() {
  let count = 0;
  
  return function() {
    count++;
    console.log(count);
  };
}

const counter = createCounter();

counter(); // Output A
counter(); // Output B
Video Title
Functions That Never Forget! 🧠 | JavaScript Closures Explained

Description Content
The Answer:

Output A: 1

Output B: 2

The Explanation:

The Secret Cache: When createCounter runs, it creates a variable count. Usually, when a function finishes, its variables are deleted.

The Closure: Because the inner function is returned and still "references" count, JavaScript keeps that variable alive in a special bubble called a Closure.

Persistent State: Every time you call counter(), it accesses that same "remembered" count variable and increments it.

Why is this a "Bug" sometimes? If you create thousands of these functions and never use them, they keep holding onto memory that the Garbage Collector cannot clean up. This is a common cause of memory leaks!

YouTube Tags
#javascript #closures #coding #programming #webdev #softwareengineering #jsconcepts #interviewprep #frontend #codingtips

*/

