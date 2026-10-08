
//Concatenacion
let name = "Jose"
let greeting = "Hola, " + name +'!'

console.log(greeting)

//Longitud
console.log(greeting.length)

//Acceso a caracteres
console.log(greeting[10] + greeting[0])

//Metodos comunes
console.log(greeting.toUpperCase()) //Convertir a mayusculas
console.log(greeting.toLowerCase()) //convertir a minusculas
console.log(greeting.indexOf("Jose"))//Indice en el que inicia la palabra
console.log(greeting.includes("Hola"))
console.log(greeting.includes("Boanerges"))//Revisa si esta en la frase
console.log(greeting.slice(0,8))//Imprime solo algunas partes
console.log(greeting.replace("Hola","Como estas"))//Transforma una por otra solo si existe la primera
console.log(greeting.replace("Boanerges","Holas"))



//USO DE ``

//template literals (plantillas literales)
let message = `Hola, es mi
prueba en JavaScript`//Se puede crear un texto en varias lineas    
console.log(message)

//Interpolacion de variables
let email = "boanerges5orellana@gmail.com"

console.log(`Hola, ${name}!, tu email es ${email}`)


console.log(greeting.replace(" ","-"))

console.log(greeting.length == name.length)

