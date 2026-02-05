/*
    Problem: 1071. Greatest Common Divisor of Strings

    For two strings s and t, we say "t divides s" if and only if s = t + t + t + ... + t + t (i.e., t is concatenated with itself one or more times).

    Given two strings str1 and str2, return the largest string x such that x divides both str1 and str2.

    Example 1:
    Input:
    str1 = "ABCABC", str2 = "ABC"
    Output:
    "ABC"

    Example 2:
    Input:
    str1 = "ABABAB", str2 = "ABAB"
    Output:
    "AB"

    Example 3:
    Input:
    str1 = "LEET", str2 = "CODE"
    Output:
    ""

    Constraints:
    1 <= str1.length, str2.length <= 1000
    str1 and str2 consist of English uppercase letters.
*/

// let  str1 = "ABABAB", str2 = "ABAB";
// gcdOfStrings(str1, str2);

var gcdOfStrings = function(str1, str2) {
    
    let gcdStr = "";

    for (let i = (Math.min(str1.length, str2.length)-1); i >= 0; i--) {
        //gcd???
        if (str1.length % (i + 1) === 0 && str2.length % (i + 1) === 0) {
            const substring = str1.slice(0, i+1);

           if (str1.split(substring).join("") === "" && str2.split(substring).join("") === "") {
                gcdStr = substring;
                break;
           }
        }
    }
    return gcdStr;
};


//I was thinking that the gcd wont always be true everytime


//this is from gpt
// Function to calculate the GCD of two numbers
// function gcd(a, b) {
//     if (b === 0) return a;
//     return gcd(b, a % b);
// }

// // Function to find the Greatest Common Divisor of Strings
// function gcdOfStrings(str1, str2) {
//     // Check if str1 + str2 equals str2 + str1
//     if (str1 + str2 !== str2 + str1) {
//         return '';  // If not, there's no common divisor string
//     }
    
//     // Find the GCD of the lengths of str1 and str2
//     const gcdLength = gcd(str1.length, str2.length);
    
//     // Return the substring of str1 with the length equal to the GCD of the lengths
//     return str1.slice(0, gcdLength);
// }


// Test Cases:
const testCases = [
    {
        str1: "ABCABC",
        str2: "ABC",
        expected: "ABC"
    },
    {
        str1: "ABABAB",
        str2: "ABAB",
        expected: "AB"
    },
    {
        str1: "LEET",
        str2: "CODE",
        expected: ""
    },
    {
        str1: "AAAAAA",
        str2: "AA",
        expected: "AA"
    },
    {
        str1: "XYZXYZXYZ",
        str2: "XYZ",
        expected: "XYZ"
    }
];

// Loop through the test cases
testCases.forEach(({ str1, str2, expected }, index) => {
    const output = gcdOfStrings(str1, str2); // Assume you already have the gcdOfStrings function

    // Determine if the test passes or fails
    const result = output === expected ? '✅' : '❌';

    // Output the results
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: str1 = "${str1}", str2 = "${str2}"`);
    console.log(`Expected Output: "${expected}"`);
    console.log(`Actual Output: "${output}"`);
    console.log(`Result: ${result}\n`);
});

