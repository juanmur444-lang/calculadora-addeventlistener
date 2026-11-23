const pantalla = document.getElementById("resultado");

const numeros = document.querySelectorAll(".numero");
const operadores = document.querySelectorAll(".operador");

const OPERADORES = ["+", "-", "×", "÷"];

let memoria = 0;

// true justo después de un resultado: el siguiente número empieza una cuenta nueva
let reiniciar = false;


// ---------- utilidades ----------

function esOperador(valor) {
    return OPERADORES.includes(valor);
}

function ultimoCaracter() {
    return pantalla.value.slice(-1);
}

// devuelve el último número escrito, por ejemplo en "12+3.5" devuelve "3.5"
function ultimoNumero() {
    const partes = pantalla.value.split(/[+\-×÷()]/);
    return partes[partes.length - 1];
}

// reemplaza el último número de la pantalla por otro valor
function reemplazarUltimoNumero(nuevo) {
    const texto = pantalla.value;
    const ultimo = ultimoNumero();
    pantalla.value = texto.slice(0, texto.length - ultimo.length) + nuevo;
}

// redondea para evitar resultados como 0.1 + 0.2 = 0.30000000000000004
function redondear(numero) {
    return Math.round(numero * 1e10) / 1e10;
}

function mostrarError() {
    pantalla.value = "Error";
    reiniciar = true;
}


// ---------- cálculo sin eval ----------
// Convierte el texto en una lista de piezas (números, operadores y paréntesis)
// y lo resuelve respetando la jerarquía: primero ( ), luego × ÷ y al final + -

function separarPiezas(texto) {
    const piezas = texto.match(/\d+\.?\d*|\.\d+|[+\-×÷()]/g) || [];
    return piezas;
}

function calcular(texto) {
    const piezas = separarPiezas(texto);
    let posicion = 0;

    function siguiente() {
        return piezas[posicion];
    }

    // suma y resta
    function expresion() {
        let valor = termino();
        while (siguiente() === "+" || siguiente() === "-") {
            const operador = piezas[posicion++];
            const derecha = termino();
            valor = operador === "+" ? valor + derecha : valor - derecha;
        }
        return valor;
    }

    // multiplicación y división
    function termino() {
        let valor = factor();
        while (siguiente() === "×" || siguiente() === "÷") {
            const operador = piezas[posicion++];
            const derecha = factor();
            if (operador === "÷" && derecha === 0) {
                throw new Error("División por cero");
            }
            valor = operador === "×" ? valor * derecha : valor / derecha;
        }
        return valor;
    }

    // números, paréntesis y signo negativo
    function factor() {
        const pieza = piezas[posicion++];

        if (pieza === "-") {
            return -factor();
        }

        if (pieza === "(") {
            const valor = expresion();
            if (piezas[posicion++] !== ")") {
                throw new Error("Falta cerrar un paréntesis");
            }
            return valor;
        }

        const numero = Number(pieza);
        if (pieza === undefined || isNaN(numero)) {
            throw new Error("Operación incompleta");
        }
        return numero;
    }

    const resultado = expresion();

    if (posicion < piezas.length || !isFinite(resultado)) {
        throw new Error("Operación no válida");
    }

    return redondear(resultado);
}


// ---------- botones de números ----------

numeros.forEach(function (boton) {

    boton.addEventListener("click", function () {

        const valor = boton.textContent;

        if (reiniciar || pantalla.value === "Error") {
            pantalla.value = "0";
            reiniciar = false;
        }

        // después de ")" se multiplica: (2+3)4 = (2+3)×4
        if (ultimoCaracter() === ")") {
            pantalla.value += "×";
        }

        // evita repetir puntos en el mismo número
        if (valor === ".") {
            const actual = ultimoNumero();
            if (actual.includes(".")) {
                return;
            }
            if (actual === "") {
                pantalla.value += "0.";
                return;
            }
        }

        if (pantalla.value === "0" && valor !== ".") {
            pantalla.value = valor;
        } else {
            pantalla.value += valor;
        }
    });
});


// ---------- botones de operaciones ----------

