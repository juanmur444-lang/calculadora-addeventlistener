const pantalla = document.getElementById("resultado");

const numeros = document.querySelectorAll(".numero");
const operadores = document.querySelectorAll(".operador");

let reiniciar = false;

// revisa si el valor es un operador
function esOperador(valor){


return ["+","-","×","÷"].includes(valor);


}


function ultimoNumero(){


let texto = pantalla.value;

let partes = texto.split(/[+\-×÷]/);

return partes[partes.length - 1];


}

numeros.forEach(function(boton){


boton.addEventListener("click", function(){

    let valor = boton.textContent;

    if(reiniciar){

        pantalla.value = "0";
        reiniciar = false;

    }

    if(pantalla.value === "Error"){

        pantalla.value = "0";

    }

    // evita repetir puntos
    if(valor === "."){

        let actual = ultimoNumero();

        if(actual.includes(".")){

            return;

        }

        if(pantalla.value === "0"){

            pantalla.value = "0.";
            return;

        }

    }

    if(pantalla.value === "0" && valor !== "."){

        pantalla.value = valor;

    }else{

        pantalla.value += valor;

    }

});


});


operadores.forEach(function(boton){


boton.addEventListener("click", function(){

    let valor = boton.textContent;

    let texto = pantalla.value;

    let ultimoCaracter = texto.slice(-1);


    if(valor === "C"){

        pantalla.value = "0";
        return;

    }


    if(valor === "←"){

        if(texto.length === 1 || texto === "Error"){

            pantalla.value = "0";

        }else{

            pantalla.value = texto.slice(0,-1);

        }

        return;

    }


    
    if(valor === "%"){

        let partes = texto.split(/([+\-×÷])/);

        let ultimo = partes[partes.length - 1];

        if(ultimo === ""){

            return;

        }

        let porcentaje = Number(ultimo) / 100;

        partes[partes.length - 1] = porcentaje;

        pantalla.value = partes.join("");

        return;

    }


   
    if(valor === "="){

        if(esOperador(ultimoCaracter)){

            return;

        }

        try{

            let expresion = texto
            .replace(/×/g,"*")
            .replace(/÷/g,"/");

            let resultado = eval(expresion);

            if(!isFinite(resultado)){

                throw new Error();

            }

            pantalla.value = resultado;

            reiniciar = true;

            setTimeout(function(){

                pantalla.value = "0";

            },2500);

        }catch(error){

            pantalla.value = "Error";

            reiniciar = true;

        }

        return;

    }


    if(texto === "0"){

        alert("El formato usado no es válido!");
        return;

    }


    if(esOperador(ultimoCaracter)){

        return;

    }


    pantalla.value += valor;

});


});
