//2
/*
function show(a1, b2) {
  for (let current = a1; current <= b2; current++) {
    console.log(current);
  }
}

let a1 = prompt("1:");
let b2 = prompt("2:");
show(a1, b2);
*/
//1
function factorial(num) {
  let factor = 1;
  for (let index = 2; index <= num; index++) {
    factor *= index;
  }
  return factor;
}

console.log(factorial(5));
