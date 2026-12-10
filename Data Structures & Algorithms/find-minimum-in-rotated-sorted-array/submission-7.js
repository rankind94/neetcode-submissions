class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    // find one that works in log n time
    // binary search
    // want to use the right boundary
    // length is 1 to 1000
    findMin(nums) {
        // create left and right pointers (l = 0, r = nums.length - 1)
        let [l, r] = [0, nums.length - 1];
        // create middle pointer (m = (l+r)/2)
        let m = Math.floor((l+r)/2);
        // while middle is not equal to left or right
        while (m !== l && m !== r) {
            // if nums[m] > nums[r]
            if (nums[m] > nums[r]) {
                // set left pointer = middle pointer
                l = m; 
            } else {
                r = m;
            }
            // calculate new middle pointer
            m = Math.floor((l+r)/2);
        }
            
        // return the minimum between nums[r], nums[l]
        return Math.min(nums[l], nums[r])
    }
}
