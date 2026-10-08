

//Declaracion
let mySet = new Set()


//Inicializacion
mySet = new Set(["Jose", 20, true])

console.log(mySet)

//Metodos Comunes

mySet.add("Probando Sets")// Agregar elementos
console.log(mySet)

mySet.delete(20)// Eliminar elementos por  nombre
console.log(mySet)

console.log(mySet.delete("Jose"))// Devuelve un booleano para saber si o no se elimino

//has
console.log(mySet.has("Jose"))//Verifica si existe o no un dato
console.log(mySet.has(true))

//size
console.log(mySet.size)

////Convertir de sets a arrays
let myArray = Array.from(mySet)

console.log(myArray)

mySet = new Set(myArray)
console.log(mySet)


//La diferencia de los Sets es que no se puede agregar duplicados como en los Arrays
mySet.add("Boanerges")
mySet.add("Boanerges")
mySet.add("Boanerges")
mySet.add("Boanerges")
mySet.add("boanerges")
console.log(mySet)


