// // TODO: Create a function called sum. The function will take in a parameter and
// calculate all the numbers from 0-> the parameter. You must check if the parameter is
// an integer first before any calculation is made. If the parameter is not a number,
// return a message stating, “The value passed is not a number”. You are NOT allowed to
// use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure
// to test your code effectively.
function sum(n) {
    if (typeof n !== 'number' || n < 0) {
        return "put a non negative number";
    }
    let total = 0;
    for (let i = 0; i <= n; i++) {
        total += i;
    }
    return total;
}
console.log(sum(5));
// // TODO: Create a function called ‘factorial’ that takes in a number as a parameter.
// The function will print the factorial of the entered number, e.g. factorial(4)->
// 4*3*2*1 //output 24
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = n; i >= 1; i--) {
    result *= i;
  }
  
  return result;
}
console.log(factorial(4));

// // TODO: Create a function called funkyMath . If this function is called with 2
// arguments the function will subtract the first from the second. If the function is called
// with 3 arguments it will add all 3 numbers together. If the function is called with 4
// arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide
// them accordingly, eg funkyMath(8,2,3,5)-> 8+2 divided by 3+5-> 10/8 //output 1,25

function funkyMath(...nums) {
  if (nums.length === 2) {
    return nums[1] - nums[0];
  } else if (nums.length === 3) {
    return nums[0] + nums[1] + nums[2];
  } else if (nums.length === 4) {
    return (nums[0] + nums[1]) / (nums[2] + nums[3]);
  }
}

console.log(funkyMath(3, 7));          
console.log(funkyMath(1, 2, 3));       
console.log(funkyMath(8, 2, 3, 5));
// // TODO: Create a loop that will remove all the odd numbers from the array and add
// them to a new array. Use the current array [1, 2 , 33, 45, 6,44].
// Bonus: Make sure to arrange them from smallest to biggest.()
const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers.splice(i, 1)[0]);
  }
}
oddNumbers.sort((a, b) => a - b);
console.log(oddNumbers);
console.log(numbers);



// // TODO: Create an object called ‘me’ with properties of first name, last name, age,
// favourite colour, dream car
const me = {
  firstName: "Avela",
  lastName: "Gxotiwe",
  age: 25,
  favouriteColour: "blue",
  dreamCar: "Ferrari 488"
};

console.log(me);

// // TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "Pizza";
console.log(me);

// // TODO: . Now delete the age property from the object.
delete me.age;
console.log(me);