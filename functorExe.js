let maybe = (value) => ({
    valueOf: () => value,
    map: (fn) => value?  maybe(fn(value)) : maybe(value)
})

let employes = {
    1: {
        name: 'Jhon'
    },
    2: {
        name: 'Smith',
        supervisor: 1
    },
    3: {
        name: 'Max',
        supervisor: 2
    }
}

function getSupervisor(empId)
{
    let emp = employes[empId];
    if (emp)
    {
        let supervisor = emp.supervisor;
        if (supervisor)
        {
            return employes[supervisor].name;
        }
    }
}

console.log(getSupervisor(2));
console.log(getSupervisor(3));
console.log(getSupervisor(1));

function getSupervisor2(empId)
{
    return maybe(empId)
            .map(empId => employes[empId])
            .map(emp => emp.supervisor)
            .map(supervisorId => employes[supervisorId])
            .map(supervisor => supervisor.name)
}

console.log(getSupervisor2(2).valueOf());
console.log(getSupervisor2(3).valueOf());
console.log(getSupervisor2(1).valueOf());
console.log(getSupervisor2(4).valueOf());