class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    // return an integer
    // need to cache 
    // base case is at the given stair or passed it
    climbStairs(n) {
        const cache = {}

        const takeSteps = (cur) => {
            if (cur == n) return 1;
            if (cur > n) return 0;
            if (cache[cur] !== undefined) return cache[cur];

            cache[cur] = takeSteps(cur + 1) + takeSteps(cur + 2);

            return cache[cur];
        }

        return takeSteps(0);
    }
}
