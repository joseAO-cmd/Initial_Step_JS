//Todo lo que no es un dato primitivo es un objeto

//Declaracion
let persona = {
    name:"Jose",
    age: 20,
    alias: "Bone"
}// Es lo mismo que una estructura en C++


//Acceso a propiedades

//Mediante punto
console.log(persona.name)

//Mediante corchetes
console.log(persona["name"])

//Modificacion
persona.name = "Boanerges"

console.log(persona.name)

//Eliminacion de propiedades
delete persona.age
console.log(persona)

//Agregar propiedad
persona.email = "boanerges5orellana@gmail.com"
console.log(persona)

//Metodos (funciones)
let persona_2 ={
     name:"Jose",
    age: 20,
    alias: "Bone",
    walk: function(){
        console.log("LA persona camina")
    }
}

persona_2.walk()


//Anidacion de objetos
let persona_3={
    name:"Jose",
    age: 20,
    alias: "Bone",
    walk: function(){
        console.log("LA persona camina")
    },
    study:{
        name:"Ciencias de la Computacion",
        age:3,
        studies: function(){
            console.log(`La persona estudia ${this.name}`) //Para acceder a las otras propiedades dentro del mismo objeto se usa el THIS
        } 
    }
}

console.log(persona_3)
persona_3.study.studies()


//Igualdad de Objetos
let persona_4 = {
    name:"Jose",
    age: 20,
    alias: "Bone"
}


console.log(persona == persona_4)
//Los objetos no se guardan por referencia si no por lugar de memoria por lo que JavaScript no mira igual los objetos
console.log(persona.alias == persona_4.alias )
//Aqui si encuentra que son iguales por que ya los guarda por referencia


//Iteracion
for (let key in persona_4){
    console.log(key +": "+ persona_4[key])
}// Ya no se entra al for con un of por que lo que se busca es que retorne las llaves,
//  y mediante los corchetes podemos entrar a esas valores de las llaves


//Funciones como Objetos
function Persona(name, age){
    this.name = name
    this.age = age
}//Es a lo que comunmente le llamamos constructor pero en este caso es basica.
//Por lo que no es una buena practica ya que para eso estan las clases

let persona_5 = new Persona("Jose",20)
console.log(persona_5)
console.log(persona_5.name)