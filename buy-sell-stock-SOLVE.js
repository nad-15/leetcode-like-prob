/*
LeetCode 121. Best Time to Buy and Sell Stock

You are given an array prices where prices[i] is the price of a given stock on the ith day.

You want to maximize your profit by choosing a single day to buy one stock
and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction.
If you cannot achieve any profit, return 0.

Example 1:
Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.

Example 2:
Input: prices = [7,6,4,3,1]
Output: 0
Explanation: In this case, no transactions are done and the max profit = 0.

Constraints:
1 <= prices.length <= 10^5
0 <= prices[i] <= 10^4
*/
// const prices = [7,1,5,3,6,4];

const prices = [2, 1, 2, 1, 0, 1, 2];
/**
 * @param {number[]} prices
 * @return {number}
 */

const maxProfit = function (prices) {
    // Your implementation here
    if (!prices || prices.length < 2) return 0;

    let maxProfit = 0;
    let minPrice = Infinity;
    for (let i = 0; i < prices.length; i++) {
        minPrice = Math.min(minPrice, prices[i]);

        const currentProfit = prices[i] - minPrice;

        maxProfit = Math.max(maxProfit, currentProfit);

    };
    return maxProfit;
}


console.log("MAX PROFIT: ",
    maxProfit(prices)
);


// Test cases
const testCases = [
    { input: [7,1,5,3,6,4], expected: 5 },
    { input: [7,6,4,3,1], expected: 0 },
    { input: [3,2,6,5,0,3], expected: 4 },
    { input: [2,4,1], expected: 2 },
    { input: [1], expected: 0 },
    { input: [2,1,2,1,0,1,2], expected: 2 },
    { input: [3,3,5,0,0,3,1,4], expected: 4 }
];

testCases.forEach((test, i) => {
    const result = maxProfit(test.input);
    console.log(`Test ${i + 1}:`);
    console.log(`Input: [${test.input}]`);
    console.log(`Expected: ${test.expected}`);
    console.log(`Result: ${result}`);
    console.log(`Pass: ${result === test.expected ? '✓' : '✗'}`);
    console.log('----------------');
});