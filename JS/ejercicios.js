console.log("Cree un bucle for en JS que imprima cada nombre en esta lista. miLista = “velma”, “exploradora”, “jane”, “john”, “harry”");

miLista = ["velma", "exploradora", "jane", "john", "harry"]

for (let i = 0; i < miLista.length; i++) {
    console.log(miLista[i])
}

console.log("----------------------------------------------------------------------------------------------------------------------------------------------------------------------")
console.log("Cree un bucle while que recorra la misma lista y también imprima los nombres. Nota: Recuerda crear un contador para que el ciclo no sea infinito.")

let contador = 0;

while (contador<miLista.length) {
    console.log(miLista[contador],)
    contador++;
}

console.log("----------------------------------------------------------------------------------------------------------------------------------------------------------------------")
console.log("Cree una función de flecha que devuelva \"Hola mundo\"");

holaMundo = () =>{
    return "Hola Mundo"
}

console.log(holaMundo())