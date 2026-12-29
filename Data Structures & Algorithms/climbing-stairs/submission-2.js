class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        // if n < 3, return n
        if (n < 3) return n;
        // prev is 1
        // cur is 2
        let [prev, cur] = [1, 2];
        // for loop until you reach n
            // [prev, cur] = [cur, prev + cur]
        for (let i = 3; i <= n; i++) {
            [prev, cur] = [cur, prev + cur];
        }
        // return cur
        return cur;
    }
}
