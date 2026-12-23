class WordDictionary {
    constructor() {
        this.root = {};
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        // set the current node as this.root
        let curNode = this.root;
        // iterate over each character of the word using a for in loop
        for (let char of word) {
            // if the current node does not have a key value pair corresponding to the character, set it as an empty object
            if (curNode[char] == null) curNode[char] = {};
            // set the current node as the value at the current characters key
            curNode = curNode[char];
        }
        // add the isWord property when the end of the word is reached
        curNode.isWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        // create dfs recursive function passing in index and the node
        const dfs = (i, node) => {
            // if the index matches the length of the word, return what the condition isWord == true evaluates to
            if (i === word.length) return node.isWord == true;
            // set the current character to be the character at the index of the word
            const c = word[i];
            // if the character is equal to a dot (wildcard)
            if (c === '.') {
                // create a for of loop, trying all characters in the current node
                for (let nextNode in node) {
                    // if dfs recursive funtion of i + 1, node[char] returns true, return true
                    if (dfs(i + 1, node[nextNode])) return true;
                }
                // return false since no other recursive calls returned true
                return false;
                    
            }
                
            // if the value at key of the current character doesnt exist, return false
            if (!node[c]) return false;
            // call the dfs recursive function with the next index, and the value at the key of the current character
            return dfs(i+1, node[c]);
        }
            
        // call the dfs recursive function with i = 0 and the root as the initial node
        return dfs(0, this.root);
    }
}
