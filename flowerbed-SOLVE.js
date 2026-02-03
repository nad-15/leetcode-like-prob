// Problem: 605. Can Place Flowers

// Problem Description:
// You have a flowerbed represented as an array of integers where:
// 0 means empty and 1 means a flower is planted.
//
// You have a total of n flowers to plant, and you need to place them in the flowerbed without violating the no-adjacent-flowers rule. 
// You cannot plant two flowers adjacent to each other.
//
// Given an integer array flowerbed and an integer n, return true if n new flowers can be planted in the flowerbed without violating the no-adjacent-flowers rule, or false otherwise.


/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
var canPlaceFlowers = function (arr, n) {
    if (n === 0) return true;
    let ctr = 0;
    for (let i = 0; i < arr.length; i++) {
        //if all zero
        if(!Boolean(arr[i]) && !Boolean(arr[i-1]) && !Boolean(arr[i+1])) {
            ctr++;
            if (ctr === n) break;
            i+=1;
        } 
    }
    return ctr === n;
}

    // Test Cases:

    const testCases = [
        {
            flowerbed: [1, 0, 0, 0, 1],
            n: 1,
            expected: true
        },
        {
            flowerbed: [1, 0, 0, 0, 1],
            n: 2,
            expected: false
        },
        {
            flowerbed: [0, 0, 0, 0, 0],
            n: 3,
            expected: true
        },
        {
            flowerbed: [1, 0, 0, 0, 1, 0, 0],
            n: 2,
            expected: true
        },
        {
            flowerbed: [1, 0, 0, 0, 1],
            n: 0,
            expected: true
        }
    ];

    // Output the test cases for verification
    testCases.forEach(({ flowerbed, n, expected }, index) => {
        const output = canPlaceFlowers(flowerbed, n); // Assuming the function is called 'canPlaceFlowers'
        const result = JSON.stringify(output) === JSON.stringify(expected) ? '✅' : '❌';
        console.log(`Test Case ${index + 1}:`);
        console.log(`Input: flowerbed = [${flowerbed}], n = ${n}`);
        console.log(`Expected Output: [${expected}]`);
        console.log(`Actual Output: [${output}]`);
        console.log(`Result: ${result}\n`);
    });
