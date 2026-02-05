// Problem: Two Sum

/*
Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to the target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

Example:

Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
*/

// Write your solution here:
const twoSum = (arr, target) => {
    if (!arr || arr.length < 2) return "Invalid Array!";
    const map = {};
    for (let i = 0; i < arr.length; i++) {
        // if (arr[i] < target) { //do this if all nums are positive integers
            if ((target - arr[i]) in map) {
                return [map[(target - arr[i])], i];
            }
            map [arr[i]] = i;
        // }
    }
    return "No Pair Found!";
}

// const nums = [10,20,30,40,50];
// let target = 70; 
// console.log(twoSum(nums, target));

// Test cases
const testCases = [
    { input: { nums: [2, 7, 11, 15], target: 9 }, expected: [0, 1] }, // First pair: 2 + 7 = 9
    { input: { nums: [3, 2, 4], target: 6 }, expected: [1, 2] },       // First pair: 2 + 4 = 6
    { input: { nums: [3, 3], target: 6 }, expected: [0, 1] },           // First pair: 3 + 3 = 6
    { input: { nums: [1, 2, 3, 4, 5], target: 9 }, expected: [3, 4] }, // First pair: 4 + 5 = 9
    { input: { nums: [10, 20, 30, 40, 50], target: 70 }, expected: [2, 3] }, // First pair: 30 + 40 = 70
    { input: { nums: [5, 5, 5, 5], target: 10 }, expected: [0, 1] },   // First pair: 5 + 5 = 10
    { input: { nums: [10, 25, 35, 15], target: 40 }, expected: [1, 3] }
];

testCases.forEach((test, i) => {
    const result = twoSum(test.input.nums, test.input.target);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: nums = [${test.input.nums}], target = ${test.input.target}`);
    console.log(`Expected: [${test.expected}]`);
    console.log(`Result: [${result}]`);
    console.log(`Pass: ${JSON.stringify(result) === JSON.stringify(test.expected) ? '✓' : '✗'}`);
    console.log('----------------');
});
