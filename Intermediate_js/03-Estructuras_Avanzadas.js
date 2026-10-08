

                                                   //  ARRAYS AVANZADOS



//                                                  -Metodos Funcionales 

// forEach

let number = [1,2,3,4,5]

number.forEach(elementos => console.log(elementos)) //Podemos crear funciones accediendo a cada uno de los elementos con forEach



// map

let doubled = number.map(elementos => elementos * 2) //Crea un nuevo array apartir del anterior
console.log(doubled)

// filter

let evens = number.filter(elementos => elementos%2===0 ) // Filtrar segun una condicion y crea un nuevo array
console.log(evens)


// reduce
let sum = number.reduce((result, current) => result + current, 0) //reducir todo a un unico valor
console.log(sum)



//                                          -Manipulacion


// Flat

let nestedArray = [1,[2,[3,[4]]]]

let flatArray = nestedArray.flat(0)//Se va aplanando hasta convertirse en un solo array
console.log(flatArray)

flatArray = nestedArray.flat(1)
console.log(flatArray)

flatArray = nestedArray.flat(2)
console.log(flatArray)

flatArray = nestedArray.flat(3)
console.log(flatArray)


// flatMap

let phrases = ["Hello World", "Bye World"]// el flatMap se utiliza para recortar con una condicion
let recorte = phrases.flatMap(frase => frase.split(" "))// split es para recortar un string conforme a una condicion
console.log(recorte)



//                                              -Ordenacion


// sort

let unsorted = ["z","d","h","a","c"]
let sorted = unsorted.sort()//Compara los string para organizarlos alfabeticamente
console.log(sorted)

unsorted =[1,5,3,8,2,9,10]
sorted = unsorted.sort((a,b)=> a - b) //Asi es la forma de organizar numeros

console.log(sorted)



// reverse

sorted.reverse() // Organizarlo al reves
console.log(sorted)




//                                          -Busqueda

// includes
console.log(sorted.includes(3))
console.log(sorted.includes(4))



//  find
let firtsEven = sorted.find(elementos => elementos%2 === 0) // Muestra el primer elemento que cumple con la condicion
console.log(firtsEven)


// findIndex

let indexEven = sorted.findIndex(elementos => elementos%2 === 0)// Muestra el indice del elemento que cumple con la condicion
console.log(indexEven)





                                            // SETS AVANZADOS

//                                         -Operaciones


// Eliminacion de duplicados

const numberArrays = [1,2,2,3,4,3,4,5,5,6]
const modifySets = [...new Set(numberArrays)]//Utilizar el set y convertilo de una vez a un array de nuevo

console.log(modifySets)


// Union

const setA = new Set([1,2,3])
const setB = new Set([1,3,4,5])
const union = new Set([...setA, ...setB]) //Combinacion de dos Sets en uno solo
console.log(union)


// interseccion

const interseccion = new Set([...setA].filter(elementos => setB.has(elementos))) //Utilizar filtros con sets para una combinacion
console.log(interseccion)


//Diferencia

const difference = new Set([...setA].filter(elementos => !setB.has(elementos)))//Fitros con negacion
console.log(difference)



//                                      -Iteracion

//forEach

setA.forEach(elementos => console.log(elementos))







//                                      MAPS AVANZADOS

// iteracion
let newMap = ([
    ["name", "Jose"],
    ["age", 20],
    ["email", "bonaerges5orellana@gmail.com"]

])


newMap.forEach((value,key)=> console.log(`${key}: ${value}`))



//  -Conversion

// Mapa a Array

const ArraytoMap = Array.from(newMap)
console.log(ArraytoMap)


// Mapa a Objeto

const objectToMap = Object.fromEntries(newMap)
console.log(objectToMap)


// Objeto a Mapa

const MaptoObject = new Map([Object.entries(objectToMap)])
console.log(MaptoObject)