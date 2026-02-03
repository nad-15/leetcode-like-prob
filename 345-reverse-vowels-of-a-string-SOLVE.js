// Problem: 345. Reverse Vowels of a String

// Problem Description:
// Given a string s, reverse only all the vowels in the string and return it.

// The vowels are 'a', 'e', 'i', 'o', 'u' and they can appear in both uppercase and lowercase.

// Example 1:
// Input: s = "hello"
// Output: "holle"

// Example 2:
// Input: s = "leetcode"
// Output: "leotcede"

// Example 3:
// Input: s = "aA"
// Output: "Aa"

// Constraints:
// 1 <= s.length <= 500
// s consists of printable ASCII characters.


// Base Function:

// /**
//  * @param {string} s
//  * @return {string}
//  */
// var reverseVowels = function(s) {
//     const vowels = "aeiouAEIOU";
//     const indexOfVowels = [];
//     for(let i = 0; i < s.length; i++){
//         if(vowels.includes(s[i])) indexOfVowels.unshift(i);
//     }
//     const splitString = s.split("");
//     console.log(splitString);
//     console.log(indexOfVowels);

//     let j = indexOfVowels.length -   1;
//     for(let i = 0; i < indexOfVowels.length; i++) {
//         splitString[indexOfVowels[i]] = s[indexOfVowels[j--]];
//     }
//     console.log(splitString.join(""));
//     return splitString.join("");
// };

/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function(s) {
    let word = s.split("");
    let leftPntr = 0;
    let rightPntr = s.length -1;
    let vowels = "aeiouAEIOU";

    while(leftPntr < rightPntr){
        while(leftPntr < rightPntr && !vowels.includes(word[leftPntr])) {
            leftPntr++;
        }
        
        while(rightPntr > leftPntr && !vowels.includes(word[rightPntr])) {
            rightPntr--;
        }

        [word[leftPntr], word[rightPntr]] = [word[rightPntr], word[leftPntr]];

        leftPntr++;
        rightPntr--;
    }

    return word.join("");
};
// Test Cases:

const testCases = [
    {
        s: "hello",
        expected: "holle"
    },
    {
        s: "leetcode",
        expected: "leotcede"
    },
    {
        s: "aA",
        expected: "Aa"
    },
    {
        s: "aeiou",
        expected: "uoiea"
    },
    {
        s: "xyz",
        expected: "xyz"
    }
];

// Output the test cases for verification
testCases.forEach(({ s, expected }, index) => {
    const output = reverseVowels(s); // Assuming the function is called reverseVowels
    const result = JSON.stringify(output) === JSON.stringify(expected) ? '✅' : '❌';
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: s = "${s}"`);
    console.log(`Expected Output: "${expected}"`);
    console.log(`Actual Output: "${output}"`);
    console.log(`Result: ${result}\n`);
});
