
class Node {
    constructor(value) {
        this.value = value;
        this.nextNode = null;
    }
};

class LinkedList {
    constructor() {
        // this.headNode = null;
        // this.tailNode = null;
    }

    append(value) {
        const node = new Node(value);
        if (!this.tailNode) {
            this.tailNode = node;
            this.headNode = this.tailNode;
        } else {
            this.tailNode.nextNode = node;
            this.tailNode = this.tailNode.nextNode;
        }
    }

    preappend(value) {
        const node = new Node(value);
        if (!this.headNode) {
            this.headNode = node;
            this.tailNode = this.headNode;
        } else {
            node.nextNode = this.headNode;
            this.headNode = node;
        }
    }

    size() {
        let size = 0;
        let node = this.headNode;
        while (node) {
            ++size;
            node = node.nextNode;
        }
        return size;
    }

    head() {
        if (this.headNode) {
            return this.headNode.value;
        }
        return;
    }

    tail() {
        if (this.tailNode) {
            return this.tailNode.value;
        }
        return;
    }

    at(index) {
        let i = 0;
        let node = this.headNode;
        while (node) {
            if (i == index) {
                return node.value;
            }
            ++i;
            node = node.nextNode;
        }
        return;
    }

    pop() {
        if (this.headNode) {
            const node = this.headNode.value;
            if (this.headNode.nextNode) {
                this.headNode = this.headNode.nextNode;
            } else {
                this.headNode = null;
                this.tailNode = null;
            }
            return node;
        }
        return;
    }

    contains(value) {
        let node = this.headNode;
        while (node) {
            if (node.value == value) {
                return true;
            }
            node = node.nextNode;
        }
        return false;
    }

    findIndex(value) {
        let i = 0;
        let node = this.headNode;
        while (node) {
            if (node.value == value) {
                return i;
            }
            ++i;
            node = node.nextNode;
        }
        return -1;
    }

    toString() {
        let str = '';
        let node = this.headNode;
        while (node) {
            str += `( ${node.value} )`;
            node = node.nextNode;
            if (node) {
                str += ' -> ';
            }
        }
        return str;
    }
};

const ll = new LinkedList();

console.log('head:', ll.head());
console.log('tail:', ll.tail());


for (let i = -5; i < 2; ++i) {
    ll.append(i);
}

for (let i = 12; i < 20; ++i) {
    ll.preappend(i);
}


console.log('Head:', ll.head());
console.log('Tail:', ll.tail());

console.log(ll.toString());
console.log('Size: ', ll.size());

console.log('At (5): ', ll.at(5));
console.log('At (10): ', ll.at(10));

console.log('Pop: ', ll.pop());
console.log(ll.toString());
console.log('Pop: ', ll.pop());
console.log(ll.toString());

console.log('Contains (4):', ll.contains(4));
console.log('Contains (16):', ll.contains(16));

console.log('findIndex (-3):', ll.findIndex(-3));
console.log('findIndex (35):', ll.findIndex(35));

