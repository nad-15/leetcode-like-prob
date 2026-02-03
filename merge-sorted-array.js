/*
LeetCode 88. Merge Sorted Array

You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, 
and two integers m and n, representing the number of elements in nums1 and nums2 respectively.

Merge nums1 and nums2 into a single array sorted in non-decreasing order.

The final sorted array should not be returned by the function, but instead be stored inside the array nums1. 
To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, 
and the last n elements are set to 0 and should be ignored. nums2 has a length of n.

Example 1:
Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
Output: [1,2,2,3,5,6]

Example 2:
Input: nums1 = [1], m = 1, nums2 = [], n = 0
Output: [1]

Example 3:
Input: nums1 = [0], m = 0, nums2 = [1], n = 1
Output: [1]

Constraints:
nums1.length == m + n
nums2.length == n
0 <= m, n <= 200
1 <= m + n <= 200
-10^9 <= nums1[i], nums2[j] <= 10^9
*/

/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
const merge = function(nums1, m, nums2, n) {
    // Your implementation here
};

// Test cases
const testCases = [
    {
        nums1: [1,2,3,0,0,0], m: 3, 
        nums2: [2,5,6], n: 3,
        expected: [1,2,2,3,5,6]
    },
    {
        nums1: [1], m: 1,
        nums2: [], n: 0,
        expected: [1]
    },
    {
        nums1: [0], m: 0,
        nums2: [1], n: 1,
        expected: [1]
    },
    {
        nums1: [2,0], m: 1,
        nums2: [1], n: 1,
        expected: [1,2]
    },
    {
        nums1: [-1,0,0,3,3,3,0,0,0], m: 6,
        nums2: [1,2,2], n: 3,
        expected: [-1,0,0,1,2,2,3,3,3]
    }
];

testCases.forEach((test, i) => {
    // Create a copy of nums1 since we're modifying it in-place
    const nums1Copy = [...test.nums1];
    merge(nums1Copy, test.m, test.nums2, test.n);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: nums1 = [${test.nums1}], m = ${test.m}`);
    console.log(`       nums2 = [${test.nums2}], n = ${test.n}`);
    console.log(`Expected: [${test.expected}]`);
    console.log(`Result:   [${nums1Copy}]`);
    console.log(`Pass: ${JSON.stringify(nums1Copy) === JSON.stringify(test.expected) ? '✓' : '✗'}`);
    console.log('----------------');
});