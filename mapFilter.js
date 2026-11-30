let students = [
    {
        name: 'Maung Maung',
        age: 22,
        city: 'Ygn'
    },
    {
        name: 'Buu Thee',
        age: 20,
        city: 'Mdy'
    },
    {
        name: 'Hla Hla',
        age: 23,
        city: 'Mdy'
    },
    {
        name: 'Myo Gyi',
        age: 20,
        city: 'Ygn'
    }
];

function map(arr, fn)
{
    return arr.reduce((result, item) => [...result, fn(item)], []);
}

let result = map(students, (student) => student.name);
console.log(result);

function filter(arr, fn)
{
    return arr.reduce((result, item) => fn(item) ? [...result, item] : result, []);
}
result = filter(students, (student) => student.city === 'Ygn');
console.log(result);