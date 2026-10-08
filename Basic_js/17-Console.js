

//log

console.log("Hola Mundo")


// error
console.error("Esto es un error", new Error("Conexion fallida"))


// warn
console.warn("Esto es un mensaje de advertencia.")

//info
console.info("Este es un mensaje de informacion adicional")

// table
let data = [
    {name: "Jose",age: 20},
    {name:"Juan",age: 22}
]

console.table(data)// Muestra los datos en formato de tabla


//Group

console.group("Usuario: ")
console.log("Nombre: Jose")
console.log("Age: 20")
console.groupEnd
//Mostrar datos en grupo



// time
console.time("Tiempo de ejecucion")
for(let i=0;i<10000;i++){

}

console.timeEnd("Tiempo de ejecucion")//Mostrar cuanto tiempo tarda en ejecutarse algo. Tienen que tener la misma informacion tanto
//time como timeEnd


// assert
//Mensaje de error si lo que evalua es falso

let age = 17
console.assert(age > 18,"El usuario debe ser mayor de edad.")


// count
console.count("Click")
console.count("Click")
console.countReset("Click")
console.count("Click")


//trace
function ejeA(){
    ejeB()
}
function ejeB(){
console.trace("Seguimiento de la ejecucion.")
}

ejeA()//Seguimiento de la ejecucion


// clear
console.clear()

