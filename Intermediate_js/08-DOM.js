
// DOM (Document Object Model)

//          console.log(document)

//  -Estructura del DOM

// Manejo del DOM

//  1.Seleccion de Elementos

//  Metodos Basicos (Selector HTML)
const myElementById = document.getElementById("id") //la variable document. Es el propio DOM
// retorna el elemento unico con esta referencia

const myElementsByClass = document.getElementsByClassName("class")// retorna conforme al nombre de la clase de los elementos

const myElementsByTag = document.getElementsByTagName("tag")// Es una eleccion mediante una etiqueta creando un mapa




//  Metodos Modernos (Selector CSS)
const myElementByQuery = document.querySelector(".paragraph") // Mediante una seleccion mas avanzada a traves de un query
// retorna un unico elemento

const myElementsByQuery = document.querySelectorAll(".paragraph") // retorna todos los elementos que cumplan con la condicion



//  -Manipulacion de elementos
const title = document.getElementById("title")
title.textContent = "Hola JavaScript"   // Si logro obtener el valor con ese id, puedo modificarlo desde ele mismo JS

const container = document.querySelector(".container")
container.innerHTML ="<p>Esto es un nuevo parrafo</p>" // Cambia el objeto del HTML ya sea botones, barras de busqueda, y todo lo que pueda estar en el container



//  -Modificacion de Atributos
//Obtencion del atributo
const link = document.querySelector("a") // Para devolver enlances, referencia a <a></a>
const url = link.getAttribute("href")

//Establecimiento del atributo
link.setAttribute("href","http://www.example.com")// poder modificar el atributo HTML desde codigo

//Comprobacion de atributos
const hasTarget = link.hasAttribute("target") // Comprobar si existe o no un atributo

//Eliminacion de atributos
link.removeAttribute("target") //Eliminar un atributo




//  -Interaccion con clases CSS
const box = document.querySelector(".box")
box.classList.add("Selected")// Crear una nueva clase en CSS
box.classList.remove("Selected")// Eliminar una clase en CSS
box.classList.toggle("Selected")// Si no existe la crea, si ya existe la elimina. Es para hacer un cambio de estado


const button = document.querySelector("button")
button.style.backgroundColor = "blue" //Tambien podemos cambiar los estilos CSS
button.style.color = "yellow"
button.style.padding = "10px"




//  -Creacion y Eliminacion de Elementos
//Creacion
const newParagraph = document.createElement("p")
newParagraph.textContent = "Creando un nuevo parrafo desde JS"
newParagraph.padding = "8px"

container.appendChild(newParagraph)// Creando un nuevo parrafo y metiendolo al container que habiamos creado antes

const itemsList = document.querySelector("ul")
const newItem = document.createElement("li")
newItem.textContent = "Nuevo elemento en la lista"

// Insercion en lugares concretos
const secondItem = itemsList.children[1]
secondItem.insertBefore(newItem,secondItem) // Insertar un nuevo elemento antes del elemento que ya existe

itemsList.append(newItem)//agregarlo al final del listado
itemsList.prepend(newItem)// agregarlo al inicio
secondItem.before(newItem)// Agregar antes que el hijo que existe
secondItem.after(newItem) // Agregarlo despues del hijo que existe


//Eliminacion de elementos
newParagraph.remove() // Eliminar un elemento


//Eliminacion tradicional
const parent = newParagraph.parentElement
parent.removeChild(newParagraph) // Reemplaza como padre al actual y lo elimina como un hijo



// Elementos del DOM

function showMessage(){
    alert("Clic!")
}

const sendButton = document.querySelector("#send")
sendButton.addEventListener("click", showMessage) // agregar acciones cuando se haga alguna accion

sendButton.addEventListener("click", () => {
    alert("Clic con una arrowFunction! ")
    
})



// Eventos comunes
document.addEventListener("DOMContentLoader", () => {
    console.log(" El DOM esta cargado") // Para verificar si se cargo el DOM
})


sendButton.addEventListener("mouseenter", () => {
    sendButton.style.backgroundColor = "green" // modificar cuando el mouse haga interaccion con el elemento
})

sendButton.addEventListener("mouseleave", () => {
    sendButton.style.backgroundColor = "blue"
})



const form = document.addEventListener("form")
form.addEventListener("submit", (event) => { // Nos permite modificar la forma en la que interactuamos con el form
    //codigo
})




// El DOM es la representacion en forma deArbol de los elementos


