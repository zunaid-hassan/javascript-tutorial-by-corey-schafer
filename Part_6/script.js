// YouTube Playlist: https://www.youtube.com/playlist?list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK
// Video for this Part 1 Exercise: https://www.youtube.com/watch?v=8JgU2WmrZXI&list=PL-osiE80TeTucQUM10Ezv4S7SVoFozLMK&index=2&ab_channel=CoreySchafer
// CodePen: https://codepen.io/CoreyMSchafer/pen/MYePYd?editors=0010
// Methods covered in this exercise: reduce() and reduceRight()

var output17 = document.getElementById("example17") || "<div></div>";

// reduce() / reduceRight() Example
// Does not alter original

//var array17 = [1,2,3,4,5];

/*var array17 = ['a','b','c','d','e']

output17.innerHTML += 'Original:<br>' + array17.join(', ');

// CODE addValues

function addValues(previous, current, index, array) {
  return previous + current;
}

var result17 = array17.reduceRight(addValues);*/

// CODE

//output17.innerHTML += '<hr>Reduce Result:<br>' + result17.toString();

/*var array17 = [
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

output17.innerHTML += 'Original:<br>';
for(var i = 0; i < array17.length; i++) {
  output17.innerHTML += '(' + array17[i].name + ', ' + array17[i].age + ')';
}

// CODE totalAge

function totalAge(previous, current) {
  return previous + current.age;
}

var result17 = array17.reduce(totalAge, 0);

//CODE

// Previous: 0
// Current: {name: 'Corey', age: 28}
// return 28

// Previous: 28
// Current: {name: 'John', age: 52}
// return 80

output17.innerHTML += '<hr>Reduce Result:<br>' + result17.toString();*/

// END reduce() / reduceRight
