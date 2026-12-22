// dots are wildcards
// add word doesnt reutrn anything
// search finds the word
// at most 2 dots per word
class WordDictionary {
    constructor() {
        // set the empty root node
        this.root = {};
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        // set the current node as the root
        let node = this.root;
        // use a for of loop
        for (let c of word) {
            if (node[c] == null) node[c] = {};
            node = node[c];
        }
        
        node.isWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        const dfs = (i, node) => {
            if (i === word.length) return node.isWord == true;

            const c = word[i]

            if (c === '.') {
                for (let key in node) {
                    if (key == 'isWord') continue;
                    if (dfs(i + 1, node[key])) return true;
                }

                return false;
            }

            if (!node[c]) return false;

            return dfs(i + 1, node[c]);
        }

        return dfs(0, this.root);
    }
}


// s -- a -- d
//        -- y    
