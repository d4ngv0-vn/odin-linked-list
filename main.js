import LinkedList from "./linkedList.js";

const ll = new LinkedList();

// console.log('Head:', ll.head());
// console.log('Tail:', ll.tail());


for (let i = -5; i < 2; ++i) {
    ll.append(i);
}

for (let i = 12; i < 20; ++i) {
    ll.preappend(i);
}

console.log(ll.toString());
ll.insertAt(ll.size(), 69, 48, 56);
console.log(ll.toString());
// ll.removeAt(2);
ll.removeAt(ll.size()-1);
console.log(ll.toString());
console.log(ll.tail());


// console.log('Head:', ll.head());
// console.log('Tail:', ll.tail());

// console.log(ll.toString());
// console.log('Size: ', ll.size());

// console.log('At (5): ', ll.at(5));
// console.log('At (10): ', ll.at(10));

// console.log('Pop: ', ll.pop());
// console.log(ll.toString());
// console.log('Pop: ', ll.pop());
// console.log(ll.toString());

// console.log('Contains (4):', ll.contains(4));
// console.log('Contains (16):', ll.contains(16));

// console.log('findIndex (-3):', ll.findIndex(-3));
// console.log('findIndex (35):', ll.findIndex(35));

