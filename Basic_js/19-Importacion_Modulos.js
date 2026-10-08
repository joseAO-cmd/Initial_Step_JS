

//Importar datos de cualquier archivo

import  { add, Circulo, PI, } from "./18-Exportacion_Modulo.js";


import resta from './18-Exportacion_Modulo.js'; //Llamamos directamente, es decir que no se nombra tal cual esta en el otro fichero



console.log(add(5,10))


//Propiedades
console.log(PI)




// por defecto
console.log(resta(10,5))



//Clases
let circulo = new Circulo(5)
    console.log(circulo.radio)
    console.log(circulo.area())
     console.log(circulo.perimetro())


   