// Problem: Sqrt(x)

/*
Given a non-negative integer `x`, compute and return the square root of `x`, 
where `x` is a non-negative integer. The returned result should be truncated 
to an integer (i.e., it should not be rounded).

You must not use any built-in library functions like `Math.sqrt` or `x**0.5`.

Example:

Input: x = 8
Output: 2
Explanation: The square root of 8 is approximately 2.82842, and the integer part is 2.

Constraints:
- 0 <= x <= 2^31 - 1
*/

// Write your solution here:
function mySqrt(num) {
    if(num < 0) return "Enter Non-negative integer"
    let low = 0;
    let high = num;
    while(low<=high) {
        mid = low + Math.floor((high - low) / 2);
        if(mid * mid === num){
            return mid;
        } else if(mid * mid > num) {
            high = mid-1;
        } else if(mid*mid < num) {
            low = mid + 1;
        }
    }
    return high;
}

// console.log("Sqrt: ", mySqrt(8));
// Test cases

const testCases = [
    { input: 8, expected: 2 },
    { input: 16, expected: 4 },
    { input: 1, expected: 1 },
    { input: 0, expected: 0 },
    { input: 9, expected: 3 },
    { input: 15, expected: 3 },
    { input: 2147395599, expected: 46339 }
];

// Function to run the test cases
testCases.forEach((test, i) => {
    const result = mySqrt(test.input);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: x = ${test.input}`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Result: ${result}`);
    console.log(`Pass: ${result === test.expected ? '✓' : '✗'}`);
    console.log('----------------');
});
