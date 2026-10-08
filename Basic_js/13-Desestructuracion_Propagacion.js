//Desestructuracion
//Facilita la declaracion de variables usando valores ya creados en objetos y arrays

arrays = [3,5, "Hola", "Jose"] 

let persona = {
    name:"Jose",
    age: 20,
    alias: "Bone"
}

//Sintaxis en Arrays
let [value0,value01,value02, value03,value04] = arrays
console.log(value0)
console.log(value01)
console.log(value02)
console.log(value03)
console.log(value04)

//Sintaxis con valores predeterminados
 let [value05,value06,value07, value08, value09 = 0] = arrays
console.log(value05)
console.log(value06)
console.log(value07)
console.log(value08)
console.log(value09)


//ignorar elementos

 let [value10,,, , value14 = 0] = arrays
console.log(value10)
console.log(value14)

//Sintaxis objetos
let { age,name,alias, email ="email@email.com"} = persona //En los arrays la declaracion de variables puede ser como gusta. 
// Pero en objetos la variable tiene que tener el nombre de la clave
console.log(name)
console.log(age)
console.log(alias)
console.log(email)

//Sintaxis para crear variables con nombres a gusto propi
let { age:edad,name:nombre,alias:ali, email:correo ="email@email.com"} = persona
console.log(nombre)
console.log(edad)
console.log(ali)
console.log(correo)


//objetos anidados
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

let {study:{name: nombreStudio}} = persona_3
console.log(nombreStudio)


//Propagacion (...)
//Lo que nos permite es hacer una copia y agregar valores al nuevo elemento
let myArray =[...arrays]

let myArray_2 = [...arrays,'Boanerges','Alvarado']

console.log(myArray)
console.log(myArray_2)

//Combinacion
let myArray_3 = [...arrays, ...myArray_2]
console.log(myArray_3)

//Sintaxis para objetos

let persona2 = {...persona, email: "Boanergesorellana7@gmail.com"}
console.log(persona2)



let {name:pNombre, age:pEdad, alias:pAlias, email:pEmail} = persona2
console.log(pNombre)