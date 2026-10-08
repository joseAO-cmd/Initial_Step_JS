
//Ciudadanos de primera clase. Es la potencia que pueden llegar a tener las funciones
const greet = function (name){
    console.log(`Hola, ${name}`)
}

//
function processGreeting(greetFuction, name){
    greetFuction(name)
}

//
function returnGreeting(){
    return greet
}
const greet_2 = returnGreeting()

//
greet ("Jose")
processGreeting(greet,"Boanerges")
greet_2("Jose Boanerges")





                                        // Arrow Functions Avanzadas

    // -Retorno IMplicito
const multiplicacion = (a,b)=> a * b    //Hacer un mini return sin necesidad de tanto codigo
console.log(multiplicacion(5,3))

    // -this lexico
const handler = {
    name: "Jose",
    greeting: function(){
        console.log(`Hola, ${this.name}`)//El this se utiliza para utilizar los datos dentro de un objeto
    },
    arrowGreeting: ()=> console.log(`Hola, ${this.name}`)//En las arrows el this crea su propio contexto, 
                                                        // por lo que no puede usar datos del objeto
}    

handler.greeting()
handler.arrowGreeting();






                                // IIFE (Inmediatly Invoke Function Expression)

//  -IIFE clasico
(function() {
    console.log("IIFE clasico")
})();
/*Los IIFE clasicos toman contexto del codigo que se esta ejecutando, por lo que para ejecutarlo de manera independiente
hay que separar el codigo que tenemos con un ; del IIFE*/


// -IIFE arrowFunction
(() => {
    console.log("IIFE con arrow functions")
})()







                                            //Parametros Rest (...)
//Crea arrays automaticamente

function sum(...numbers){
    let res =0
    for(let value of numbers){
        res +=value
    }
    return res
}

console.log(sum(1,2,3,4,5))
console.log(sum(10,15))





                                                //Operador Spread (...)
//Lo que hace es dividir un array a variables independientes. Solo utiliza los que sean necesarios, pero si
// se colocan menos da error, tiene que ser igual o mas de los necesarios

let number = [1,2,3,4,5]

function sumWithSpread(a,b,c){
    console.log(a+b+c)
}

sumWithSpread(1,2,3)
sumWithSpread(...number)







                                                //Closures
function createCount(){
    let counter = 0
    return function (){
        counter ++
        console.log("Contador: "+ counter)
    }

}

   const count = createCount()
   count()
   count()
   count()
   count()
//Los datos de la variable editada se mantienen cuando se retorna










                                                //Recursividad

function factorial(n) {
    if(n<=1){
         return 1
    }
    return n * factorial(n-1)
}

console.log(factorial(5))




                                                //FUNCIONES PARCIALES
function partialSum(a){
    return function(b,c){
        return sum(a,b,c)
    }
}
const sumWhit = partialSum(4)

console.log(sumWhit(2,3))
console.log(sumWhit(1,2))
//Hay una parte de la funcion que nunca cambia y otras que si





                                            //Currying
function currySum(a){
    return function(b){
        return function(c){
            return function(d){
            return sum(a,b,c,d)
            }
        }
    }
}

const sumAB = currySum(1)(2)
const sumC = sumAB(3)

console.log(sumC(4))
console.log(sumAB(4)(5))
//Descomponer funciones por paramentros uno por uno







                                            //CALLBACKS
function processData(data, callback){
    const res =   sum(...data)
    callback(res)
}

function processResult(result){
    console.log(result)
}

function processResult_2(result){
    console.log("Mi resultado es: "+ result)
}

processData([1,2,3], processResult) //Acceder a una funcion a partir de otra funcion
processData([1,2,3], processResult_2)
