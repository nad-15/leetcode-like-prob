// 392. Is Subsequence
// Given two strings s and t, return true if s is a subsequence of t, or false otherwise.

// A subsequence of a string is a new string that is formed from the original string by deleting 
// some (can be none) of the characters without disturbing the relative positions of the remaining characters. 
// (i.e., "ace" is a subsequence of "abcde" while "aec" is not).

// Example 1:
// Input: s = "abc", t = "ahbgdc"
// Output: true

// Example 2:
// Input: s = "axc", t = "ahbgdc"
// Output: false

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isSubsequence = function(s, t) {
    // if s is sub of t
    // two pointers sub - sup
    let sub = 0;
    for(let sup = 0; sup < t.length ; sup++){
        if( t[sup] === s[sub]) {
            sub++;
        }

        if(sub === s.length) return true;
    }
    return s.length === 0;
};
    
//testcases
const testCases = [
    { s: "abc", t: "ahbgdc", expected: true },
    { s: "axc", t: "ahbgdc", expected: false },
    { s: "", t: "ahbgdc", expected: true },
    { s: "abc", t: "", expected: false },
    { s: "abc", t: "abc", expected: true },
    { s: "abc", t: "acb", expected: false },
];

// Output the test cases for verification
testCases.forEach(({ s, t, expected }, index) => {
    const output = isSubsequence(s, t); // Replace this with your implementation
    const result = JSON.stringify(output) === JSON.stringify(expected) ? '✅' : '❌';
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: s = "${s}", t = "${t}"`);
    console.log(`Expected Output: ${expected}`);
    console.log(`Actual Output: ${output}`);
    console.log(`Result: ${result}\n`);
});
