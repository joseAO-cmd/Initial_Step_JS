

//Exportacion de datos de otros archivos

export function add(a,b){ //se coloca el export para que otros archivos puedan verlo
    return a+b
}

console.log(add(5,10))


//propiedades
 export const PI = 3.1416



//Clases
 export class Circulo{
    constructor(radio){
            this.radio = radio
  
    }
    area(){
       return Math.PI * Math.pow(this.radio, 2)
    }
    perimetro(){
        return this.radio * Math.PI * 2
    }


 }


 //Exportacion por defecto 
 export default function subs(a,b){//solo se puede exportar una cosa con el default, y solo se puede hacer con funciones o clases
    return a-b
 }