//Primitive
//7 Types: String, Undefined,Null, Bigint, Number, Boolean, Symbol

const score=33;
const scoreValue=33.4; //both are of number datatype float is not there in js

const isLoggedIn= false; //true/false
const outsideTemp= null; //null is a standalone value
let userEmail; //undefined => value which will later be defied or chosen

const id= Symbol("123"); //symbol=> unique
const anotherId= Symbol("123");
console.log(id===anotherId); //false

const bigNumber= 1234567890123456789012345678901234567890n; //bigint for very big numbers like stock market site or reddit
console.log(typeof(bigNumber)); //bigint

//Reference (Non-Primitive)
//Object, Arrays, Functions
//master objects and webevents of browser to master js
const heroes=["batman","superman","ironman"]; //array is a collection of items
console.log(heroes[1]); //superman
const myObj={
    name:"Apps270",
    age:21,
    isLoggedIn:false
}
console.log(myObj); //{ name: 'Apps270', age: 21, isLoggedIn: false }
console.log(myObj.name); //Apps270

const myFunc= function(){
    console.log("Hello World");
}
const Fun=()=>{
    console.log("Hello World");
}

//=====================================================
//stack vs heap memory
//primitive types are stored in stack memory
//reference types are stored in heap memory and the address of that location is stored in stack memory
//stack memory is faster than heap memory
//=============================================================

let myname="Apps270"; //stored in stack memory
let anotherName=myname;
anotherName="Code270";
console.log(myname); //Apps270
console.log(anotherName); //Code270

//non primitive
let user1 = {
    email: "user123@google.com",
    upi: "user123@okaxis"
};
let user2={
    email: "user456@google.com",
    upi: "user456@okaxis"
};
let user3=user1; //copying the address of user1 to user3
user3.email="222user@google.com"; //changing the email of user3
console.log(user1.email); 
console.log(user3.email);
//both will be same as both are pointing to the same address in heap memory
//to avoid this we can use spread operator or Object.assign method