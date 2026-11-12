let arr = [1,2000,10,111,3];
arr.sort(); // string sort
console.log('arr ', arr);

/*
comparator
== 0
large > 0
small < 0
*/
arr.sort((a,b) => a-b);
console.log('arr ', arr);

let students = [
    {
        name : "Aung Aung",
        gender: "Male",
        age :12,
    },
    {
        name : "Mya Mya",
        gender: "Female",
        age :20,
    },
    {
        name : "Win Aung Lwin",
        gender: "Male",
        age :15,
    },
    {
        name : "Hla Hla",
        gender: "Female",
        age :12,
    },
    {
        name : "Khin Khin",
        gender: "Female",
        age :30,
    }
]
students.sort((a,b) => a.age - b.age);
console.log(students);

students.sort((a,b) => {
    return a.age == b.age ? a.name.localeCompare(b.name) : a.age - b.age;
})
console.log(students);