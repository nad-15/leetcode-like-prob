// Problem: 443. String Compression
// Given an array of characters, compress it using the following algorithm:
// Starting from the first character, replace consecutive duplicate characters with the character followed by the number of occurrences.
// You must do this in-place with O(1) extra memory.

// Do not allocate extra space for another array, you must do this by modifying the input array in-place with O(1) extra memory.
// Return the new length of the array after compression.

// Example 1:
// Input: chars = ["a","a","b","b","c","c","c"]
// Output: Return 6, and the first 6 characters of the input array should be:
// ["a","2","b","2","c","3"]

// Example 2:
// Input: chars = ["a","b","c","d"]
// Output: Return 4, and the first 4 characters of the input array should be:
// ["a","b","c","d"]

// Example 3:
// Input: chars = ["a","a","a","b","b","a","a"]
// Output: Return 6, and the first 6 characters of the input array should be:
// ["a","3","b","2","a","2"]

/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function(chars) {
    let s = ""; //store the compressed array in s
    for(let i = 0; i < chars.length;) {
        let ctr = 0;
        let char=chars[i];

        while(chars[i] === char && i < chars.length) {
            ctr++;
            i++;
        }
        s += char;
        if(ctr > 1) {
            s += ctr;
        }
    }
    // console.log("CHARS NOW IS: ", chars);
    // console.log("S LENGTH: ",s.length) ;
    chars.splice(0, chars.length, ...s); //not good
    return chars;

};

// //gpts answer
// var compress = function(chars) {
//     let write = 0, read = 0;
    
//     while (read < chars.length) {
//         let char = chars[read];
//         let count = 0;
        
//         // Count the number of times the character repeats consecutively
//         while (read < chars.length && chars[read] === char) {
//             read++;
//             count++;
//         }
        
//         // Write the character
//         chars[write++] = char;
        
//         // If count is greater than 1, write the count
//         if (count > 1) {
//             for (let digit of count.toString()) {
//                 chars[write++] = digit;
//             }
//         }
//     }
    
//     // Return the new length and the modified array
//     return chars.slice(0, write);
// };

// compress(chars);

// Test Cases for stringCompression function
const testCases = [
    { input: ["a", "a", "b", "b", "c", "c", "c"], expected: ["a", "2", "b", "2", "c", "3"] },
    { input: ["a", "b", "c", "d"], expected: ["a", "b", "c", "d"] },
    { input: ["a", "a", "a", "b", "b", "a", "a"], expected: ["a", "3", "b", "2", "a", "2"] },
    { input: ["a", "a", "a", "a"], expected: ["a", "4"] },
    { input: ["a", "a", "b", "b", "b", "c", "c"], expected: ["a", "2", "b", "3", "c", "2"] },
    { input: ["a", "b", "b", "b", "b"], expected: ["a", "b", "4"] }
];

// Function to check if the test passed or failed
function checkTestCase(input, expected, result) {
    // Compare arrays to check if the result matches the expected output
    return JSON.stringify(result) === JSON.stringify(expected) ? "✅ Passed" : "❌ Failed";
}

// Test case runner
testCases.forEach(({ input, expected }, index) => {
    const result = compress(input); // Assuming stringCompression is implemented
    console.log(`Test Case ${index + 1}:`);
    console.log(`Input: [${input}]`);
    console.log(`Expected: [${expected}]`);
    console.log(`Result: [${result}]`);
    console.log(checkTestCase(input, expected, result));
    console.log('---');
});
