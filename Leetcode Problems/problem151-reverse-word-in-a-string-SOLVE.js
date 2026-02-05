// Problem: 151. Reverse Words in a String
// You need to reverse the words in a string. The words are separated by spaces, 
// and you should preserve the spaces between the words.

// Description:
// - Given an input string `s`, reverse the order of the words.
// - A word is defined as a sequence of non-space characters.
// - You must solve it **without** using built-in functions that directly reverse the string or use extra space for words (other than the required output).

// Example 1:
// Input: "the sky is blue"
// Output: "blue is sky the"

// Example 2:
// Input: "  hello world  "
// Output: "world hello"

// Example 3:
// Input: "a good   example"
// Output: "example good a"

// Example 4:
// Input: "   Bob    Loves  Alice   "
// Output: "Alice Loves Bob"

// Example 5:
// Input: "  "
// Output: ""

// Constraints:
// - 1 <= s.length <= 10^4
// - s consists of English letters (upper and lower case), digits, and spaces ' '.
// - There may be multiple spaces between words, and leading/trailing spaces.

/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function(s) {

    return s.split(" ").filter(curr => !(curr === "")).reverse().join(" ");
};


// /**
//  * @param {string} s
//  * @return {string}
//  */
// var reverseWords = function(s) {
//     return s.trim().split(/\s+/).reverse().join(" ");
// };


// Test Cases for reverseWords function
const testCases = [
    { input: "the sky is blue", expected: "blue is sky the" },
    { input: "  hello world  ", expected: "world hello" },
    { input: "a good   example", expected: "example good a" },
    { input: "   Bob    Loves  Alice   ", expected: "Alice Loves Bob" },
    { input: "  ", expected: "" },
    { input: "a", expected: "a" },
    { input: "hello", expected: "hello" },
    { input: "hello world!", expected: "world! hello" },
    { input: "Python is   great", expected: "great is Python" }
];

// Function to check if the test passed or failed
function checkTestCase(input, expected, result) {
    return result === expected ? "✅ Passed" : "❌ Failed";
}

// Test case runner
testCases.forEach(({ input, expected }, index) => {
    const result = reverseWords(input); // Assuming reverseWords is implemented
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: "${input}"`);
    console.log(`Expected: "${expected}"`);
    console.log(`Result: "${result}"`);
    console.log(checkTestCase(input, expected, result));
    console.log('---');
});
