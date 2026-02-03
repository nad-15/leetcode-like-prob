// 1679. Max Number of K-Sum Pairs
// You are given an integer array `nums` and an integer `k`.
// In one operation, you can pick two numbers from the array whose sum equals `k` and remove them.
// 
// Return the maximum number of operations you can perform.
//
// Example 1:
// Input: nums = [1,2,3,4], k = 5
// Output: 2
//
// Example 2:
// Input: nums = [3,1,3,4,3], k = 6
// Output: 1
//
// Constraints:
// - 1 <= nums.length <= 10⁵
// - 1 <= nums[i] <= 10⁹
// - 1 <= k <= 10⁹

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxOperations = function(nums, k) {
    nums.sort((a, b) => a-b);
    console.log(nums);

    //two pointers
    let left = 0;
    let right = nums.length - 1;
    let counter = 0;

    if(nums[left] >= k) return counter;
    
    while(nums[right] >= k && left < right) {
        right--;
    }

    while(left < right){
        let sum = nums[left] + nums[right];
        if(sum === k ) {
            right--;
            left++;
            counter++;
        } else if (sum > k) {
            right--;
        } else if (sum < k) {
            left++;
        }
    }
    return counter;
};


//using map
// var maxOperations = function (nums, k) {
//     const m = new Map()
//     let operations = 0
  
//     for (let n of nums) {
//       const counter = k - n
  
//       if (m.has(counter) && m.get(counter) > 0) {
//         operations++
//         m.set(counter, m.get(counter) - 1)
//       } else {
//         m.set(n, (m.get(n) ?? 0) + 1)
//       }
//     }
  
//     return operations
//   };

// Test cases to verify logic

const testCases = [
    { nums: [3,5,1,5], k: 2, expected: 0},
    { nums: [1, 2, 3, 4], k: 5, expected: 2 },
    { nums: [3, 1, 3, 4, 3], k: 6, expected: 1 },
    { nums: [1, 2, 3, 4, 5, 6], k: 7, expected: 3 },
    { nums: [1, 1, 1, 2, 2, 2], k: 3, expected: 3 },
    { nums: [2, 5, 4, 1, 3, 5, 2, 4], k: 6, expected: 3 },
];

// Output the test cases for verification
testCases.forEach(({ nums, k, expected }, index) => {
    const output = maxOperations(nums, k); // Replace with your actual function
    const result = JSON.stringify(output) === JSON.stringify(expected) ? '✅' : '❌';
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: nums = [${nums.join(", ")}], k = ${k}`);
    console.log(`Expected Output: ${expected}`);
    console.log(`Actual Output: ${output}`);
    console.log(`Result: ${result}\n`);
});
