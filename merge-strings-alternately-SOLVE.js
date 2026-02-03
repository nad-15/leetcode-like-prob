// Problem 1768: Merge Strings Alternately
// https://leetcode.com/problems/merge-strings-alternately/

/*
You are given two strings word1 and word2. Merge the strings by adding letters in alternating order, starting with word1. 
If a string is longer than the other, append the additional letters onto the end of the merged string.

Example 1:
Input: word1 = "abc", word2 = "pqr"
Output: "apbqcr"

Example 2:
Input: word1 = "ab", word2 = "pqrs"
Output: "apbqrs"

Example 3:
Input: word1 = "abcd", word2 = "pq"
Output: "apbqcd"

Example 4:
Input: word1 = "x", word2 = "yz"
Output: "xyz"

Example 5:
Input: word1 = "hello", word2 = "world"
Output: "hweolrllod"

1 ≤ word1.length, word2.length ≤ 100
word1 and word2 consist of lowercase English letters.


*/
// let word1 = "abc", word2 = "pqr";

// mergeStringsAlternately(word1, word2);

//using array-NOT OPTIMAL
// function mergeStringsAlternately(word1, word2) {
//     console.log(word1.length + word2.length);
//     //catch edge case
//     if (word1.length < 1 || word2.length < 1) return "at least 1 word needs not to be empty";

//     const mergedString = [];

//     for (let i = 0; i < Math.max(word1.length, word2.length); i++) {


//         // Push characters alternately from both words
//         // if (i < word1.length) mergedString.push(word1[i]);
//         // if (i < word2.length) mergedString.push(word2[i]);

//         word1[i] && mergedString.push(`${word1[i]}`);
//         word2[i] && mergedString.push(`${word2[i]}`);
//     }

//     console.log(mergedString.join(""));
//     return mergedString.join("");

// }


function mergeStringsAlternately(word1, word2) {
    let mergedString = "";
    for (let i = 0; i < Math.max(word1.length, word2.length); i++) {
        mergedString += (word1[i] || '') + (word2[i] || '');
    }
    return mergedString;
}


// Define test cases
const testCases = [
    { word1: "abc", word2: "pqr", expected: "apbqcr" },
    { word1: "ab", word2: "pqrs", expected: "apbqrs" },
    { word1: "abcd", word2: "pq", expected: "apbqcd" },
    { word1: "x", word2: "yz", expected: "xyz" },
    { word1: "hello", word2: "world", expected: "hweolrllod" }
];


// Loop through test cases
testCases.forEach(({ word1, word2, expected }, index) => {
    const output = mergeStringsAlternately(word1, word2);
    
    // Determine if the test passes or fails
    const result = output === expected ? '✅' : '❌';

    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: word1 = "${word1}", word2 = "${word2}"`);
    console.log(`Expected Output: "${expected}"`);
    console.log(`Actual Output: "${output}"`);
    console.log(`Result: ${result}\n`);
});