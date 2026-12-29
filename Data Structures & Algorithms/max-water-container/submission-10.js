class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    // start on outside and work your way in
    maxArea(heights) {
        // create a max vol variable
        let maxVol = 0;
        // have two pointers, left at the 0 index, right at the length - 1 index
        let [l, r] = [0, heights.length - 1];
        // while left pointer < right pointer
        while (l < r) {
            // check the cur total and the max
            const width = r - l
            const height = Math.min(heights[l], heights[r])

            maxVol = Math.max(maxVol, width*height)
            // move the smaller of the two pointers

            if (heights[l] <= heights[r]) {
                l++;
            } else {
                r--;
            }
        }
            
        // return the max vol
        return maxVol;
    }
}