operadores.forEach(function (boton) {

    boton.addEventListener("click", function () {

        const valor = boton.textContent.trim();
        const texto = pantalla.value;

        if (texto === "Error" && valor !== "C") {
            pantalla.value = "0";
            reiniciar = false;
            if (valor === "←") return;
        }

        switch (valor) {

            case "C":
                pantalla.value = "0";
                reiniciar = false;
                return;

            case "←":
                pantalla.value = texto.length <= 1 ? "0" : texto.slice(0, -1);
                reiniciar = false;
                return;

            case "=":
                igual();
                return;

            case "%":
                aplicarAlUltimoNumero(function (n) { return n / 100; });
                return;

            case "x2":
                aplicarAlUltimoNumero(function (n) { return n * n; });
                return;

            case "kg-lb":
                convertirKgALb();
                return;

            case "( )":
                parentesis();
                return;

            case "M+":
                sumarAMemoria();
                return;

            case "MR":
                recuperarMemoria();
                return;
        }

        if (esOperador(valor)) {
            agregarOperador(valor);
        }
    });
});


// ---------- acciones ----------

function igual() {
    const texto = pantalla.value;

    if (esOperador(ultimoCaracter()) || ultimoCaracter() === "(") {
        return;
    }

    // cierra solo los paréntesis que falten
    const abiertos = (texto.match(/\(/g) || []).length;
    const cerrados = (texto.match(/\)/g) || []).length;
    const completo = texto + ")".repeat(Math.max(0, abiertos - cerrados));

    try {
        pantalla.value = String(calcular(completo));
        reiniciar = true;
    } catch (error) {
        mostrarError();
    }
}

function agregarOperador(operador) {
    reiniciar = false; // se puede seguir calculando con el resultado

    const ultimo = ultimoCaracter();

    // un número negativo al empezar o después de "(": "-5" o "(-5"
    if (operador === "-" && (pantalla.value === "0" || ultimo === "(")) {
        pantalla.value = pantalla.value === "0" ? "-" : pantalla.value + "-";
        return;
    }

    if (ultimo === "(") {
        return;
    }

    // si ya hay un operador al final, lo cambia por el nuevo
    if (esOperador(ultimo)) {
        if (pantalla.value === "-") return;
        pantalla.value = pantalla.value.slice(0, -1) + operador;
        return;
    }

    pantalla.value += operador;
}

// aplica una operación (%, x²) solo al último número escrito
function aplicarAlUltimoNumero(operacion) {
    const ultimo = ultimoNumero();
    if (ultimo === "" || ultimo === ".") {
        return;
    }
    reemplazarUltimoNumero(String(redondear(operacion(Number(ultimo)))));
    reiniciar = false;
}

// convierte el resultado de la pantalla de kilogramos a libras
function convertirKgALb() {
    try {
        const kilos = calcular(pantalla.value);
        pantalla.value = String(Math.round(kilos * 2.20462 * 100) / 100);
        reiniciar = true;
    } catch (error) {
        mostrarError();
    }
}

// un solo botón para abrir o cerrar paréntesis según lo que haya en pantalla
function parentesis() {
    const texto = pantalla.value;
    const ultimo = ultimoCaracter();
    const abiertos = (texto.match(/\(/g) || []).length;
    const cerrados = (texto.match(/\)/g) || []).length;

    if (reiniciar || texto === "0") {
        pantalla.value = "(";
        reiniciar = false;
        return;
    }

    const puedeCerrar = abiertos > cerrados && !esOperador(ultimo) && ultimo !== "(";

    if (puedeCerrar) {
        pantalla.value += ")";
    } else if (esOperador(ultimo) || ultimo === "(") {
        pantalla.value += "(";
    } else {
        pantalla.value += "×("; // 2( = 2×(
    }
}

// M+ suma a la memoria el valor que hay en pantalla
function sumarAMemoria() {
    try {
        memoria = redondear(memoria + calcular(pantalla.value));
        reiniciar = true;
    } catch (error) {
        mostrarError();
    }
}

// MR escribe en pantalla el valor guardado en memoria
function recuperarMemoria() {
    const valor = String(memoria);

    if (reiniciar || pantalla.value === "0") {
        pantalla.value = valor;
    } else if (esOperador(ultimoCaracter()) || ultimoCaracter() === "(") {
        pantalla.value += valor;
    } else {
        pantalla.value += "×" + valor;
    }
    reiniciar = false;
}
