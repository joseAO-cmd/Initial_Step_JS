
//Declaracion
let mapas = new Map()
console.log(mapas)

//Inicializacion
mapas = new Map([
    ["Name", "Jose"],
    ["Age", 20],
    ["Email","boanerges5orellana@gmail.com"]
])//Los mapas se declara una llave para cada datos separandolo por comas y se colocan entre corchetes

console.log(mapas)

//Metodos y Propiedades

//set
mapas.set("alias","Bone")// Agregar elementos
console.log(mapas)

mapas.set("Name","Boanerges")//Se puede cambiar el valor a traves de su clave
console.log(mapas)

//get
console.log(mapas.get("Email"))//Regresa valores a traves de su clave


//has
console.log(mapas.has("email"))//Para comprobar si una clave existe

//delete
mapas.delete("Age")
console.log(mapas)



console.log(mapas.keys())//Devuelve las llaves
console.log(mapas.values())//Devuelve los valores
console.log(mapas.size) //Devuelve el espacio del mapa
console.log(mapas.entries())//Trae todo el mapa


//clear
mapas.clear()
console.log(mapas)

