/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        // create isSame function
            // if both nodes given are null, return true
            // if one of nodes are false or they are not equal to each other, return false
            // return isSame(node.left, sub.left) && isSame(node.right, sub.right)
        function isSame(node, sub) {
            if (!node && !sub) return true;
            if (!node || !sub || node.val !== sub.val) return false;

            return isSame(node.left, sub.left) && isSame(node.right, sub.right);
        }
        
        // create the dfs search
            // if no node, return false
            // if isSame(root, subRoot) returns true, return true
            // return dfs(node.left) || dfs(node.right)
        function dfs(node) {
            if (!node) return false;
            if (isSame(node, subRoot)) return true;

            return dfs(node.left) || dfs(node.right);
        }
        
        // return dfs(node);
        return dfs(root)
    }
}
