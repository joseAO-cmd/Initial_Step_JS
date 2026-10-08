

//Excepciones
let myObject
//tratamiento de errores
    //try-catch

try {   //Intenta ejecutar el programa y si hay errores pasa al catch
    console.log(myObject.email)
    console.log("Finaliza sin errores")
} 

    catch (error) {//El catch en una buena practica se declara la variable, y esta captura el error
    console.log("Se a producido errores!: ",error.message)
    
}  

    //finally
try {   
    console.log(myObject.email)
    console.log("Finaliza sin errores")
} 
// Si no saltamos el catch el programa tambien va fallar
    catch (error) {
    console.log("Se a producido errores!: ",error.message)
    
}  
    finally{//Pase lo que pase en el programa el finally se va ejecutar siempre
        console.log("Codigo se ejecuta siempre")
    }


//Lanzamiento de errores
function sumaEnteros(a,b){

    if(typeof a !== "number" || typeof b !== "number"){
        throw new TypeError("Esta funcion solo suma numeros");// el throw nos sirve para crear nuestros propios errores
    }

  if(!(Number.isInteger(a)) || !(Number.isInteger(b))){
    throw new Error("Esta funcion solo suma numeros enteros");
  }
  if(a == 0 || b == 0){
    throw new SumZeroIntegerError("No puede ser cero", a, b);
    
  }
    return a + b
}

try{
    console.log(sumaEnteros(5,10))
    console.log(sumaEnteros("5",10))
    console.log(sumaEnteros(5.5,10))

}    catch(error){
    console.log("Se a producido un error!: ", error.message)
}


//Capturar diferentes tipos de errores
try{
    console.log(sumaEnteros(5,10))
    console.log(sumaEnteros("5",10))
     console.log(sumaEnteros(5.5,10))

}    catch(error){
    if(error instanceof TypeError){
        console.log("Se a producido un error de tipo: ", error.message)
    }else{
         console.log("Se a producido un error!: ", error.message)
    }

}


// Crear excepciones personalizadas
class SumZeroIntegerError extends Error{// Una clase para nuestro propio error
    constructor(message,a,b){
        super(message)
        this.a =a
        this.b = b
    }
    printsuma(){
        console.log(this.a, " + ", this.b)
    }
}

//Intentamos ejecutar nuestro propio error
try{
  console.log(sumaEnteros(0,12))

}    catch(error){
        console.log("Se a producido un error personalizado: ", error.message)
        error.printsuma() //Podemos llamar la funcion que esta en nuestra clase personalizada de errores
}