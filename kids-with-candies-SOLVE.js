// Problem 1431: Kids With the Greatest Number of Candies

// Problem Description:
// There are n kids with candies. You are given an integer array candies, where each candies[i] represents the number of candies the ith kid has,
// and an integer extraCandies, denoting the number of extra candies that you have.
//
// Return a boolean array result of length n, where result[i] is true if, after giving the ith kid all the extraCandies, they will have the greatest number of candies among all the kids, or false otherwise.
//
// Note that multiple kids can have the greatest number of candies.


/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
var kidsWithCandies = function(candies, extraCandies) {
    const maxCandies = Math.max(...candies);
    return candies.map(curr => (curr + extraCandies) >= maxCandies)
};

// Test Cases:

const testCases = [
    {
        candies: [2, 3, 5, 1, 3],
        extraCandies: 3,
        expected: [true, true, true, false, true]
    },
    {
        candies: [4, 2, 1, 1, 2],
        extraCandies: 1,
        expected: [true, false, false, false, false]
    },
    {
        candies: [12, 1, 12],
        extraCandies: 10,
        expected: [true, false, true]
    },
    {
        candies: [5, 5, 5, 5],
        extraCandies: 3,
        expected: [true, true, true, true]
    },
    {
        candies: [1, 2, 3, 4],
        extraCandies: 0,
        expected: [false, false, false, true]
    }
];

// Output the test cases for verification
testCases.forEach(({ candies, extraCandies, expected }, index) => {
    const output = kidsWithCandies(candies, extraCandies);
    const result = JSON.stringify(output) === JSON.stringify(expected) ? '✅' : '❌';
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: candies = [${candies}], extraCandies = ${extraCandies}`);
    console.log(`Expected Output: [${expected}]`);
    console.log(`Actual Output: [${output}]`);
    console.log(`Result: ${result}\n`);
});
