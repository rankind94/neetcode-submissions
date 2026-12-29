class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        console.log(nums)
        // set the maxSub as 0
        let maxSub = nums[0];
        // set curMax as n[0]
        let curMax = 0;
        // for n in nums
            // if cur max < 0
                //curMax = 0
            //curMax += n
            // maxSub = Math.max(maxSub, curMax)
        for (let n of nums) {
            if (curMax < 0) curMax = 0;
            curMax += n;
            maxSub = Math.max(maxSub, curMax)
        }
        // return maxSub
        return maxSub;
    }
}
