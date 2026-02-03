// Problem: Search in Rotated Sorted Array

/*
You are given an integer array 'nums' that is sorted in ascending order, then rotated at some pivot index 'k' 
(i.e., the array [1, 2, 3, 4, 5, 6, 7] might be rotated to [4, 5, 6, 7, 1, 2, 3]).

Write a function to search for a target value in the rotated array. If the target is found, return its index. Otherwise, return -1.

Function Signature:
function search(nums: number[], target: number): number
*/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
 
}

// Test cases

const testCases = [
    { input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 }, expected: 4 },
    { input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 3 }, expected: -1 },
    { input: { nums: [1], target: 0 }, expected: -1 },
    { input: { nums: [10, 15, 20, 25, 30, 5], target: 25 }, expected: 3 },
    { input: { nums: [1, 3, 5, 7], target: 7 }, expected: 3 },
    { input: { nums: [5, 1, 3], target: 5 }, expected: 0 },
    { input: { nums: [6, 7, 9, 15, 2, 3, 4], target: 9 }, expected: 2 }
];

testCases.forEach((test, i) => {
    const result = search(test.input.nums, test.input.target);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: nums = [${test.input.nums}], target = ${test.input.target}`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Result: ${result}`);
    console.log(`Pass: ${result === test.expected ? '✓' : '✗'}`);
    console.log('----------------');
});
























// function search(nums, target) {

// let left = 0;
// let right = nums.length - 1;

// while (left <= right) {
//     let mid = Math.floor((left + right) / 2);

//     // If we found the target, return the index
//     if (nums[mid] === target) {
//         return mid;
//     }

//     // Determine which part is sorted
//     if (nums[left] <= nums[mid]) {
//         // Left part is sorted
//         if (nums[left] <= target && target < nums[mid]) {
//             right = mid - 1; // Target is in the left part
//         } else {
//             left = mid + 1; // Target is in the right part
//         }
//     } else {
//         // Right part is sorted
//         if (nums[mid] < target && target <= nums[right]) {
//             left = mid + 1; // Target is in the right part
//         } else {
//             right = mid - 1; // Target is in the left part
//         }
//     }
// }

// // If no solution, return -1
// return -1;
// }