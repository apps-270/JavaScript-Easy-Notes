const name="Apps270"; //string literal
const repoCount=" 33"; //string literal
console.log(typeof(name)); //string
console.log(typeof(repoCount)); //string
console.log(name + repoCount + "repos in github"); //Apps270c 33repos in github
//modern way of writing strings
console.log(`${name} has ${repoCount} repos in github`); //Apps270 has 33 repos in github
//template string or template literal
//backtick ``
const gameName= new String("FIFA"); //string object
console.log(typeof(gameName)); //object
console.log(gameName); //[String: 'FIFA']
console.log(gameName.toUpperCase()); //FIFA
console.log(gameName[0]); //F
console.log(gameName[3]); //A
console.log(gameName.length); //4
console.log(gameName.slice(0,2)); //Fi
console.log(gameName.split("")); //['F', 'I', 'F', 'A']
console.log(gameName.replace("A","E")); //FIFE
console.log(gameName.includes("FA")); //true
console.log(gameName.startsWith("FI")); //true
console.log(gameName.endsWith("A")); //true
console.log(gameName.__proto__); //String {}
console.log(gameName.charAt(2)); //F
console.log(gameName.indexOf("A")); //3


const newString= gameName.substring(0, 2); //Fi
console.log(newString); //Fi

const anotherstr= gameName.slice(1); //IFA
console.log(anotherstr); //IFA

const otherStr= gameName.slice(-2, 2); //empty string
console.log(otherStr); 

const newStr1 = {
    name: "        apps270       ",
}

newStr1.name = newStr1.name.trim(); // Removes spaces from both ends
console.log(newStr1.name);

// Using template string properly
console.log(`${newStr1.name} is a coder`);


const url="www.apps270.com%20about.html";
console.log(url.replace("%20", "-")) //www.apps270.com-about.html

//strings are immutable