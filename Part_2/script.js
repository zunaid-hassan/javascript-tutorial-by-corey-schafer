// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 2 Exercise: https://www.youtube.com/watch?v=nAWVYFEzoY8&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=3&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: toString(), forEach(), reverse(), concat(), and join()
// MDN Docs:
//    1. toString(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toString
//    2. forEach(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
//    3. reverse(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse
//    4. concat(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat
//    5. join(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join

var output6 = document.getElementById("example6") || "<div></div>";
var output7 = document.getElementById("example7") || "<div></div>";
var output8 = document.getElementById("example8") || "<div></div>";
var output9 = document.getElementById("example9") || "<div></div>";
var output10 = document.getElementById("example10") || "<div></div>";

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// toString() Example

// var array6 = ["This", 1, "Time"];

// var string6;

// output6.innerHTML += "String:<br>" + string6;

// END toString()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// forEach() Example

// var array7 = [1,2,3,4,5,6,7,8,9];

// output7.innerHTML += 'Original:<br>' + array7.join(', ') + '<hr>';

// CODE timesTen

// CODE

// output7.innerHTML += 'After:<br>' + array7.join(', ') + '<hr>';*/

// var array7 = [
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

// function listPeople(element, index, array) {
//   output7.innerHTML += "Person " + (index + 1);
//   output7.innerHTML += "<br>Name: " + element.name;
//   output7.innerHTML += "<br>Age: " + element.age + "<br><hr>";
// }

// array7.forEach(listPeople);

// END forEach()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// reverse() Example
// Returns Array
// Alters original

//var array8 = [0,1,2,3,4,5,6,7,8,9];
// var array8 = ["Reverse", "This", "Array"];

// output8.innerHTML += "Original: " + array8.toString() + "<hr>";

// output8.innerHTML += "Reversed: " + array8.toString();

// END reverse()

// concat() Example
// Returns new array made up of original + values provided
// Does not alter original

// var array91 = ["a", "b", "c"];
// var array92 = ["d", "e", "f"];

//output9.innerHTML += 'Array 1: ' + array91.toString() + '<hr>';
//output9.innerHTML += 'Array 2: ' + array92.toString() + '<hr>';

// var arrayConcat;
// Result = ['a','b','c','d','e','f']

//output9.innerHTML += 'Concat Array: ' + arrayConcat.toString() + '<hr>';

// var arrayConcat2 = array91.concat(1, 2, 3, ["d", "e", "f"]);
// Result = ['a','b','c',1,2,3,'d','e','f']

// output9.innerHTML += "Concat Mixed: " + arrayConcat2.toString();

// END concat()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// join() Example
// Returns String of joined elements with seperator
// Does not alter original

//var array10 = [192,168,1,1];
//var array10 = ['Would', 'Ya', 'Look', 'At', 'That'];
// var array10 = ["A", " ", "S", "t", "r", "i", "n", "g"];

// var string10;

// output10.innerHTML += "Joined:<br>" + string10;

// END join()
