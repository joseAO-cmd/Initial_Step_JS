
// La asincronia nos permite usar varios hilos del procesador, para que se puedan ejecutar multitareas





//                                              -CODIGO SINCRONO

console.log("Inicio")

for (let i = 0; i < 2000000000; i++) {

}

console.log("Fin")
// Cuando son procesos largos se nos dificulta hacer varias tareas a la vez en una codificacion sincrona





//                                      EVENT LOOP (Bucle de evento)
//Componentes del Event Loop:

//  a.Call Stack (Pilas de Ejecucion)
//  b.Web APIs (APIs del navegador) o Node.js; setTimeout()...
//  c.Task Queue (Cola de Tareas) y MicroTaskQueue


//Flujo del Event Loop:
//  1. Call Stack
//  2. Operaciones asincronas -> web APIs o Node.js
//  3. Operaciones terminan -> La cola de Task Queue o MicroTask Queue
//  4. Si Call Stack vacio -> Mueve las tareas del Task Queue o MicroTask Queue al Call Stack
//  5. El proceso se repite






//                                                  -CODIGO ASINCRONO

//  -CallBacks

console.log("Inicio")

setTimeout(() => {
    console.log("Esto se ejecuta despues de 2 segundos")
},
    2000               /*Segundos*/
)                   // setTimeOut ejecuta el proceso de una funcion

console.log("Fin")



//  -Problema: CallBack Hell
function stepOne(callBack) {
    setTimeout(() => {
        console.log("Paso 1 Completado")
        callBack()
    }, 1000);
}

function stepTwo(callBack) {
    setTimeout(() => {
        console.log("Paso 2 Completado")
        callBack()
    }, 1000);
}

function stepThree(callBack) {
    setTimeout(() => {
        console.log("Paso 3 Completado")
        callBack()
    }, 1000);
}


stepOne(() => {
    stepTwo(() => {
        stepThree(() => {
            console.log("Todos los pasos completados") //Se vuelve muy dificil de leer y es una mala practica de programacion
        })
    })
})



//  -Promesas

const promise = new Promise((resolve,reject) => {
    setTimeout(() => {
        const ok = false
        if(ok){
            resolve("Operacion exitosa")
        }
        else{
            reject("Se a producido un error")
        }
    }, 4000);
})

promise
.then(result => {    // Nos acabe diciendo que la operacion se hizo con exito
        console.log(result)
})
.catch(error => {   //Cuando falle se ejecutara el catch
        console.log(error)
})

console.log("Fin del programa")



// -Encadenamiento de promesas

function stepPromiseOne(){
    return new Promise(resolve =>{
        setTimeout(() => {
            console.log("Paso 1 con promesa completado")
            resolve()
        }, 1000);
    })
}

function stepPromiseTwo(){
    return new Promise(resolve =>{
        setTimeout(() => {
            console.log("Paso 2 con promesa completado")
            resolve()
            
        }, 1000);
    })
}

function stepPromiseThree(){
    return new Promise(resolve =>{
        setTimeout(() => {
            console.log("Paso 3 con promesa completado")
            resolve()
        }, 1000);
    })
}


stepPromiseOne().
then(stepPromiseTwo).
then(stepPromiseThree).
then(() =>{
    console.log("Todos los pasos con promesas completados")
})



//  -Async/Await

function wait(ms){
     return new Promise(resolve => setTimeout(resolve,ms));
}


async function process(){
    console.log("Inicio del proceso")

      await wait(5000)
        console.log("Proceso despues de 5 segundos")
       await wait(1000)
        console.log("Proceso despues de 1 segundos")
         await wait(2000)
        console.log("Proceso despues de 2 segundos") 

    console.log("Fin del proceso")
}


process()