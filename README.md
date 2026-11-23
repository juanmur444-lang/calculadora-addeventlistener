# Calculadora con addEventListener

Calculadora web hecha con HTML, CSS y JavaScript. Es una práctica para manejar eventos con `addEventListener` en lugar de usar `onclick` en el HTML.

Práctica académica del Tecnólogo en Análisis y Desarrollo de Software (ADSO), SENA.

## Funcionalidades

- Teclado numérico con punto decimal (no deja escribir dos puntos en el mismo número).
- Botones **C** (borrar todo) y **←** (borrar el último carácter).
- Porcentaje sobre el último número.
- Botón **=** que calcula el resultado y muestra **Error** si la operación no es válida, por ejemplo una división por cero.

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

## Qué aprendí

- Seleccionar varios botones con `querySelectorAll` y asignarles eventos con `forEach`.
- Separar la lógica de los números y de los operadores.
- Validar la entrada (puntos repetidos, operadores seguidos).
- Manejar errores con `try` y `catch`.

## Estado y mejoras pendientes

Proyecto en desarrollo:

- Los operadores **+ − × ÷** todavía no se agregan a la pantalla.
- Los botones **kg-lb**, **x2**, **( )**, **M+** y **MR** aún no tienen función.
- Reemplazar `eval` por un cálculo propio, más seguro.

## Autor

Juan Andrés Mur Bermúdez · [github.com/juanmur444-lang](https://github.com/juanmur444-lang)
