

//  -Prototipos y Herencias

//Prototipos
/*Todos los objetos tienen un prototipo que es lo que nos permite compartir entre ellos para crear herencias*/


let person = {
    name : "Jose",
    age: 20,
    greet(){
            console.log(`Hola soy ${this.name}`)
}
}


console.log(person.__proto__)
console.log(Object.getPrototypeOf(person))

person.sayAge = function(){
    console.log(`Tengo: ${this.age} anios`)
}

console.log(person)
person.sayAge()


// Herencia

let programmer = Object.create(person)

person.greet()
programmer.greet()  
programmer.sayAge()

programmer.language = "JavaScript"

console.log(programmer.language)




//  -Metodos estaticos y de instacia


function Person(name, age){
    this.name = name
    this.age = age
}

Person.prototype.greet = function() {      //Para crear instancias en una funcion se usa el metodo prototype
   console.log (`Hola soy ${this.name}`)
}


let newPerson = new Person("Jose", 20)


newPerson.greet()



//      -Metodos Avanzados

// assing

let person_core = {name:"Jose"}
let person_details = {age:20, alias:"Bone"}
let fullPerson = Object.assign(person_core, person_details) // Combinar dos objetos en uno solo

console.log(fullPerson)

// keys, values, entries

console.log(Object.keys(fullPerson))
console.log(Object.values(fullPerson))
console.log(Object.entries(fullPerson))


