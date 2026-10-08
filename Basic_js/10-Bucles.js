

//for
for (let i=0; i<5; i++){
    console.log(`Hola ${i+1}`)
}

const number =[1,2,3,4,5]

for(let i=0;i<number.length;i++){   //Esto lo podemos simplificar con el for of que posteriormente veremos
    console.log(number[i])
}


//while
let i=0
while(i<number.length){
    console.log(number[i])
    i++
}

//do while
let x=6
do{
console.log("Hola")
x++
}while(x<number.length)




// for of

mapas = new Map([
    ["Name", "Jose"],
    ["Age", 20],
    ["Email","boanerges5orellana@gmail.com"]
])
mySet = new Set(["Jose", 20, true])
arrays = [3,5,3,2, "Hola", "Jose"]



//Facilita realizar el bucle for para estructuras con datos mayores a uno
for (let valor of mapas){
    console.log(valor)
}

for (let valor of mySet){
    console.log(valor)
}

for (let valor of arrays){
    console.log(valor)
}



//Buenas practicas de bucles

// break y continue

for(let i = 0; i<5; i++){
    if(i==3){
        continue//Continua sin ejecutar el valor
    }
    else if (i==4){
        break//Rompe el bucle
    }
    console.log(i)
}


console.log("")
//secuencia de fibonacci
let fb = 1
let j =0
let p =0
for(let i=0;i<10; i++){
    if(i<1){
        console.log(i)
    }else
     {

        console.log(fb)
        p = fb + j
        j = fb
        fb = p
         }
}

