// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 1 Exercise: https://www.youtube.com/watch?v=8JgU2WmrZXI&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=2&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: map() and chaining together methods

var output19 = document.getElementById("example19") || "<div></div>";
var output20 = document.getElementById("example20") || "<div></div>";

// map() Example
// Does not alter original

/*var array18 = [10,20,30,40,50];

output18.innerHTML += 'Original:<br>' + array18.join(', ');

// CODE addTax

function addTax(element) {
  return '$' + (element * 1.06).toFixed(2);
}

var mapped = array18.map(addTax);

// CODE

output18.innerHTML += '<hr>Mapped:<br>' + mapped.join(', ');*/

/*var array18 = ['anne','bob','corey','dan','eric', 'tommy'];

output18.innerHTML += 'Original:<br>' + array18.join(', ');

// CODE toUpper

function toUpper(element) {
  return element.toUpperCase();
}

var mapped = array18.map(toUpper);

// CODE

output18.innerHTML += '<hr>Mapped:<br>' + mapped.join(', ');*/

// END map()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// Chained Together Example

var array19 = [10, 20, 30, 40, 50];

//output19.innerHTML += 'Original:<br>' + array19.join(', ');

function addTax(current, index, array) {
  var total = current * 1.06;
  total = Math.round(total * 100) / 100;
  return Number(total.toFixed(2));
}

// CODE sumTotal
function sumTotal(previous, current) {
  return previous + current;
}

var result19 = "Please Reverse Me".split("").reverse().join("");

//CODE

output19.innerHTML += "<hr>Result:<br>" + result19;

// END Chained Together
