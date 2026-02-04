# Para mi Bubu 💕

Una página web especial creada con amor, diseñada para alegrar el día de alguien especial.

## Características

- **Diseño Rosa Minimalista**: Elegante y suave con colores pastel
- **Mensajes Motivacionales**: Frases lindas que cambian cada vez que se carga la página
- **Juegos Interactivos**:
  - 🎁 **Regalitos Sorpresa**: Click en cada regalo para revelar mensajes especiales
  - 💝 **Juego de Memoria**: Encuentra todas las parejas de corazones
  - ✨ **Razones Especiales**: Lista interactiva de razones por las que es especial
- **Animaciones Suaves**: Efectos visuales delicados y corazones flotantes
- **Responsive**: Se adapta a cualquier dispositivo

## Cómo usar

1. Simplemente abre el archivo `index.html` en tu navegador
2. No necesitas instalar nada, funciona directamente
3. Navega entre las diferentes secciones usando los botones en la parte superior

## Personalización

### Cambiar mensajes motivacionales

Edita el archivo `script.js` o `script.ts` y modifica el array `dailyMessages`:

```javascript
const dailyMessages = [
    "Tu mensaje personalizado aquí",
    "Otro mensaje especial",
    // Añade más mensajes...
];
```

### Personalizar regalitos

Modifica el array `gifts` para cambiar los mensajes en los regalitos:

```javascript
const gifts = [
    {
        icon: "💖",
        message: "Tu mensaje personalizado"
    },
    // Añade más regalitos...
];
```

### Cambiar razones especiales

Edita el array `reasons`:

```javascript
const reasons = [
    "Tu primera razón",
    "Segunda razón",
    // Añade más razones...
];
```

### Modificar colores

Los colores se definen en `styles.css` al inicio del archivo:

```css
:root {
    --primary-pink: #FFB6C1;
    --soft-pink: #FFC9D6;
    --light-pink: #FFE4E9;
    /* Modifica estos valores para cambiar los colores */
}
```

## Estructura del proyecto

```
Proyecto-bubu/
├── index.html          # Página principal
├── styles.css          # Estilos y diseño
├── script.js           # Lógica e interactividad (JavaScript)
├── script.ts           # Código fuente TypeScript
├── tsconfig.json       # Configuración de TypeScript
└── README.md           # Este archivo
```

## Tecnologías utilizadas

- HTML5
- CSS3 (con animaciones y gradientes)
- TypeScript / JavaScript (ES6+)

## Consejos

- Puedes añadir fotos personalizadas editando el HTML
- Los mensajes se pueden hacer tan largos o cortos como quieras
- El juego de memoria tiene 8 pares de cartas, pero puedes añadir más editando el array `memoryEmojis`
- Todos los textos están en español, pero puedes traducirlos fácilmente

## Navegadores soportados

- Chrome / Edge (recomendado)
- Firefox
- Safari
- Opera

---

Hecho con 💕 para Bubu
