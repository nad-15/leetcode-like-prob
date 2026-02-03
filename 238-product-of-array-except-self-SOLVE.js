// Problem: 238. Product of Array Except Self
// Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].

// You must solve it **without using division** and in O(n) time complexity.

// Example 1:
// Input: nums = [1,2,3,4]
// Output: [24,12,8,6]

// Example 2:
// Input: nums = [-1,1,0,-3,3]
//prefix [-1, -1, 0, 3, 9]
//suffix []
// Output: [0,0,9,0,0]

// Constraints:
// - 2 <= nums.length <= 10^5
// - -30 <= nums[i] <= 30
// - The answer is guaranteed to be fit in a 32-bit integer.



/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
    let result = [];
    //create prefix
    for(let i = 0; i < nums.length; i++) {
        result.push((nums[i - 1] ?? 1)  * (result[i - 1] ?? 1));
    }

    console.log(result);
    //create suffix [1, 2, 3, 4] => [ 1, 1, 2, 6 ]
    let suffix = 1; 
    for(let i = nums.length -1; i >=0; i--) {
        result[i] = suffix * result[i];
        suffix *= nums[i];
    }
    console.log(result);
    return result;
};



// /**
//  * @param {number[]} nums
//  * @return {number[]}
//  */
// var productExceptSelf = function(nums) {

//     let result = new Array(nums.length).fill(1);
//     //create prefix
//     let prefix = 1; 
//     for(let i= 0; i< nums.length; i++) {
//         result[i] = result[i] * prefix;
//         prefix *= nums[i];
//     }

//     console.log(result);
//     //create suffix 
//     let suffix = 1; 
//     for(let i = nums.length -1; i >=0; i--) {
//         result[i] = suffix * result[i];
//         suffix *= nums[i];
//     }
//     console.log(result);
//     return result;
// };

// const nums = [1, 2, 3, 4];
// productExceptSelf(nums);
// Test Cases for productExceptSelf function
const testCases = [
    { input: [1, 2, 3, 4], expected: [24, 12, 8, 6] },
    { input: [-1, 1, 0, -3, 3], expected: [0, 0, 9, 0, 0] },
    { input: [2, 2, 2, 2], expected: [8, 8, 8, 8] },
    { input: [0, 0, 0, 0], expected: [0, 0, 0, 0] },
    { input: [1, 2, 0, 4], expected: [0, 0, 8, 0] },
    { input: [-1, -1, -1, -1], expected: [-1, -1, -1, -1] },
    { input: [1, 2, 3], expected: [6, 3, 2] },
    { input: [10, 5, 3, 2], expected: [30, 60, 100, 150] }
];

// Function to check if the test passed or failed
function checkTestCase(input, expected, result) {
    return JSON.stringify(result) === JSON.stringify(expected) ? "✅ Passed" : "❌ Failed";
}





// Test case runner
testCases.forEach(({ input, expected }, index) => {
    const result = productExceptSelf(input); // Assuming productExceptSelf is implemented
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: [${input}]`);
    console.log(`Expected: [${expected}]`);
    console.log(`Result: [${result}]`);
    console.log(checkTestCase(input, expected, result));
    console.log('---');
});