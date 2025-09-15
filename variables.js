console.log("Apps270")
const accountId = 144553
let accountEmail = "apps270@google.com"
var accountPassword= "12345"
let accountState; //undefined
accountCity= "Jaipur"
/*var, let, const are used to define items to the memory. Const are fixed*/
// accountId = 2 not allowed
console.log(accountId);
accountEmail = "abc@google.com"
accountPassword= "abcd"
accountPassword= "Delhi"
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
// console.table is to print data in tabular format
// don't use var, use let and const
/*prefer not to use var
because of its issue in function scope
and block scope
*/