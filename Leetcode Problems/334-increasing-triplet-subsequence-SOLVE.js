// Problem: 334. Increasing Triplet Subsequence
// Given an integer array nums, return true if there exists a triple of indices (i, j, k) such that:
//     0 <= i < j < k < nums.length
//     nums[i] < nums[j] < nums[k]
// Otherwise, return false.


/**
 * @param {number[]} nums
 * @return {boolean}
 */
var increasingTriplet = function(nums) {
    let first = Infinity;
    let second = Infinity;

    for(let i = 0; i < nums.length; i++) {

        if(nums[i] < first) {
            first = nums[i];
        }

        if(nums[i] > first && nums[i] < second ) {
            second = nums[i];
        }

        if(nums[i] > second)  {
            return true;
        }
    }

    return false;
};

// Test Cases for increasingTriplet function
const testCases = [
    { input: [1, 2, 3, 4, 5], expected: true },
    { input: [5, 4, 3, 2, 1], expected: false },
    { input: [2, 1, 5, 0, 4, 6], expected: true },
    { input: [20, 100, 10, 12, 5, 13], expected: true },
    { input: [1, 1, 1, 1, 1], expected: false },
    { input: [1, 2, 2, 4, 3, 5], expected: true }
];

// Function to check if the test passed or failed
function checkTestCase(input, expected, result) {
    return JSON.stringify(result) === JSON.stringify(expected) ? "✅ Passed" : "❌ Failed";
}

// Test case runner
testCases.forEach(({ input, expected }, index) => {
    const result = increasingTriplet(input); // Assuming increasingTriplet is implemented
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: [${input}]`);
    console.log(`Expected: [${expected}]`);
    console.log(`Result: [${result}]`);
    console.log(checkTestCase(input, expected, result));
    console.log('---');
});
