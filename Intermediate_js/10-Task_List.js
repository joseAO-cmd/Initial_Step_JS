
const text = document.getElementById("text")
const button = document.getElementById("button")
const list  = document.getElementById("list")




//Agregando datos a las listas
function addTask (){

    if(text.value === ""){
        return
    }
    else{
         const newElement = document.createElement("li")
    newElement.textContent = text.value

    list.appendChild(newElement)

    newElement.addEventListener("click", () =>{
        newElement.remove()
    })

    text.value = ""
    }

   
}

button.addEventListener("click", addTask)


text.addEventListener("keypress", (event) => {
    if(event.key === "Enter"){
        addTask()
    }
})

