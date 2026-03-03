let vocales = "tonto tonta";
let contador = 0;

for (let i = 0; i < vocales.length ; i++){
        if (vocales[i] == "a" ||vocales[i] == "e" ||vocales[i] == "i" ||vocales[i] == "o" ||vocales[i] == "u" ){
            contador++

    }
}
    console.log("Tu palabra tiene: " + contador + " vocales.")