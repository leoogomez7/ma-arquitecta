# 🏗️ MA Arquitectura & Construcción

**MA Arquitectura & Construcción** es una aplicación web moderna, cuidada y ágil diseñada para presentar, organizar y difundir proyectos de arquitectura, diseño de espacios, dirección de obra y servicios profesionales. El proyecto combina una estética visual limpia, sobria y profesional con una experiencia de usuario (UX) fluida, orientada a transmitir credibilidad y facilitar el contacto de clientes, estudios o interesados en obras y asesoramiento arquitectónico.

🌐 **Sitio Web:** `https://www.madesignarq.com.ar`

---

## 💡 ¿No eres programador? Te lo explicamos en simple

Si no tienes experiencia en tecnología o desarrollo web, aquí te explicamos fácilmente de qué trata esta plataforma:

* **¿De qué se trata la página?:** Es la presencia web de un estudio o servicio de arquitectura donde se muestran proyectos realizados, propuestas de diseño y formas de contacto de manera clara y ordenada.
* **¿Para qué sirve?:** Permite que potenciales clientes conozcan el estilo de trabajo, recorran obras o proyectos y soliciten consultas o presupuestos sin depender de folletos en papel ni mensajería desordenada.
* **¿Por qué es rápida e interactiva?:** Está construida con tecnologías web actuales que cargan las secciones y galerías de forma ágil, ofreciendo transiciones suaves y navegación inmediata sin esperas molestas.
* **¿Cómo se ve en celulares?:** Cuenta con un diseño adaptativo (*responsive*), asegurando que planos, fotografías de proyectos y datos de contacto se vean bien tanto en el celular como en una tablet o computadora.

---

## 🚀 ¿Qué es MA Arquitectura & Construcción?

Esta plataforma funciona como carta de presentación digital y vitrina de proyectos para el ámbito arquitectónico. Está pensada para destacar la identidad visual del estudio y ofrecer un recorrido claro mediante las siguientes características:

* **Presentación de Proyectos y Servicios:** Organización visual clara para destacar obras, reformas, diseño interior o servicios profesionales de arquitectura.
* **Identidad Visual Cuidada:** Composición equilibrada, tipografía legible y espacios bien resueltos en línea con la estética arquitectónica.
* **Flujo de Navegación Directo:** Estructura pensada para que el visitante encuentre rápidamente qué se hace, qué se ha construido y cómo comunicarse.
* **Rendimiento UI Ágil:** Carga rápida y respuesta inmediata al navegar entre secciones o revisar información.
* **Diseño Responsive & Mobile-First:** Adaptabilidad total a distintos tamaños de pantalla para consultar el sitio desde cualquier lugar (obra, oficina o dispositivo móvil).

---

## 🛠️ Stack Tecnológico

El proyecto está desarrollado con un enfoque modular, limpio y mantenible, priorizando el rendimiento y una buena experiencia de uso tanto en desarrollo como en producción.

### Frontend & UI

* **Tecnologías Web Modernas:** Estructura modular orientada a un renderizado rápido y componentes reutilizables.
* **Diseño Adaptativo:** Estilos flexibles y limpios para mantener proporciones y legibilidad en celulares, tablets y escritorios.
* **Lógica de Cliente:** Interacción ágil en el navegador para navegación, vistas y formularios o acciones de contacto.

### Calidad de Código & Estándares

* **Clean Code:** Código organizado y modular, fácil de ampliar cuando se sumen nuevos proyectos, secciones o mejoras visuales.
* **Compatibilidad Multi-Navegador:** Comportamiento consistente en los navegadores más habituales (Chrome, Safari, Firefox, Edge).

### Despliegue & Entorno Web

* **Despliegue Web Moderno:** Preparado para publicarse en plataformas de alojamiento web rápidas y continuas con tiempos de carga reducidos.

---

## ⚙️ Requisitos Previos

Para ejecutar, probar o modificar este proyecto localmente se recomienda contar con un entorno de **Node.js** o el gestor de paquetes de tu preferencia (como **NPM** o **Bun**).

Clonar el repositorio:

```bash
git clone [https://github.com/leoogomez7/ma-arquitecta.git](https://github.com/leoogomez7/ma-arquitecta.git)
cd ma-arquitecta
```

Instalar dependencias:
```bash
npm install
# o bien
bun install
```

Ejecutar el servidor local de desarrollo:
```bash
npm run dev
# o bien
bun run dev
```

Compilar para producción:
```bash
npm run build
# o bien
bun run build
```

### Indexación en Google

El sitio incluye la etiqueta de verificación de Google Search Console, metadatos por página y un sitemap en `/sitemap.xml`. `robots.txt` permite el rastreo y declara el sitemap. Después de desplegar, verifica la propiedad `https://www.madesignarq.com.ar` en Search Console y envía `https://www.madesignarq.com.ar/sitemap.xml` desde la sección **Sitemaps**. El dominio `ma-arquitecta.vercel.app` redirige al dominio oficial. La indexación y su tiempo dependen de Google.

### Reseñas de Google

El widget de reseñas de Elfsight está implementado en `src/components/architecture.tsx`, pero actualmente no se muestra en el sitio. Para volver a activarlo, agregá `GoogleReviewsSection` a la página de inicio.

📁 Estructura del Proyecto
```
├── public/               # Recursos estáticos (logotipos, iconos, favicons, imágenes públicas)
├── src/                  # Código fuente principal de la aplicación
│   ├── assets/           # Recursos multimedia, fotografías de obra, vectores y gráficos
│   ├── components/       # Componentes UI reutilizables (secciones, tarjetas de proyectos, navegación)
│   └── App.jsx / App.tsx # Punto de entrada principal de la aplicación web
├── .gitignore            # Archivos ignorados por el control de versiones
├── package.json          # Dependencias y scripts de configuración del proyecto
└── README.md             # Documentación oficial del repositorio
```
