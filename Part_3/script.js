// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 3 Exercise: https://www.youtube.com/watch?v=cdPS-lmlwco&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=4&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: slice() and splice()
// MDN Docs:
//    1. slice(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
//    2. splice(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice

var output11 = document.getElementById("example11") || "<div></div>";
var output12 = document.getElementById("example12") || "<div></div>";

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// slice() Example
// Returns Array
// Does not alter original

// var array11 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// output11.innerHTML += "Original:<br>" + array11.join(", ") + "<hr>";

// Single Number
//var sliced;

// Begin and End
//var sliced;

// Negative Index array11.length
// var sliced;

// output11.innerHTML += "Slice:<br>" + sliced;

// END slice()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// splice() Example
// Returns an Array containing deleted elements
// Alters original

// var array12 = ["Corey", "Jack", "Jill", "John", "Jane"];

// output12.innerHTML += "Original:<br>" + array12.join(", ") + "<hr>";

// Deleting Elements
// var deleted;

// output12.innerHTML += 'Spliced:<br>' + array12.join(', ') + '<hr>';
// output12.innerHTML += 'Deleted:<br>' + deleted.join(', ');

//Adding Elements
// var deleted;

//With Array ['Sue','Tim','Pete']

// output12.innerHTML += 'Spliced:<br>' + array12.join(', ') + '<hr>';
// output12.innerHTML += 'Deleted:<br>' + deleted.join(', ');

//Overwriting Elements
// var deleted;

//With Array ['Sue','Tim','Pete']

// output12.innerHTML += "Spliced:<br>" + array12.join(", ") + "<hr>";
// output12.innerHTML += "Deleted:<br>" + deleted.join(", ");

// END splice()
