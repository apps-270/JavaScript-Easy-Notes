console.log(null==undefined); //true
console.log(null=0); //false
console.log(null>=0); //true
console.log(null >= 0); // true
console.log(undefined==0); //false
//// Theory:
// JavaScript uses loose equality (==) and type coercion, which can lead to unexpected results.
// - `null == undefined` is true because both represent "no value" and are loosely equal.
// - `null >= 0` is true due to coercion: `null` becomes 0, so 0 >= 0 is true.
// - `undefined == 0` is false because `undefined` doesn't coerce to a number in comparisons.
// - Using `=` instead of `==` is an assignment, not a comparison, and will throw an error.
// These examples highlight how JavaScript handles comparisons between different types,
// often converting values implicitly. Always use strict equality (`===`) when possible
// to avoid confusion and ensure predictable behavior.