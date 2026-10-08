//if, else, else if

let age = 20
let band = null

if(!age=="20"){
    band=true
}
else if(age ===20){
    band=true
}else{
    band=false
}

console.log(band)


//Operadores ternarios

const res= age ==20 ? `La edad es ${age}`: "La edad es distinta" 
console.log(res)


//Switch
let day = 3
let dayName

switch(day){
    case 0: dayName ="Lunes"
    break

    case 1: dayName ="Martes"
    break

    case 2: dayName ="Miercoles"
    break

    case 3: dayName ="Jueves"
    break

    case 4: dayName ="Viernes"
    break

    case 5: dayName ="Sabado"
    break

    case 6: dayName ="Domingo"
    break

    default: dayName="No existe"
    break
    }

    console.log(dayName)
    