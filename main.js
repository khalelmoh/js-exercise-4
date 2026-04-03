function add(a, b) {
    return a + b;
}

let result = add(5, 10);
console.log(result); 

let result2 = add(20, 30);
console.log(result2);

let result3 = add(-5, 15);
console.log(result3);


// function expression

const add1 = function(a, b) {
  return a + b;
};

console.log(add1(5, 10)); 
console.log(add1(20, 30)); 
console.log(add1(-5, 15)); 