
//FIZZBUZZ
  for(let i = 1; i<=100; i++) {
    let str = "";
    if(i%3 === 0) str ="Fizz" ;
    if(i%5 === 0) str +="Buzz";
    // console.log(str ? str : i);
    // console.log(str || i);

  }

//Happy Number from YOUTUBE
//My Solution
const num = 37;
const loopArr = new Set();
console.log(`${num} is ` + sumOfSquares(num, loopArr));

// console.log(loopArr);
//problem here.. should have use isHappy(num), my sumOfSquares doesnt really a good name for the funciton
//set is always faster than arrays


//sum of squares
function sumOfSquares(num, loopArr) {
    const splitNum = String(num).split("");

    const sum =  splitNum.reduce((acc,curr) => {
        acc = acc + Number(curr)**2;
        return acc;
    }, 0)

    if(sum === 1) {
        // console.log(sum);
        return "Happy";
    } else if(loopArr.has(sum)) {
        // console.log(sum);
        return "Not Happy";
    } else {

        //looop must be beter than recursion but I wann practice recursion
        loopArr.add(sum);
        return sumOfSquares(sum, loopArr); 
    }
}


//Happy Number YOUTUBE SOLUTION- originally Python converted to JS by gpt


// function isHappy(num) {
//     const seen = new Set();  // To store previously seen numbers

//     while (num !== 1) {
//         // Calculate the sum of squares of digits
//         num = sumOfSquares(num);

//         // If the number has been seen before, it's a cycle, so it's not happy
//         if (seen.has(num)) {
//             return false;
//         }

//         // Add the number to the set to track it
//         seen.add(num);
//     }

//     // If the loop finishes, num must be 1, meaning it's a happy number
//     return true;
// }

// // Helper function to calculate sum of squares of digits
// function sumOfSquares(num) {
//     let sum = 0;
//     while (num > 0) {
//         const digit = num % 10;
//         sum += digit * digit;
//         num = Math.floor(num / 10);
//     }
//     return sum;
// }

// console.log(isHappy(37)); // Example: 37 is a happy number, should return true




