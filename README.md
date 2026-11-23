# Calculadora con addEventListener

Calculadora web hecha con HTML, CSS y JavaScript. Es una práctica para manejar eventos con `addEventListener` en lugar de usar `onclick` en el HTML.

**Demo:** https://juanmur444-lang.github.io/calculadora-addeventlistener/

Práctica académica del Tecnólogo en Análisis y Desarrollo de Software (ADSO), SENA.

## Funcionalidades

- Suma, resta, multiplicación y división, respetando la jerarquía de operaciones (`2+3×4 = 14`).
- Paréntesis con un solo botón **( )**, que abre o cierra según lo que haya en pantalla. Si falta cerrar alguno, se cierra solo al presionar **=**.
- Números negativos y decimales (no deja escribir dos puntos en el mismo número).
- Si se presionan dos operadores seguidos, el segundo reemplaza al primero.
- **x2**: eleva al cuadrado el último número.
- **%**: convierte el último número en porcentaje (`200×10% = 20`).
- **kg-lb**: convierte de kilogramos a libras.
- **M+** suma a la memoria el valor en pantalla y **MR** lo recupera.
- **C** borra todo y **←** borra el último carácter.
- Después de un resultado se puede seguir operando con él, o empezar una cuenta nueva escribiendo un número.
- Muestra **Error** si la operación no es válida, por ejemplo una división por cero.

## Tecnologías

- HTML
- CSS
- JavaScript (sin librerías)

## Cómo ejecutarlo

No necesita instalación:

```
git clone https://github.com/juanmur444-lang/calculadora-addeventlistener.git
```

Luego abre el archivo `index.html` en el navegador.

## Cómo calcula

No usa `eval`, porque ejecuta como código cualquier texto que reciba. En su lugar, la función `calcular` separa el texto en números, operadores y paréntesis y lo resuelve en tres niveles:

1. `factor`: números, paréntesis y signo negativo.
2. `termino`: multiplicación y división.
3. `expresion`: suma y resta.

Así se respeta la jerarquía de operaciones sin ejecutar código.

## Qué aprendí

- Seleccionar varios botones con `querySelectorAll` y asignarles eventos con `forEach`.
- Organizar las acciones de los botones con `switch` y funciones pequeñas.
- Validar la entrada (puntos repetidos, operadores seguidos, paréntesis sin cerrar).
- Resolver una operación respetando la jerarquía sin usar `eval`.
- Evitar errores de decimales como `0.1 + 0.2 = 0.30000000000000004` redondeando el resultado.
- Manejar errores con `try` y `catch`.

## Autor

Juan Andrés Mur Bermúdez · [github.com/juanmur444-lang](https://github.com/juanmur444-lang)
