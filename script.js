// var, let and const;

// declaration and initialization

// Window mein add hota hai in var 
// function scoped hota hai
// aap phire declare kar skte ho same name se and error nahi ayega


// Temporal dead zone - - utna area jitne mein js ko  pata toh hai ki variable exist krta hai but vo v;aue nahi de skta

// tdz is not for var there is hoisting

// hoisting impact per type
// hoisting -> ek variable ko jab js mein banate hain vo 2 hisson mein tut jata hai to uska  declare part upar chala jata hai and usla initialization part nneche rah jata hai
// var a = 12; var a = undefined; a = 12;

// learn abt Object.freez

// Data types are of 2 types --> 1. Primitive (all the data that are under some sort of barackets like -> Numebers, Stirngs, Booleans, null), 2. rafrence Data types (All the data thta are written under some brackets like Array, funtiions, objects)

// primitives -> sari values jinko copy krne pe tumko ek real value mil jayegi
// '' - single quotes
// "" - double quotes
// `` - backticks

// refrence -> inko copy krne pe real copy nahi milegi but apko refrence milega parent ka.
// [] {} ()


// symbol -> unique immutable value
//  let a = Symbol("Karan"); let b = Symbol("Karan"); both of these are unique
// bigint
// let a = 9007199254740991n; we can actully use more the the MAX value that is allowed in the JS by adding n at the end of the number


// type corcion -> concept jismein apka el type automatically convert ho jayega

// Truthy and Falsy values
// JS has divided everthing into true and false values so even if write any value inside the conditional statements where the should be only true or false value the JS converts it into true or false.
// false 0 null undefined document.all NaN "" --> false
// rest everything is a true value



// Operators +, -, *, /, % etc.

// console.log(((v1, v2) => v1 + v2)(4,8));

// jab arguments kai sare a=hain toh humein utne hi parameter bannane honge to usi se bachne ke liye hum ... (rest) operator ka use krte hain.


// early return 

// first class fnc ka matlb hai fnc ko value to treat kr skte hain

// higher order func - vo fnc hota hai jo return kare ek func ya phir  acept kare ek fnc apne parameter mein
// function abcd() {
//   return function (){
//     console.log(1+4);
// };
// }

//  abcd()();

// Pure vs Impure fnc
// // aisa fnc jo bahar ki value ko na badle vo hai pure
// let a = 12;
// function abcd(){
//     console.log("hehehe")
// }

// aisa fnc jo bahar ki vallue ko badal de vo hai impure fnc
// function abcde(){
//     a++;
// }

// Closures -> ek fnc jo return kre ek aur fnc and return hone wala fnc humesha use krega parent fnc ka koi variable;
// function ab(){
//     let a = 10;
//     return function (){
//         a++;
//         console.log(a);
//     }
// }
//  ab()();


// lexical scoping
// function abc(){
//     let a ;
//     function ab(){
//         let b;
//         function abcd(){
//             let c;
//         }
//     }
// }

// IIFE -> Immideatly Invoked Fnc expression

// (function abcd(){
//     console.log("Karan")
// })()


// Hoisting in fnc and fnc expression
// if there is normal fnc then it will work in hoisting and if the there is epression fnc then it will thow an error of u cannot access the variable_name before the initialization

// abc()
// a();
// function abc(){
//     console.log("Karan");
// }
// let a = function(){
//     console.log("Yadav")
// }
 

// console.log(((a,b) => a*b )(2,3));

// let a = (...arr) => {
//     for(let i = 0; i< arr.length; i++)
//         console.log(arr[i]);
// } 
// a(1,2,3,4,6,"Karan",8,9);

// function cal(price, dis){
//       return function (){
//         return (price-(price*(dis/100)))
//       }
// }
// let a = prompt("Enter the price of ure product");
// let b = prompt("Enter the discount on the price");
// let calculate = cal(a,b);
// console.log(calculate());


// ****-----******

// function counter(){
//     let count = 0;
//     return function(){
//         return count++;
//     }
// }
// let c = counter();
// console.log(c());
// console.log(c());
// console.log(c());

// let d = counter();
// console.log(d());
// console.log(d());
// console.log(d());
// console.log(d());


