class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    // input string
    // output boolean
    // true if a palindrome, false if not
    // two pointers one at end, other at start
    isPalindrome(s) {
        // strip string of all non alphanumeric characters using regex, and make sure all downcase
        const clean = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
        // set two pointers with one at index 0, and the other at index s.length - 1
        let l = 0;
        let r = clean.length - 1;
        // while the left pointer is less than the right pointer
        while (l < r) {
            // return false if the characters dont match
            if (clean[l] != clean[r]) return false;
            // increment left pointer, decrement right pointer
            l++, r--;
        }
        // return true
        return true;
    }
}
