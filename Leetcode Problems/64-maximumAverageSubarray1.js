// 643. Maximum Average Subarray I

// Given an integer array nums and an integer k, find the maximum average sum of a subarray of size k.

// Example 1:
// Input: nums = [1,12,-5,-6,50,3], k = 4
// Output: 12.75
// Explanation: The subarray with the largest sum is [12, -5, -6, 50], which has an average of 12.75.

// Example 2:
// Input: nums = [5], k = 1
// Output: 5
// Explanation: The subarray with the largest sum is [5], which has an average of 5.

// Constraints:
// - 1 <= nums.length <= 10^5
// - -10^4 <= nums[i] <= 10^4
// - 1 <= k <= nums.length

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */

//Time limit exceeds in Leetcode(125 / 127 testcases passed) but Claude AI said its correct
// var findMaxAverage = function(nums, k) {
//     //two pointers here.. left and right
//     let maxSum = -Infinity;
    

//     let i = 0;
//     while(i <= nums.length - k){
//         let sum =0;
//         let slider = 0;

//         while(slider < k) {
//             sum = sum + nums[i + slider];
//             slider++;
//         }

//         maxSum = Math.max(sum, maxSum);
//         i++;
//     } 
//     console.log("quotient",`${maxSum/k}`);
//     return maxSum/k;
// };

var findMaxAverage = function(nums, k) {
    //sliding-get k sums move n by 1 then subtract previous sum by current index -k + current index
    let i = 0;
    let sum = 0;
    while(i<k){
        sum = sum + nums[i];
        i++;
    }
    let maxSum = sum;
    while(i < nums.length){
        sum = sum - nums[i-k] + nums[i];
        maxSum = Math.max(sum, maxSum);
        i++;
    } 
    // console.log("quotient",`${maxSum/k}`);
    return maxSum/k;
};


const nums = [2, 5], k = 1;
findMaxAverage(nums, k);



const testCases = [
    { nums: [1,12,-5,-6,50,3], k: 4, expected: 12.75 },
    { nums: [5], k: 1, expected: 5 },
    { nums: [-1,-12,-5,-6,-50,-3], k: 2, expected: -5.5 },
    { nums: [-1, -2, -3, -4, -5], k: 2, expected: -1.5 },
    { nums: [10000, 20000, 30000, 40000, 50000], k: 3, expected: 40000 },
];

// Output the test cases for verification
testCases.forEach(({ nums, k, expected }, index) => {
    const output = findMaxAverage(nums, k); // Replace with your actual function
    const result = JSON.stringify(output) === JSON.stringify(expected) ? '✅' : '❌';
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: nums = [${nums.join(", ")}], k = ${k}`);
    console.log(`Expected Output: ${expected}`);
    console.log(`Actual Output: ${output}`);
    console.log(`Result: ${result}\n`);
});

