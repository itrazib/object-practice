const person = {
    name: 'Razib Das',
    age:25,
    height:'5 feet 6 inch',
    profession:'developer',
    salary:28000,
    'fav places':['bandarban', 'saintmartin', 'kuakata']
}




// using dot notation

person.salary = 300000;
console.log(person)
// console.log(person.salary)
const income = person.salary;
console.log(income);

// bracket properties
person['fav places'] = ['goa', 'maldives', 'nepal'];
person['age'] = 30;
console.log(person['name'])
console.log(person['age'])
console.log(person['fav places'])


// another ways
const full = 'name';
console.log(person[full])
person[full]='shila das';
console.log(person);