/**
 * Leetcode 169. Majority Element
 * 
 * 📝 Problem:
 * Given an array nums of size n, return the majority element.
 * The majority element is the element that appears more than ⌊n / 2⌋ times.
 * You may assume that the majority element always exists in the array.
 * 
 * 🔗 https://leetcode.com/problems/majority-element/
 * 
 * Examples:
 * ----------
 * Input: nums = [3,2,3]
 * Output: 3
 * 
 * Input: nums = [2,2,1,1,1,2,2]
 * Output: 2
 * 
 * Approach:
 * ----------
 * Boyer-Moore Voting Algorithm - O(n) time, O(1) space
 */

function majorityElement(nums) {
 
}

// 🧪 Test cases
const testCases = [
    { input: [3, 2, 3], expected: 3 },
    { input: [2, 2, 1, 1, 1, 2, 2], expected: 2 },
    { input: [1], expected: 1 },
    { input: [6, 5, 5], expected: 5 },
    { input: [7, 7, 7, 2, 2, 3, 7], expected: 7 },
];

testCases.forEach(({ input, expected }, index) => {
    const result = majorityElement(input);
    const pass = result === expected ? "✅ PASS" : `❌ FAIL (Expected ${expected}, got ${result})`;
    console.log(`Test case ${index + 1}: ${pass}`);
});
