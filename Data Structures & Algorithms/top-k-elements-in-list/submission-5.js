class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    // always unique
    // return in any order
    // can be very long
    // k can be all elements
    topKFrequent(nums, k) {
        // create our output object to hold top k frequencies, num as key, val is occurences
        const output = {};
        // iterate over nums, staring at index 0 and ending at index nums.length - 1
        nums.forEach((num) => {
            // if num has not been seen, set the key as the num and val as 0
            if (!output[num]) output[num] = 0;
            // increment the val at key num
            output[num] += 1;
        })
         
        // sort entries array of output object by value, and grab the top k keys
        const sortedEntries = Object.entries(output).sort((a,b) => b[1] - a[1]);

        return sortedEntries.slice(0, k).map((entry) => entry[0])
    }
}
