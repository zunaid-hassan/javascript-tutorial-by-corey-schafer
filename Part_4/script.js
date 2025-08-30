// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 4 Exercise: https://www.youtube.com/watch?v=JskeRdu_X8Q&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=5&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: sort()

var output13 = document.getElementById("example13") || "<div></div>";

// sort() Example
// Alters Original
// By Default, Sorts by Unicode

var array13 = [4, 3, 2, 1, 10, 20, 30, 40];

//var array13 = ['Jack', 'Jill', 'Corey', 'Pete', 'anne'];

output13.innerHTML += "Original:<br>" + array13.join(", ") + "<hr>";

// CODE sortNum and sortAlpha

function sortNum(a, b) {
  return b - a;
}

function sortAlpha(a, b) {
  var aLower = a.toLowerCase();
  var bLower = b.toLowerCase();
  if (aLower < bLower) return -1;
  if (aLower > bLower) return 1;
  return 0;
}

// a = 30, b = 30
// 30 - 30 = 0

// If return > 0, b then a
// If return == 0, unchanged
// If return < 0, a then b

// CODE

/*array13.sort(sortAlpha);

output13.innerHTML += 'Sorted:<br>' + array13.join(', ');*/

var array13 = [
  {
    first: "Joe",
    last: "Smith",
  },
  {
    first: "Anne",
    last: "Smith",
  },
  {
    first: "Tom",
    last: "Doe",
  },
  {
    first: "Anne",
    last: "Doe",
  },
];

// CODE sortNames

function sortNames(a, b) {
  var aLower = a.first.toLowerCase();
  var bLower = b.first.toLowerCase();
  var aLast = a.last.toLowerCase();
  var bLast = b.last.toLowerCase();
  if (aLower == bLower) {
    if (aLast < bLast) return -1;
    if (aLast > bLast) return 1;
    return 0;
  }
  if (aLower < bLower) return -1;
  if (aLower > bLower) return 1;
  return 0;
}

// CODE

// ORIGINAL
// Joe Smith, Anne Smith, Tom Doe, Anne Doe

// DESIRED
// Anne Doe, Anne Smith, Joe Smith, Tom Doe

array13.sort(sortNames);

for (var i = 0; i < array13.length; i++) {
  output13.innerHTML +=
    i + 1 + ": " + array13[i].first + " " + array13[i].last + "<hr>";
}

// END sort()
