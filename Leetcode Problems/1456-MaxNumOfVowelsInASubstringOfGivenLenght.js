// 1456. Maximum Number of Vowels in a Substring of Given Length
// Description:
// Given a string `s` and an integer `k`, return the maximum number of vowel letters 
// in any substring of `s` with length `k`.
// Vowels are 'a', 'e', 'i', 'o', and 'u'.

// Example:
// Input: s = "abciiidef", k = 3
// Output: 3
// Explanation: The substring "iii" contains 3 vowels.



/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function(s, k) {
    const vowels = new Set("aeiou"); // Using Set for faster lookups
    let vowelsCnt = 0;
    let i = 0;
    
    // Initial count for the first window
    while (i < k) {
        if (vowels.has(s[i])) {
            vowelsCnt += 1;
        }
        i++;
    }
    let maxVowels = vowelsCnt;
    
    // Slide the window and update the vowel count
    while (i < s.length) {
        // Remove the vowel count for the character going out of the window
        if (vowels.has(s[i - k])) {
            vowelsCnt -= 1;
        }
        // Add the vowel count for the new character coming into the window
        if (vowels.has(s[i])) {
            vowelsCnt += 1;
        }
        // Update the maximum vowel count found
        maxVowels = Math.max(maxVowels, vowelsCnt);
        i++;
    }
    
    return maxVowels;
};


// =======================
// ✅ Test Cases
// =======================

const testCases = [
    { s: "abciiidef", k: 3, expected: 3 },           // "iii"
    { s: "aeiou", k: 2, expected: 2 },               // "ae", "ei", etc.
    { s: "leetcode", k: 3, expected: 2 },            // "eet"
    { s: "rhythms", k: 4, expected: 0 },             // no vowels
    { s: "tryhard", k: 4, expected: 1 },             // "hard" has 'a'
    { s: "a", k: 1, expected: 1 },                   // single vowel
    { s: "b", k: 1, expected: 0 },                   // single consonant
    { s: "aeiouxyz", k: 5, expected: 5 },            // full vowel block
];

// 🧪 Run Tests
testCases.forEach(({ s, k, expected }, index) => {
    const output = maxVowels(s, k); // Replace with your function
    const result = output === expected ? "✅" : "❌";
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: s = "${s}", k = ${k}`);
    console.log(`Expected Output: ${expected}`);
    console.log(`Actual Output: ${output}`);
    console.log(`Result: ${result}\n`);
});
