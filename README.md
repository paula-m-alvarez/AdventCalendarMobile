# 🎬 Calendario de Adviento: Pelis de Fiestas 🎄✨

Una aplicación web interactiva tipo calendario de adviento diseñada para descubrir una película por día entre el **18 y el 31 de diciembre**, combinando el espíritu navideño con la celebración de Año Nuevo.

---

## ✨ Características principales

* **14 días de películas:** Cuenta regresiva dividida en dos etapas: **Navidad** (18 al 24 de diciembre) y **Año Nuevo** (25 al 31 de diciembre).
* **Cambio dinámico de temática:** Transición automática entre una paleta cálida navideña y una estética nocturna dorada para fin de año, acompañada de un efecto suave de nieve cayendo en pantalla.
* **Días especiales:**
  * **24 de diciembre:** Caja con fondo de galaxia y estrellas titilantes.
  * **31 de diciembre:** Caja animada con fuegos artificiales y explosión triple de chispas en pantalla al abrir el regalo final.
* **Ilustraciones vectoriales propias:** Íconos navideños y festivos en estilo *flat* desarrollados en SVG (taza de cocoa con malvaviscos, muérdago, pan dulce, campana con moño, bastón de caramelo, entre otros).
* **Experiencia de apertura:** Cada día desbloqueado abre un modal con un paquete de regalo animado que revela el póster y título de la película con confeti.
* **Persistencia local:** Guarda automáticamente los días ya abiertos en el navegador mediante `localStorage`.
* **Optimizado para móvil y escritorio:** Incluye ícono personalizado para guardar como acceso directo en la pantalla de inicio de Android/iOS y favicon vectorial para navegadores de escritorio.

---

## 📁 Estructura del proyecto

```text
├── index.html          # Estructura principal, modal de regalo y metadatos de íconos
├── styles.css          # Estilos, temas (Navidad / Año Nuevo), nieve y animaciones
├── app.js              # Lógica de fechas, estado, catálogo de películas, SVGs y confeti
├── assets/
│   ├── covers/         # Imágenes opcionales para las cajas
│   ├── posters/        # Pósters de las películas (dia-01.jpg a dia-14.jpg)
│   └── icono-app.jpg   # Ícono para pantalla de inicio en dispositivos móviles
└── README.md
```

---

## 🚀 Cómo ejecutarlo localmente

1. Cloná este repositorio o descargá los archivos en tu computadora.
2. Abrí la carpeta del proyecto en **VS Code** (o tu editor preferido).
3. Levantá el proyecto con un servidor local, por ejemplo usando la extensión **Live Server**, y abrilo en el navegador.

---

## 🧪 Modo de prueba (Testing)

Para previsualizar y probar todos los días sin esperar al calendario real, agregá el parámetro `?test=true` al final de la URL en el navegador:

```text
[http://127.0.0.1:5500/index.html?test=true](http://127.0.0.1:5500/index.html?test=true)
```

Esto habilitará una barra flotante inferior con dos controles:
* **`+24 hs`:** Adelanta un día con cada clic para ir desbloqueando las cajas del 18 al 31 de diciembre.
* **`Reiniciar`:** Limpia el progreso guardado en `localStorage` y vuelve el calendario a su estado inicial.

---

## 🛠️ Tecnologías utilizadas

* **HTML5** semántico
* **CSS3** (CSS Grid, Custom Properties, Keyframe Animations)
* **JavaScript (ES6+)** Vanilla
* **[canvas-confetti](https://github.com/catdad/canvas-confetti)** para los efectos de celebración