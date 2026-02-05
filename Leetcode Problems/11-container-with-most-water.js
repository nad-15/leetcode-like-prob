// 11. Container With Most Water
// You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints 
// of the ith line are (i, 0) and (i, height[i]).
// 
// Find two lines that together with the x-axis form a container, such that the container contains the most water.
// 
// Return the maximum amount of water a container can store.
//
// Note: You may not slant the container.
//
// Example 1:
// Input: height = [1,8,6,2,5,4,8,3,7]
// Output: 49
//
// Example 2:
// Input: height = [1,1]
// Output: 1
//
// Constraints:
// - n == height.length
// - 2 <= n <= 10⁵
// - 0 <= height[i] <= 10⁴

/**
 * @param {number[]} height
 * @return {number}
 */

let height = [1,8,6,2,5,4,8,3,7];
var maxArea = function(height) {
    let left = 0;
    let right = height.length - 1;

    let maxArea = 0;

    while(left < right) {
        maxArea = Math.max(maxArea, (right-left)*Math.min(height[left], height[right]));
        console.log("LEFT: " , left);
        console.log("RIGHT: " , right);

        (height[left] <= height[right]) ? left++ : right--;
    }

    return maxArea;
    
};

maxArea(height);


// JavaScript Test Cases to verify logic

const testCases = [
    { height: [1,8,6,2,5,4,8,3,7], expected: 49 },
    { height: [1,1], expected: 1 },
    { height: [4,3,2,1,4], expected: 16 },
    { height: [1,2,1], expected: 2 },
    { height: [1,2,4,3], expected: 4 },
];

// Output the test cases for verification
testCases.forEach(({ height, expected }, index) => {
    const output = maxArea(height); // Replace with your actual function
    const result = JSON.stringify(output) === JSON.stringify(expected) ? '✅' : '❌';
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: height = [${height.join(", ")}]`);
    console.log(`Expected Output: ${expected}`);
    console.log(`Actual Output: ${output}`);
    console.log(`Result: ${result}\n`);
});
