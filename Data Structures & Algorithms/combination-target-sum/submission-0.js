// same number can be chosen unlimited times
// two combos are the same if the frewq of the chosen numbers are the same (order doesnt matter)
// once sum is larger, is a base case
// if sum is equal, base case to add the combo
class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        console.log('hi')
        // declare result variable
        const result = [];
        // declare path variable
        const path = [];
        const dfs = (start, remaining) => {
            // if the remaining is equal to zero
            if (remaining === 0) {
                result.push([...path]);
                return;
            }
            // if the remaining is less than zero
            if (remaining < 0) return;
            // for loop starting at index = start, i < nums.length, i++
            for (let i = start; i < nums.length; i++) {
                // add the current item to path
                path.push(nums[i]);
                // run dfs with (current index, remaining - num at current index)
                dfs(i, remaining - nums[i])
                // remove current item from path
                path.pop();
            }
        }
                
        // call dfs with 0 and target
        dfs(0, target);
        // return the result
        return result;
        }
    }
