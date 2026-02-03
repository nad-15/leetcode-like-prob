// Problem: Perfect Power

// A "perfect power" is a number that can be expressed as a^b, 
// where a and b are positive integers, and b >= 2.
// For example, 16 is a perfect power because it can be written as 2^4.

// Your task is to determine whether a given number is a perfect power.

// Function Signature:
// function isPerfectPower(n: number): boolean;
console.log("PERFECT POWER", 
    isPerfectPower(100) || false
);

function isPerfectPower(num) {
    let base = num;
    for (let pow = 2; base >= 2; pow++) {
        base = Math.pow(num, 1 / pow); 
        if (base % 1 === 0) {  
            return `${base}, "^${pow}"`; 
        }
    }
    return false;
}


// function isPerfectPower(num) {
//     const sqrt = Math.sqrt(num);
//     let base, pow;
//     let result;

//     for(base = 1; base<=sqrt; base++){
//         for(pow = 2; result<=num; pow++) {
//             const powResult = Math.pow(base, pow)
//             if(powResult % 1 === 0) return `${j}, "^${i}"`;
//             else return false;
//         }
//     }

// }



// Example:

// Input: 16
// Output: true
// Explanation: 16 is a perfect power because it can be written as 2^4.

// Input: 18
// Output: false
// Explanation: 18 cannot be written as a^b for any integers a and b where b >= 2.

// Constraints:
// The number n will be a positive integer.
