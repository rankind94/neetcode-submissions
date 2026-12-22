class PrefixTree {
    constructor() {
        this.root = {};
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this.root;

        for (let c of word) {
            if (node[c] == null) node[c] = {};
            node = node[c];
        }

        node.isWord = true;
    }

    traverse(word) {
        let node = this.root;

        for (let c of word) {
            if (node == null) break;
            node = node[c];
        }

        return node;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let endNode = this.traverse(word);

        return endNode != null && endNode.isWord == true;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let endNode = this.traverse(prefix);

        return endNode != null;
    }
}
