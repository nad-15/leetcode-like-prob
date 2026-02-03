/**
 * LeetCode 1493: Longest Subarray of 1's After Deleting One Element
 *
 * Given a binary array nums, you should delete one element from it.
 * Return the size of the longest non-empty subarray containing only 1's 
 * in the resulting array. Return 0 if there is no such subarray.
 *
 * Test Cases:
 */

const testCases = [
    { input: [1, 1, 0, 1], expected: 3 },
    { input: [0, 1, 1, 1, 0, 1, 1, 0, 1], expected: 5 },
    { input: [1, 1, 1], expected: 2 },
    { input: [1, 1, 0, 0, 1, 1, 1, 0, 1], expected: 4 },
    { input: [0, 0, 0], expected: 0 },
    { input: [1, 0, 1, 0, 1], expected: 2 },
    { input: [1, 1, 0, 1, 1, 1], expected: 5 },
    { input: [1, 0, 1, 1, 0, 1], expected: 3 },
];

// Function to run the test cases
testCases.forEach((test, i) => {
    const result = longestSubarray(test.input);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: nums = [${test.input}]`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Result: ${result}`);
    console.log(`Pass: ${result === test.expected ? '✅ Passed' : '❌ Failed'}`);
    console.log('----------------\n');
});

// TODO: Implement the function
function longestSubarray(nums) {
    // Your solution goes here
}
