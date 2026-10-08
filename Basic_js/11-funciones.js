

//Declaracion y llamada de las funciones

function primeraFuncion(){
    console.log("Hola a mi primera funcion")
}

primeraFuncion()


//Con parametros

function conParametros(name){
    console.log(`Hola ${name}`)
}

conParametros("Jose")


//Funciones anonimas
const nombre = function(name){
    console.log(`Hola ${name}`)
}//Declaracion sin nombres pero igualandola a una variable

nombre("Boanerges")


//Arrow functions
const Arrow = (name) => console.log(`Hola ${name}`)//Funcion para declarar mas rapido

Arrow("Alvarado")


//Parametros
function sum(a=0,b=0){
    console.log(a+b)
}
sum(10,2)
sum(b=3)
sum(5)


//Retorno de valores
function mult(a,b){
    return a*b
}

console.log(mult(5,3))


//Funciones anidadas

function externa(){
    console.log("Funcion externa")
    function interna(){
        console.log("Funcion interna")
    }
    interna()//No pueden ser llamadas las dos al main. Ya que la funcion interna solo la reconoce la funcion externa
}

externa()


//Funciones de orden superior
function applyFunc(func, name){
    func(name)

}

applyFunc(Arrow, "Funcion de orden superior")//Llamar a funciones a traves de funciones


//ForEach
arrays =[1,2,3,4]
mapas = new Map([
    ["Name", "Jose"],
    ["Age", 20],
    ["Email","boanerges5orellana@gmail.com"]
])
mySet = new Set(["Jose", 20, true])


 arrays.forEach((valor)=>console.log(valor))//Forma simplificada. Usando Arrow Function

 arrays.forEach(function (valor){
    console.log(valor)
 })//Forma extensa


mySet.forEach((valor)=>console.log(valor))
mapas.forEach((valor)=>console.log(valor))