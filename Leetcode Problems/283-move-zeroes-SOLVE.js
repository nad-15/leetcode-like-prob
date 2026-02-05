// # Problem: 283. Move Zeroes

// # Description:
// # Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.
// # Note that you must do this in-place without making a copy of the array.

// # Example 1:
// # Input: nums = [0,1,0,3,12]
// # Output: [1,3,12,0,0]

// # Example 2:
// # Input: nums = [0]
// # Output: [0]

// # Constraints:
// # - 1 <= nums.length <= 10^4
// # - -2^31 <= nums[i] <= 2^31 - 1

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
// var moveZeroes = function(nums) {
//     let i = 0;
//     for(let loopCntr = 0; loopCntr < nums.length; loopCntr++) {
//         if(nums[i] === 0) {
//             nums.splice(i, 1);
//             nums.push(0);
//             i--;
//         }
//         i++;
//     }
//     console.log(nums);
//     return nums;
// };

//two pointers-one for zero one for num not working if last el is zero
// var moveZeroes = function(nums) {
//     let zeroPntr = 0;
//     let intPntr = zeroPntr + 1;
//     while(intPntr < nums.length && zeroPntr < intPntr) {
//         while(nums[intPntr] === 0) {
//             intPntr ++;
//         }

//         while(nums[zeroPntr] !== 0 && zeroPntr < intPntr) {
//             zeroPntr ++;
//         }

//         if(nums[intPntr] !== undefined){
//             [nums[zeroPntr], nums[intPntr]] = [nums[intPntr], nums[zeroPntr]];
//         }

//         intPntr++;
//         zeroPntr++;
//     }
//     console.log(nums);
//     return nums;
// };



// var moveZeroes = function(nums) {
//     let index =0;

//     for(let i = 0; i < nums.length; i++) {
//         if(nums[i] !== 0) {
//             nums[index++] = nums[i];
//         }
//     }

//     for(;index < nums.length;) {
//         nums[index++] = 0;
//     }

//     console.log(nums);
//     return nums;
// };

// const nums = [0, 0, 0, 0];
// moveZeroes(nums);

var moveZeroes = function(nums) {
    let lastNonZeroFoundAt = 0; // Pointer for the position of the next non-zero element

    // Iterate through the array
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            // Swap the non-zero element to the lastNonZeroFoundAt position
            [nums[lastNonZeroFoundAt], nums[i]] = [nums[i], nums[lastNonZeroFoundAt]];
            lastNonZeroFoundAt++; // Move the pointer to the next position
        }
    }

    console.log(nums); // For debugging
    return nums;
};


// Test Cases for moveZeroes function
const testCases = [
    { input: [0, 1, 0, 3, 12], expected: [1, 3, 12, 0, 0] },
    { input: [0], expected: [0] },
    { input: [1, 2, 3, 4], expected: [1, 2, 3, 4] },
    { input: [0, 0, 0, 0], expected: [0, 0, 0, 0] },
    { input: [5, 1, 7, 9], expected: [5, 1, 7, 9] },
    // { input: [...Array(5000).fill(0), ...Array(5000).fill(1)], expected: [...Array(5000).fill(1), ...Array(5000).fill(0)] },
    { input: [0, 1, 0, 2, 0, 3], expected: [1, 2, 3, 0, 0, 0] }
];

// Function to check if the test passed or failed
function checkTestCase(input, expected, result) {
    // Compare arrays to check if the result matches the expected output
    return JSON.stringify(result) === JSON.stringify(expected) ? "✅ Passed" : "❌ Failed";
}

// Test case runner
testCases.forEach(({ input, expected }, index) => {
    const result = [...input]; // Create a copy of the input array to avoid modifying original during tests
    moveZeroes(result); // Call the moveZeroes function
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: [${input}]`);
    console.log(`Expected: [${expected}]`);
    console.log(`Result: [${result}]`);
    console.log(checkTestCase(input, expected, result));
    console.log('---');
});