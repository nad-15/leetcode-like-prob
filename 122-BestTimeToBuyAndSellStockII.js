/**
 * Leetcode 122. Best Time to Buy and Sell Stock II
 * 
 * 📝 Problem:
 * You are given an integer array prices where prices[i] is the price of a given stock on the i-th day.
 * 
 * On each day, you may decide to buy and/or sell the stock. 
 * You can only hold at most one share of the stock at any time. 
 * However, you can buy it then immediately sell it on the same day.
 * 
 * Return the maximum profit you can achieve.
 * 
 * 🔗 https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/
 * 
 * Examples:
 * ----------
 * Input: prices = [7,1,5,3,6,4]
 * Output: 7
 * Explanation: Buy on day 2 (price = 1) and sell on day 3 (price = 5), profit = 5-1 = 4.
 *              Then buy on day 4 (price = 3) and sell on day 5 (price = 6), profit = 6-3 = 3.
 * 
 * Input: prices = [1,2,3,4,5]
 * Output: 4
 * Explanation: Buy on day 1, sell on day 5, profit = 5-1 = 4.
 * 
 * Input: prices = [7,6,4,3,1]
 * Output: 0
 * Explanation: No transactions are done, profit = 0.
 */

// 🔧 Function to implement
function maxProfit(prices) {
    // TODO: implement this function
    return 0;
}

// 🧪 Test cases
const testCases = [
    { input: [7, 1, 5, 3, 6, 4], expected: 7 },
    { input: [1, 2, 3, 4, 5], expected: 4 },
    { input: [7, 6, 4, 3, 1], expected: 0 },
    { input: [2, 4, 1, 7], expected: 8 },
    { input: [1], expected: 0 },
];

testCases.forEach(({ input, expected }, index) => {
    const result = maxProfit(input);
    const pass = result === expected ? "✅ PASS" : `❌ FAIL (Expected ${expected}, got ${result})`;
    console.log(`Test case ${index + 1}: ${pass}`);
});
