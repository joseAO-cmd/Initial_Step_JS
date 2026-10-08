

let persona = {
    name:"Jose",
    age: 20,
    alias: "Bone"
}

//Declaracion
class Persona{

    constructor(name, age, alias){
        this.name = name
        this.age = age
        this.alias = alias
    }
}

//sintaxis
let person = new Persona("Jose",20, "Bone")
console.log(person)
let person02 = new Persona("Boanerges",2,"Josesito")
console.log(person02)



//Valores por defecto
class DefaultPersona{

    constructor(name="Sin Nombre", age=0, alias="Sin alias"){
        this.name = name
        this.age = age
        this.alias = alias
    }
}

let person03 = new DefaultPersona(alias = "Jose",20)//No importa que se ponga el mismo que arriba, esto funciona como un array que el orden es por registrado y no por palabra
//Por eso aunque ponga alias, va cubrir la variable name
console.log(person03)

//Acceso a propiedades
console.log(person03.age)
console.log(person03["alias"])

person03.alias = "Bone"
console.log(person03.alias)


//Funciones en clases
class PersonaWithFuction{
    
    
    constructor(name="Sin Nombre", age=0, alias="Sin alias"){
        this.name = name
        this.age = age
        this.alias = alias
    }


     walk() {
        console.log("La persona camina")
    }//Funcion
}

let person04 = new PersonaWithFuction("Boanerges",20,"Bone")
person04.walk()




//Variables privadas
class PrivatePersona{

#bank //Se declara al inicio de la clase con #

      constructor(name="Sin Nombre", age=0, alias="Sin alias", bank ){
        this.name = name
        this.age = age
        this.alias = alias
        this.#bank = bank
      }


        pay(){
            this.#bank //Solo la clase puede ver esta variable
    }
}

let person05 = new PrivatePersona("Jose",20,"Bone", "ADFA332423332")
console.log(person05)//No podemos acceder, ni modificarla



// GETTER & SETTER
class GetSetPerson{

  #name
  #age
  #bank
  #alias

    constructor(name="Sin Nombre", age=0, alias="Sin alias", bank){
        this.#name = name
        this.#age = age
        this.#alias = alias
        this.#bank = bank
    }
    get name(){//Permite retornar los valores para poder verlos fuera de la clase, pero no modificarlos
        return this.#name
    }

    set bank(newBank){
        this.#bank = newBank
    }

}


let person06 = new GetSetPerson("Jose",20,"Josesito","DKFNS234122")

console.log(person06)
console.log(person06.name)//Ya me permite acceder solo al que le di permiso

person06.bank = "ASDEWA341231231"//Forma de modificar los valores declarados con set


