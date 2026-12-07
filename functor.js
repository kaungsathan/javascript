let container = (value) => ({
    valueOf: () => value,
    map: (fn) => container(fn(value))
});

let box = container;

console.log(box(5).map(x => x + 1).valueOf());

function appendHi(value)
{
    return value + " Hi";
}
function toUpper(value)
{
    return value.toUpperCase();
}

let maybe = (value) => ({
    valueOf: () => value,
    map: (fn) => value == null ? maybe(null) : maybe(fn(value))
});

let result = maybe(null).map(toUpper).map(appendHi).valueOf();
console.log(result);