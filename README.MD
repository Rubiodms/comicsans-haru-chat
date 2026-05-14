# 🎀 ComicSans — Haru Urara AI Chat

Single Page Application (SPA) desarrollada como Proof of Concept (POC) para ComicSans, una agencia digital especializada en experiencias interactivas para fans de videojuegos, películas y series.

La aplicación permite conversar con **Haru Urara**, personaje de la franquicia **Uma Musume**, utilizando inteligencia artificial mediante la API de Google Gemini integrada de forma segura con Vercel Functions.

---

# 🌐 Demo en producción

🔗 https://project-root-teal-pi.vercel.app

---

# 📖 Sobre el proyecto

ComicSans busca explorar experiencias conversacionales inmersivas utilizando personajes ficticios y modelos de inteligencia artificial.

Esta aplicación fue desarrollada como una SPA responsive con navegación dinámica utilizando History API y una arquitectura frontend modular en JavaScript Vanilla.

El proyecto implementa:

- Routing SPA sin recargas
- Chat interactivo con IA
- Integración segura con Gemini AI
- Diseño responsive mobile-first
- Serverless Functions con Vercel
- Persistencia temporal del historial durante la sesión
- Estados de carga y manejo de errores
- Tests unitarios con Vitest

---

# 🐎 ¿Quién es Haru Urara?

Haru Urara es un personaje de la franquicia japonesa **Uma Musume Pretty Derby**.

Es conocida por:

- Su personalidad extremadamente optimista
- Nunca rendirse a pesar de perder constantemente
- Su energía positiva y actitud alegre
- Motivar a otros a seguir adelante incluso en situaciones difíciles

En esta aplicación, Haru Urara fue diseñada mediante un **system prompt personalizado** para responder:

- En español
- Con respuestas cortas
- Manteniendo una personalidad energética y amigable
- Utilizando expresiones y emojis característicos ✨🌸🐎

---

# 🛠️ Tecnologías utilizadas

## Frontend

- HTML5
- CSS3
- JavaScript Vanilla (ES Modules)

## Arquitectura SPA

- History API
- Renderizado dinámico de vistas
- Navegación sin recargas

## Backend / AI

- Vercel Serverless Functions
- Google Gemini API

## Testing

- Vitest

## Deploy

- Vercel

---

# 📂 Estructura del proyecto

```bash
project-root/
│
├── api/
│   └── function.js
│
├── src/
│   ├── css/
│   ├── views/
│   ├── app.js
│   ├── router.js
│   ├── navigation.js
│   ├── chat.js
│   └── utils.js
│
├── tests/
│
├── .env.example
├── .gitignore
├── vercel.json
├── package.json
└── README.md
```

---

# ⚙️ Instalación y ejecución local

## 1. Clonar el repositorio

```bash
git clone https://github.com/Rubiodms/comicsans-haru-chat.git
```

---

## 2. Instalar dependencias

```bash
npm install
```

---

## 3. Crear archivo `.env`

Crear un archivo `.env` en la raíz del proyecto:

```env
GEMINI_API_KEY=TU_API_KEY
```

---

## 4. Ejecutar el proyecto

```bash
vercel dev
```

La aplicación estará disponible en:

```bash
http://localhost:3000
```

---

# 🧪 Ejecutar tests

```bash
npm run test
```

---

# 🚀 Deployment en Vercel

## Pasos realizados

1. Subir repositorio a GitHub
2. Conectar el repositorio en Vercel
3. Configurar variables de entorno
4. Configurar `vercel.json`
5. Verificar funcionamiento de Serverless Functions
6. Deploy automático desde GitHub

---

# ✨ Funcionalidades implementadas

## SPA Routing

- Navegación sin recargas
- Manejo de rutas dinámicas
- Compatibilidad con back/forward del navegador

## Chat IA

- Historial de conversación
- Indicador de "Haru está pensando..."
- Scroll automático
- Manejo de errores
- Diferenciación visual de mensajes

## Responsive Design

- Mobile-first
- Media queries para tablet y desktop
- Layout adaptable

## Seguridad

- API Key protegida mediante Vercel Functions
- Sin exposición de credenciales en frontend

---

# 🧠 Uso de Inteligencia Artificial durante el desarrollo

Durante el desarrollo se utilizaron herramientas de IA como apoyo para:

- Organización de arquitectura SPA
- Optimización de estilos responsive
- Resolución de problemas de overflow y scroll
- Integración con Gemini API
- Mejoras de accesibilidad y estructura
- Diseño de prompts para personalidad del personaje
- Refactorización y buenas prácticas

Las decisiones finales de implementación, estructura y adaptación del código fueron realizadas manualmente durante el desarrollo del proyecto.

---

# 📌 Objetivos cumplidos

- ✅ SPA funcional
- ✅ Routing con History API
- ✅ Integración segura con Gemini
- ✅ Diseño responsive
- ✅ Serverless Functions
- ✅ Manejo de estados async
- ✅ Tests unitarios
- ✅ Deploy en producción

---

# 👨‍💻 Autor

Desarrollado por Santiago Rubio como Proyecto Integrador frontend.

```

```
