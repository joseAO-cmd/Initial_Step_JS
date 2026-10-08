

//                                          MANEJO DE APIs 

//  -APIs Restful (HTTP + URLs + JSON)


// Metodos HTTP

//  a. Get (Solicitar datos)
//  b. Post (Enviar datos) (Crear datos)
//  c. Put (Enviar datos) (Actualizar datos)
//  d. Delete (Eliminar datos)


//  Codigos de Respuestas (Respuestas del servidor medinate nomencaltura de 3 digitos)

//  a. 200 OK
//  b. 201 (OK y info de que se hizo)
//  c. 400 El cliente hizo algo mal
//  d. 404 No encontrado
//  e. 500 Error del servidor



//     -Consumir una API




//      1. GET

//  fetch 
// Con fetch se consumen las APIs creadas por el backend a traves de la estructura API. Para ello el backend tiene que 
// otorgar una URL y un JSON.

// Metodo mas simple de consumir una API

fetch("https://jsonplaceholder.typicode.com/posts")
.then(response => {
    return response.json() //transforma la respuesta a JSON

})
.then(data =>{  // Aqui se descodifica el JSON para mostrar todo lo que responde el servidor
    console.log(data)
})
.catch( error => { // Captura errores
    console.log("Error", error)
});



// Async/Await

async function getPost() {

    try{
            const response = await fetch("https://jsonplaceholder.typicode.com/posts")

    const data = await response.json()

    console.log(data)
    } catch(error){
        console.log("Error: ", error)
    }

    
}

getPost()




//      2.Solicitudes Post
// Crear nuevos datos

async function createPost() {

    try{

    const newPost = {
        userId: 1,
        title: "Este es el titulo de mi Post",
        body: "Este es el cuerpo de mi Post"
    }

     const response = await fetch("https://jsonplaceholder.typicode.com/posts" ,{
        method: "POST", //metodo para crear un post
        headers: {
            "Content-Type": "application/json" //El tipo de contenido que se va entregar
        },
        body: JSON.stringify(newPost) //Para crea un objeto creado en JavaScript a formato JSON
        // En el body va la informacion que queremos crear
     }) 

    const data = await response.json() // Se espera siempre la respuesta para verificar si a la hora de crear todo salio bien   

    console.log(data)
    } catch(error){
        console.log("Error: ", error)
    }

    
}

createPost()



//      Manejo de errores
fetch("https://jsonplaceholder.typicode.com/postsssss")
.then(response => {

    if(!response.ok){ // PAra que el programa entienda que cuando es un codigo de error entre al catch y no siga en el servidor
        throw new Error(" Status HTTP: " + response.status) 
    }
    return response.json() //transforma la respuesta a JSON

})
.then(data =>{  // Aqui se descodifica el JSON para mostrar todo lo que responde el servidor
    console.log(data)
})
.catch( error => { // Captura errores
    console.log("Error", error)
});




//         3. Metodos Adicionales (PATCH & OPTIONS)

//  -Patch (Actualizar parcialmente un dato)(Actualizar solo una porcion especifica)
async function partialPortionUpdate() {

    try{
     const response = await fetch("https://jsonplaceholder.typicode.com/posts/10" ,{ // el 10 es el identificador del dato que quiero actualizar
        method: "PATCH", // Patch para una actualizacion parcial
        headers: {
            "Content-Type": "application/json" 
        },
        body: JSON.stringify({title: "Este es el nuevo titulo de mi post"}) 
     }) 

    const data = await response.json() 

    console.log(data)
    } catch(error){
        console.log("Error: ", error)
    }
}

partialPortionUpdate()



// Autentificacion mediante API key

async function getWeather(city) {
    
const apiKey = "745630b8d5729bc0264b767b845707fe"
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}` // La q significa query


// codigo de Get
try{
    const response = await fetch(url)

    const data = await response.json()

    console.log(data)
    } catch(error){
        console.log("Error: ", error)
    }
}

getWeather("Madrid")




//          -Otros metodos de autentificacion y autorizacion
//  1.Bearer Tokens
//  2. JWT


//      -Versionado de APIs

// http://api.example.com/v1/resources
// http://api.example.com/v2/resources
//  Versionar el cambio de las APIs nos sirve para llevar un mejor control y no explote el sistema






//      -Otras APIs

async function getPokemon(pokemon) {
const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}` // La q significa query

// codigo de Get
try{
    const response = await fetch(url)
    const data = await response.json()
    console.log(`Habilidades de ${data.name}`) //Se puede navegar por cada uno de los elementos del JSON a traves del punto
   
    // Recorrer las habilidades que estan en un array a traves del forEach
    data.abilities.forEach(ability => {
        console.log(ability.ability.name)
    });

    } catch(error){
        console.log("Error: ", error)
    }
}

getPokemon("pikachu")

