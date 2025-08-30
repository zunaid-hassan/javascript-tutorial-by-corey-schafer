// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 1 Exercise: https://www.youtube.com/watch?v=8JgU2WmrZXI&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=2&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: filter(), every(), and some()

var output14 = document.getElementById("example14") || "<div></div>";
var output15 = document.getElementById("example15") || "<div></div>";
var output16 = document.getElementById("example16") || "<div></div>";

// filter() Example
// Returns Array
// Does not alter original

/*var array14 = [86,28,19,4,21,25,13,52];

output14.innerHTML += 'Original:<br>' + array14.join(', ') + '<hr>';

// CODE numOver

function numOver(element, index, theArray) {
  return element < 20;
}

var filteredArray = array14.filter(numOver);

// CODE

output14.innerHTML += 'Filtered:<br>' + filteredArray.join(', ') + '<hr>';*/

/*var array14 = [
  {
    name: 'Corey',
    age: 28
  },
  {
    name: 'John',
    age: 52
  },
  {
    name: 'Steve',
    age: 36
  }
];

output14.innerHTML += 'Original:<br>';
for(var i = 0; i < array14.length; i++) {
  output14.innerHTML += '(' + array14[i].name + ', ' + array14[i].age + ')';
}

// CODE filterAge

function filterAge(element) {
  return element.age > 30;
}

var filteredArray = array14.filter(filterAge);

// CODE

output14.innerHTML += '<hr>Filtered:<br>';
for(var i = 0; i < filteredArray.length; i++) {
  output14.innerHTML += '(' + filteredArray[i].name + ', ' + filteredArray[i].age + ')';
}*/

// END filter()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// every() Example
// Returns Boolean
// Does not alter original

/*var array15 = [86,28,19,14,21,25,13,52];

output15.innerHTML += 'Original:<br>' + array15.join(', ') + '<hr>';

// CODE isEvery

function isEvery(element) {
  return element > 10;
}

var passed = array15.every(isEvery);

// CODE

output15.innerHTML += 'Every Result:<br>' + passed;*/

/*var array15 = [
  {
    name: 'Corey',
    age: 28
  },
  {
    name: 'John',
    age: 52
  },
  {
    name: 'Steve',
    age: 36
  }
];

output15.innerHTML += 'Original:<br>';
for(var i = 0; i < array15.length; i++) {
  output15.innerHTML += '(' + array15[i].name + ', ' + array15[i].age + ')';
}

// CODE allUnder

function allUnder(element) {
  return element.age < 60;
}

var passed = array15.every(allUnder);

// CODE

output15.innerHTML += '<hr>Every Result:<br>' + passed;*/

// END every()

// ☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰☰

// some() Example
// Does not alter original

/*var array16 = [86,28,21,4,22,24,14,52];

output16.innerHTML += 'Original:<br>' + array16.join(', ') + '<hr>';

// CODE someOdd

function someOdd(element) {
  return (element % 2 == 1);
}

var passed = array16.some(someOdd);

//Code

output16.innerHTML += 'Some Result:<br>' + passed;*/

/*var array16 = [
  {
    name: 'Corey',
    age: 28
  },
  {
    name: 'John',
    age: 52
  },
  {
    name: 'Steve',
    age: 36
  }
];

output16.innerHTML += 'Original:<br>';
for(var i = 0; i < array16.length; i++) {
  output16.innerHTML += '(' + array16[i].name + ', ' + array16[i].age + ')';
}

// CODE someAge

function someAge(element) {
  return element.age > 60;
}

var passed = array16.some(someAge);

// CODE

output16.innerHTML += '<hr>Some Result:<br>' + passed;*/

// END some()
