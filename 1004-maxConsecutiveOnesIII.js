
/*
    1004. Max Consecutive Ones III

    Given a binary array `nums` and an integer `k`, return the maximum number of consecutive `1`'s in the array 
    if you can flip at most `k` `0`'s.

    Example 1:
    Input: nums = [1,1,0,0,1,1,1,0,1], k = 2
    Output: 6
    Explanation: 
    Flip the two zeros at indices 2 and 7 to ones. 
    The longest sequence of ones is now [1,1,1,1,1,1].

    Example 2:
    Input: nums = [0,0,1,1,1,0,1,1,0,1], k = 1
    Output: 4
    Explanation: 
    Flip the zero at index 0 to one.
    The longest sequence of ones is now [1,1,1,1].

    Constraints:
    - 1 <= nums.length <= 10^5
    - 0 <= k <= nums.length
    - nums[i] is either 0 or 1.
*/




/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
    //start from then save the firstZero
    //we count if end of array we go back from i -counter
    let longestOnes = 0;
    let flipped = 0;
    let start = 0;
    let zeroStart = 0;

    for(let i=0; i<nums.length; i++){


        if(nums[i] === 0 && flipped <= k){
            flipped += 1;
            if(flipped === 1) {
                zeroStart = i;
            }
        }else if(nums[i] === 0 && flipped > k) {
            longestOnes = Math.max(longestOnes, (i - start));
            flipped = 0;
            start = zeroStart + 1;
        }

    }
    // console.log("LONGESTONES", longestOnes);
    return longestOnes;
};

const nums = [1,1,1,1,1], k = 0;
longestOnes(nums, k);

const testCases = [
    { input: { nums: [1, 1, 0, 0, 1, 1, 1, 0, 1], k: 2 }, expected: 6 },
    { input: { nums: [0, 0, 1, 1, 1, 0, 1, 1, 0, 1], k: 1 }, expected: 4 },
    { input: { nums: [1, 0, 1, 0, 1], k: 1 }, expected: 3 },
    { input: { nums: [0, 0, 0, 0, 0], k: 2 }, expected: 2 },
    { input: { nums: [1, 1, 1, 1, 1], k: 0 }, expected: 5 },
    { input: { nums: [0, 1, 1, 0, 1], k: 0 }, expected: 2 },
    { input: { nums: [1, 0, 0, 1, 1, 0, 1], k: 2 }, expected: 5 },
    { input: { nums: [0, 0, 0, 1, 0, 1], k: 3 }, expected: 6 },
];

// Function to run the test cases
testCases.forEach((test, i) => {
    const result = longestOnes (test.input.nums, test.input.k);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: nums = ${test.input.nums}, k = ${test.input.k}`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Result: ${result}`);
    console.log(`Pass: ${result === test.expected ? '✅ Passed' : '❌ Failed'}`);
    console.log('----------------\n');
});
