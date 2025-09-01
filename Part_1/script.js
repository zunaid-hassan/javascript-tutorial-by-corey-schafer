// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 1 Exercise: https://www.youtube.com/watch?v=8JgU2WmrZXI&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=2&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: isArray(), length, indexOf(), lastIndexOf(), push(), pop(), unshift(), and shift()
// MDN Docs:
//    1. isArray(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray
//    2. length: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length
//    3. indexOf(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf
//    4. lastIndexOf(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf
//    5. push(): developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push
//    6. pop(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop
//    7. unshift(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift
//    8. shift(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift

https: var output1 = document.getElementById("example1") || "<div></div>";
var output2 = document.getElementById("example2") || "<div></div>";
var output3 = document.getElementById("example3") || "<div></div>";
var output4 = document.getElementById("example4") || "<div></div>";
var output5 = document.getElementById("example5") || "<div></div>";

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// isArray() Example
// Returns Boolean

var string1 = "Test";
var object1 = { name: "test" };
var array1 = [0, 1, 2, 3, 4, 5];

var testString;
var testObj;
var testArray;

// output1.innerHTML = "String: " + testString + "<hr>";
// output1.innerHTML += "Object: " + testObj + "<hr>";
// output1.innerHTML += "Array: " + testArray;

// END isArray()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// length Example
// Returns Number of Elements

var array2 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

var arrayLen;

// output2.innerHTML = "Length: " + arrayLen;

// var sum = 0;

// for (var i = 0; i < array2.length; i++) {
//   sum += array2[i];
// }

// output2.innerHTML += "Total: " + sum;

// END length

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// indexOf() / lastIndexOf() Example
// Returns Number of first/last index of matching parameter

var array31 = [1, 2, 3, 1, 2, 3, 1, 2, 3];

// var indexOfThreejj;
// Start position

// output3.innerHTML = "Index of 3: " + indexOfThree + "<hr>";

// var array32 = ["Corey", "Rob", "Micky", "Rob", "Stan"];

// var indexOfRob = array32.indexOf("Rob");

// output3.innerHTML += "Index of Rob: " + indexOfRob + "<hr>";

// var indexOfJoey = array32.indexOf("Joey");

// output3.innerHTML += "Index of Nonexistent: " + indexOfJoey;

// END indexOf()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// push() / pop() Example
// Returns new length of array / element that was popped
// Alters original

var array4 = [1, 2, 3];

// Push One

// output4.innerHTML += "Push: " + array4.toString() + "<hr>";

// Push Two

// output4.innerHTML += "Push: " + array4.toString() + "<hr>";

// POP

// output4.innerHTML += "Pop: " + array4.toString() + "<hr>";

// POP

// output4.innerHTML += "Pop: " + array4.toString();

// END push() / pop()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// unshift() / shift() Example
// Returns new length of array / element that was shifted
// Alters original

var array5 = [1, 2, 3];

//Unshift One

// output5.innerHTML += "Unshift: " + array5.toString() + "<hr>";

//Unshift Two

// output5.innerHTML += "Unshift: " + array5.toString() + "<hr>";

//Shift

// output5.innerHTML += "Shift: " + array5.toString() + "<hr>";

//Shift

// output5.innerHTML += "Shift: " + array5.toString();

// END shift() / unshift()
