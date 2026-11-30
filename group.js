let students = [
    {
        name: 'Maung Maung',
        age: 20,
        city: 'Ygn'
    },
    {
        name: 'Buu Thee',
        age: 20,
        city: 'Mdy'
    },
    {
        name: 'Hla Hla',
        age: 20,
        city: 'Mdy'
    },
    {
        name: 'Myo Gyi',
        age: 20,
        city: 'Ygn'
    }
];
/*
{
    Ygn: [],
    Mdy: []
}
*/

function groupBy(arr)
{
    let group = {};
    for(const student of arr)
    {
        if(!group[student.city])
        {
            group[student.city] = [student];
        }
        else
        {
            group[student.city].push(student);
        }
    }
    return group;
}

let result = groupBy(students);
console.log(result);

let groupBy2 = (arr) => arr.reduce((group, student) => {
    if(!group[student.city])
    {
        group[student.city] = [student];
    }
    else
    {
        group[student.city].push(student);
    }
    return group;
},{});

console.log('groupBy2');
console.log(groupBy2(students));