let arr = [20,30,40];
arr.forEach(item => console.log(item));

arr = arr.map(item => item * 2);
console.log(arr);

let arr2 = [1,2,3,4,5];

let arr3 = arr2.filter(item => item % 2 == 0);
console.log(arr3);

let firstEven = arr2.find(item => item % 2 == 0);
console.log('firstEven ', firstEven);

let firstEvenIndex = arr2.findIndex(item => item % 2 == 0);
console.log('firstEvenIndex ', firstEvenIndex);

let allGtZero = arr2.every(item => item > 0);
console.log('allGtZero ', allGtZero);

let anyGtZero = arr2.some(item => item > 0);
console.log('anyGtZero ', anyGtZero);

let total = arr2.reduce(function(a,b) {
    console.log(`a ${a} b ${b}`);
    return a+b;
});
console.log('total ', total);

let arr4 = [2,3,4,5,1,0,-1];
let min = arr4.reduce(function(a,b) {
    /* if (a < b) {
        return a;
    } else {
        return b;
    } */
    return a < b ? a : b;
});
console.log('min ', min);