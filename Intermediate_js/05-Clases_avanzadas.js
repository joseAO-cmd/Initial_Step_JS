

class Person {
    constructor(name, age){
        this.name = name
        this.age = age
    }
    greet(){
        console.log(`Hola mi nombre es ${this.name}`)
    }
}

const person = new Person("Jose", 20)
person.greet()

person.sayAge = function() { console.log(`Hola tengo ${this.age}`)}

person.sayAge()



//      -Abstraccion


//Las clases abstractas se utilizan para que solo puedan ser heredadas y no instanciadas
class Animal {
    constructor (name){
        if(new.target === Animal){
            throw new Error("No se puede instanciar una clase abstracta")
            
        }
        this.name = name
    }

    makeSound(){
       throw new Error ("Este metodo tiene que ser implementado por la subclase")
    }
}

// const animal = new Animal("pou")



//      -Polimorfismo

class Cat extends Animal{
    makeSound(){
        console.log("Miau")
    }
}

class Dog extends Animal{
 makeSound(){
        console.log("Guau")
    }
}

const cat = new Cat("Bone's Cat")
console.log(cat)
cat.makeSound()


const dog = new Dog("Bone's Dog")
console.log(dog)
dog.makeSound()



//      -Mixins

const FlyMixin = {
    fly() {
        console.log(`${this.name} Esta volando`)
    }
}

class Bird extends Animal { }
class Dragon extends Animal{ }



Object.assign(Bird.prototype, FlyMixin) // Para poder usar los datos de una estructura en una clase se puede usar el assign
Object.assign(Dragon.prototype, FlyMixin)

const bird = new Bird("Pio")
const dragon = new Bird("Big")
console.log(bird.name)
console.log(dragon.name)
bird.fly()
dragon.fly()





//  -Patron Singleton

class Session {


    constructor(name){
        if(Session.instance){
            return Session.instance
        }
        this.name = name
        Session.instance = this //Todo lo que se guarde en this, se va a guardar en la variable instance
    }

}

const session1 = new Session("Jose")
const session2 = new Session()
const session3 = new Session("Boanerges")

console.log("Sesion iniciada por: "+ session1.name)
console.log("Sesion inciada por: "+ session2.name)//Lo que me pertime llamar el nombre ya creado sin volverlo a crear
console.log("Sesion inciada por: "+ session3.name)// No se puede cambiar el valor



//  -Symbol

const ID = Symbol("id") // Se utiliza para crear propiedades semi-privadas, y sus valores son unicos osea que no se puede repetir la clave

class User {
    constructor(name){
        this.name = name
        this[ID] = Math.random()
    }

    getID(){
        return this[ID]
    }

}

const user = new User("Jose")
console.log(user.name)
console.log(user.ID)
console.log(user[ID]) // Es semi-privada porque para acceder a ella se tiene que saber como se llama y colocarla mediante corchetes


user[ID] = 1234
console.log(user[ID])


console.log(user.getID())





//  -instanceof
class Car {}

const car = new Car()

console.log(car instanceof Car)// Para comprobar si una variable es una instancia de una clase



//  -create
const anotherCar = Object.create(Car.prototype)// Otra forma de crear instancias

console.log(anotherCar instanceof Car)



//  -Proxy
const myProxy = {   //Tienen una forma muy concreta de crearse para obtener lo que deseamos
    get(target, property){
        console.log(`Se accede a la propiedad: ${property}`) // Cada vez que alguien acceda a esta propiedad se nos va a avisar en consola
        return target[property]

    },
    set(target,property,value){
        if(property==="balance" && value<0){
            throw new Error("El saldo no puede ser negativo")
        }else{
            target[property] = value
        }

    }
}


class BankAccount {
    constructor (balance){
        this.balance = balance
    }
}

const account = new Proxy(new BankAccount(100), myProxy)
account.balance


account.balance = 50

console.log(account.balance)

account.balance = -10
console.log(account.balance)
