// Problem: Binary Search in a Sorted Array

/*
You are given a sorted integer array `nums` and an integer `target`. Your task is to implement a function 
that returns the index of the `target` value in the array. If the target does not exist, return `-1`.
*/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function binarySearch(nums, target) {
    // Write your solution here:
    let left = 0;
    let right = nums.length-1;
    let result = -1;

    while(left <= right) {
        let mid = Math.floor((left + right)/2);

        if(nums[mid] === target) {
            result = mid;
            right = mid - 1;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else if(nums[mid] > target) {
            right = mid - 1;
        }
    }
    return result;
}
  

// Test cases to validate the binarySearch function using forEach
const testCases = [
    { input: { nums: [-1, 0, 3, 5, 9, 12], target: 9 }, expected: 4 },
    { input: { nums: [-1, 0, 3, 5, 9, 12], target: 2 }, expected: -1 },
    { input: { nums: [1, 2, 3, 4, 5, 6, 7, 8], target: 6 }, expected: 5 },
    { input: { nums: [1, 2, 3, 4, 5, 6, 7, 8], target: 10 }, expected: -1 },
    { input: { nums: [1, 2, 3, 4, 5, 6, 7, 8], target: 1 }, expected: 0 },
    { input: { nums: [1, 2, 3, 4, 5, 6, 7, 8], target: 8 }, expected: 7 },
    { input: { nums: [10, 20, 30, 40, 50, 60, 70, 80], target: 60 }, expected: 5 },
    { input: { nums: [10, 20, 30, 40, 50, 60, 70, 80], target: 100 }, expected: -1 },
    { input: { nums: [1, 1, 1, 1, 1, 1, 1], target: 1 }, expected: 0 },
    { input: { nums: [2, 4, 6, 8, 10, 12], target: 5 }, expected: -1 }
];

// Iterate over each test case using forEach
testCases.forEach((test, i) => {
    const result = binarySearch(test.input.nums, test.input.target);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: nums = [${test.input.nums}], target = ${test.input.target}`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Result: ${result}`);
    console.log(`Pass: ${result === test.expected ? '✓' : '✗'}`);
    console.log('----------------');
});