let score=33;
console.log(typeof(score));
let score1= "33abc";
console.log(typeof(score1));
let valueinNumber= Number(score1);
console.log(typeof(valueinNumber));
console.log(valueinNumber); //will return NaN=> not a number
let score2= null;
console.log(typeof(score2)); //bug in js it shows object
/*
"33" = 33 can be converted into number
"33abc"=>NaN
true=>1
false=>0
 */
 //number to boolean
 let isLoggedIn = 1; // This is a number
let booleanIsLoggedIn = Boolean(isLoggedIn); // Converts the number to a boolean
console.log(isLoggedIn); // Logs the original number (1)
console.log(booleanIsLoggedIn); // This will print: true
console.log(typeof booleanIsLoggedIn); // This will print: boolean

let isLoggedIn1 = 0; // This is a number
let booleanIsLoggedIn1 = Boolean(isLoggedIn1); // Converts the number to a boolean
console.log(isLoggedIn1); // Logs the original number (0)
console.log(typeof(booleanIsLoggedIn1)); // This will print: boolean
console.log(booleanIsLoggedIn1); // This will print: false
/*
1 => true 0=>false
" " empty string => false
"apps" true*/

//number to string
let score3= 33;
let numscore= String(score3);
console.log(typeof(numscore));
console.log(numscore); //33

/****************************OPERATIONS****************************/
let a= 10;
let negativeA= -a;
console.log(negativeA); //-10

/*console.log(2=="2"); //true
console.log(2==="2"); //false
console.log(2+"2"); //22
console.log(2+ +"2"); //4
console.log(2+2); //4
console.log(2-2); //0
console.log(2**2); //4
console.log(2%2); //0 
console.log(2-"2"); //0 */
let str1 = "Hi";
let str2 = " Apps"; //space is also a character so that it will print with space and not HiApps
let str3 = str1 + str2;
console.log(str3); //HiApps

console.log("2" + "2"); //22
console.log(2+2+"2"); //42
console.log("2"+2+2); //222
// + is used for concatenation in strings
// * / - % are not used for concatenation in strings


//gameCounter
let gameCounter = 100;
gameCounter = gameCounter + 1;
gameCounter += 1; //shortcut
gameCounter++; //shortcut
console.log(gameCounter); //103
//++ is used to increase by 1
//-- is used to decrease by 1

//other example of gameCounter
let gameCounter1=10;
gameCounter1++;
console.log(gameCounter1); //11
