 


 // Expresiones Regulares (Regex)



 //     -Sintaxis

 const regex = /abc/
  const regex_2 = RegExp("abc")
 const text = "Hola abcd JS"


 // TEST identifica coincidencias con true o false
 let res = regex.test(text)
 console.log(res)

 res = regex_2.test(text)   // Con test. Busca el valor dentro de un string
 console.log(res)


 const text_2 = "Mi edad es 20"
 const regex_3 = /\d/g
  const regex_4 = /[3-5]/

res = regex_3.test(text_2)
console.log(res)

res = regex_4.test(text_2)
console.log(res)




// REPLACE: reemplaza el texto con el patron que se le concede

const regex_5 = /JavaScript/

res = "Hola JavaScript".replace(regex_5, "JS")
console.log(res)


res = " Estoy contando numeros 4,5,3,3,5,3".replace(regex_3,"{numero}")
console.log(res)

textNumber = " Estoy contando numeros 4,5,3,3,5,3"

//  exec: retorna los detalles de la coincidencia

res = regex_3.exec(textNumber)
console.log(res)

while((match = regex_3.exec(textNumber)) !==null){
  console.log(match)
}