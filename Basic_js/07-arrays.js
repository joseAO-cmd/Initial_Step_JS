//Declaracion

let arrays = []
let arrays_2 = new Array()

arrays = [3,5,3,2, "Hola", "Jose"] // Coloca el valor que indica
arrays_2 = new Array(3) //Genera el espacio que se indica
arrays_2[0]=5
arrays_2[1]="Hola"
arrays_2[2]=false

console.log (arrays)
 console.log(arrays_2)

 arrays = []
 arrays[0]=5
// arrays[1]="Hola"
arrays[2]=false
console.log(arrays)


//push y pop
arrays =[]
arrays.push(23)//Agregar valores
arrays.push("Jose")
arrays.push("Boanerges")

console.log(arrays.pop())//Quitar el ultimo valor

console.log(arrays)

console.log(arrays.shift())//Quitar el primer valor

arrays.unshift(23, "Boanerges")//Agregar al principio

console.log(arrays)

//lenght
console.log(arrays.length)//Size del array


//Clear
arrays =[]
console.log(arrays)


arrays.push("Jose")
arrays.push("Boanerges")
arrays.push("Jose")
arrays.push("Boanerges")
arrays.push("Jose")
arrays.push("Boanerges")

//slice
console.log(arrays)
console.log(arrays.slice(4,6))//Solo lo que elija


//splice
arrays = [1,2,3,4,5,6]
console.log(arrays)
let sp = arrays.splice(1,3) //elimina los elementos. 
// El primer numero es apartir de que indice se eliminan y el segundo cuantos se van a eliminar


console.log(arrays)
console.log(sp)

sp = arrays.splice(0,2, "Nueva entrada")
console.log(arrays)