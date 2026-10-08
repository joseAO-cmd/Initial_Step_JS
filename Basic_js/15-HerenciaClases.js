


//Herencia de clases
class Animal{

    constructor(name){
        this.name = name
    }

    sound(){
        console.log("El animal genera un sonido generico")
    }
}



//Sintaxis de Herencia
class Dog extends Animal{

    sound(){// Asi de facil se sobre escribe una funcion que ya existia en la clase madre
        console.log("El perro ladra")

    }

    run(){
        console.log("El perro corre")
    }
}


class Fish extends Animal{

    constructor(name,size){//El parametro name ya esta en clase animal, por lo que para llamarla se usa super 
        super(name)// Llamamos el parametro que esta en el constructor de Animal, ya que es nuestra superclase
        this.size = size
    }

    swim(){
        console.log("El pez nada")
    }
}


//Para crear una variable con la clase heredada se debe cumplir los parametros de la clase
// que se esta heredando en este caso nombre
let myDog = new Dog("Ponky")
myDog.run()
myDog.sound()


let myFish = new Fish("Pecesito","20 cm")
myFish.swim()
myFish.sound()




//Metodos estaticos
class MAthOperations{

    static sum(a,b){//El static nos permite usar la clase sin instanciarla en una variable antes
        return a+b
    }
}

console.log(MAthOperations.sum(10,5))// Nos permite acceder mas rapidamente, pero cada vez que accedamos es una instancia unica
//Es decir que no se guarda en nada

