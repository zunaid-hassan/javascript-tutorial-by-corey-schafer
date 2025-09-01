// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 5 Exercise: https://www.youtube.com/watch?v=w4KF_lapbRI&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=6&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: filter(), every(), and some()
// MDN Docs:
//    1. filter(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
//    2. every(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
//    3. some(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some

var output14 = document.getElementById("example14") || "<div></div>";
var output15 = document.getElementById("example15") || "<div></div>";
var output16 = document.getElementById("example16") || "<div></div>";

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// filter() Example
// Returns Array
// Does not alter original

// var array14 = [86, 28, 19, 4, 21, 25, 13, 52];

// output14.innerHTML += "Original:<br>" + array14.join(", ") + "<hr>";

// CODE numOver

// var filteredArray;

// CODE

// output14.innerHTML += "Filtered:<br>" + filteredArray.join(", ") + "<hr>";

// var array14 = [
//   {
//     name: "Corey",
//     age: 28,
//   },
//   {
//     name: "John",
//     age: 52,
//   },
//   {
//     name: "Steve",
//     age: 36,
//   },
// ];

// output14.innerHTML += "Original:<br>";
// for (var i = 0; i < array14.length; i++) {
//   output14.innerHTML += "(" + array14[i].name + ", " + array14[i].age + ")";
// }

// CODE filterAge

// var filteredArray;

// CODE

// output14.innerHTML += "<hr>Filtered:<br>";
// for (var i = 0; i < filteredArray.length; i++) {
//   output14.innerHTML +=
//     "(" + filteredArray[i].name + ", " + filteredArray[i].age + ")";
// }

// END filter()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// every() Example
// Returns Boolean
// Does not alter original

// var array15 = [86, 28, 19, 14, 21, 25, 13, 52];

// output15.innerHTML += "Original:<br>" + array15.join(", ") + "<hr>";

// CODE isEvery

// var passed;

// CODE

// output15.innerHTML += "Every Result:<br>" + passed;

// var array15 = [
//   {
//     name: "Corey",
//     age: 28,
//   },
//   {
//     name: "John",
//     age: 52,
//   },
//   {
//     name: "Steve",
//     age: 36,
//   },
// ];

// output15.innerHTML += "Original:<br>";
// for (var i = 0; i < array15.length; i++) {
//   output15.innerHTML += "(" + array15[i].name + ", " + array15[i].age + ")";
// }

// CODE allUnder

// var passed;

// CODE

// output15.innerHTML += "<hr>Every Result:<br>" + passed;

// END every()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// some() Example
// Does not alter original

// var array16 = [86, 28, 20, 4, 22, 24, 14, 52];

// output16.innerHTML += "Original:<br>" + array16.join(", ") + "<hr>";

// CODE someOdd

// var passed;

// Code

// output16.innerHTML += "Some Result:<br>" + passed;

// var array16 = [
//   {
//     name: "Corey",
//     age: 28,
//   },
//   {
//     name: "John",
//     age: 52,
//   },
//   {
//     name: "Steve",
//     age: 36,
//   },
// ];

// output16.innerHTML += "Original:<br>";
// for (var i = 0; i < array16.length; i++) {
//   output16.innerHTML += "(" + array16[i].name + ", " + array16[i].age + ")";
// }

// CODE someAge

// var passed;

// CODE

// output16.innerHTML += "<hr>Some Result:<br>" + passed;

// END some()
