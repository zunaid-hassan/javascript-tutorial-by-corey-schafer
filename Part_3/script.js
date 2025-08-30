// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 1 Exercise: https://www.youtube.com/watch?v=8JgU2WmrZXI&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=2&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: slice() and splice()

var output11 = document.getElementById("example11") || "<div></div>";
var output12 = document.getElementById("example12") || "<div></div>";

// slice() Example
// Returns Array
// Does not alter original

var array11 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

output11.innerHTML += "Original:<br>" + array11.join(", ") + "<hr>";

// Single Number
//var sliced = array11.slice(2);

// Begin and End
//var sliced = array11.slice(2,5);

// Negative Index array11.length
var sliced = array11.slice(-3, -1);

output11.innerHTML += "Slice:<br>" + sliced;

// END slice()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// splice() Example
// Returns an Array containing deleted elements
// Alters original

var array12 = ["Corey", "Jack", "Jill", "John", "Jane"];

output12.innerHTML += "Original:<br>" + array12.join(", ") + "<hr>";

// Deleting Elements
/*var deleted = array12.splice(2,2);

output12.innerHTML += 'Spliced:<br>' + array12.join(', ') + '<hr>';
output12.innerHTML += 'Deleted:<br>' + deleted.join(', ');*/

//Adding Elements
/*var deleted = array12.splice(2,0,['Sue','Tim','Pete']);

//With Array ['Sue','Tim','Pete']

output12.innerHTML += 'Spliced:<br>' + array12.join(', ') + '<hr>';
output12.innerHTML += 'Deleted:<br>' + deleted.join(', ');*/

//Overwriting Elements
var deleted = array12.splice(0, 3, ["Sue", "Tim", "Pete"]);

//With Array ['Sue','Tim','Pete']

output12.innerHTML += "Spliced:<br>" + array12.join(", ") + "<hr>";
output12.innerHTML += "Deleted:<br>" + deleted.join(", ");

// END splice()
