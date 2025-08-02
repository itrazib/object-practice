const college = {
    name: 'Sristy college of Tangail',
    class:['11', '12'],
    groups: ['science', 'commerce', 'humanities'],
    unique: {
        name:'Razib Das',
        color:'blue',
        result: {
            cgpa: 3,
            places:['saintmartin', 'cox bazar', 'kuakata']
        }
    }
}

console.log(college)
college.unique.name = 'shila das'
console.log(college.unique.name)

college.unique.result.places[1] = 'sajek';
console.log(college.unique.result.places[1])

// delete property

delete college.class;
console.log(college)