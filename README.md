# Real-Time Chat App (Frontend)

Aplicación frontend de un chat en tiempo real desarrollada con **React**, conectada a una API externa para la autenticación y comunicación en tiempo real.

Este proyecto forma parte de un sistema desacoplado (frontend + backend separados).

---

## 🚀 Demo en Producción

- Frontend: https://chatty-ff143.firebaseapp.com/login

---
## 🔑 Usuarios de prueba

Para probar la aplicación sin necesidad de registrarse, puedes usar las siguientes credenciales:

### Usuario estándar
- Username: aaronr244
- Password: MYGGsrn98
- Username: sabanita18
- Password: Sabanita18
---

## 🚀 Funcionalidades

- Autenticación de usuarios mediante **cookies httpOnly**
- Conexión en tiempo real con el servidor
- Envío y recepción de mensajes en tiempo real
- Persistencia de mensajes (los mensajes no se pierden al recargar)
- Separación correcta de conversaciones (no se mezclan chats)
- Lista de usuarios conectados
- Cierre de sesión (logout)
- Interfaz limpia y enfocada en la experiencia de usuario

---

## 🛠️ Tecnologías utilizadas

- **React**
- **JavaScript**
- **React Hooks**
- **Fetch API**
- **WebSockets**
- **CSS**

---

## 🔐 Autenticación

La autenticación se maneja mediante **cookies httpOnly**, por lo que:
- El token **no es accesible desde JavaScript**
- Se reduce el riesgo de ataques XSS
- Todas las peticiones autenticadas se realizan vía HTTP al backend

El frontend solo consume la API, sin manejar directamente el token.

---

## 🗂️ Arquitectura

- El frontend se conecta a un backend independiente
- El backend se encarga de:
  - Autenticación
  - Autorización
  - Persistencia de mensajes
  - Manejo de conexiones WebSocket

Este repositorio contiene **únicamente el frontend**.

---

## ⚠️ Funcionalidades pendientes

- Sección de configuración de usuario (UI ya creada, lógica pendiente)
- Mejoras visuales y de UX
- Manejo de errores más detallado

---

## 📌 Notas

Este proyecto fue desarrollado con fines de aprendizaje y práctica, aplicando buenas prácticas de seguridad y comunicación en tiempo real.

---

## 📷 Capturas

<img width="1910" height="945" alt="image" src="https://github.com/user-attachments/assets/31e7ebd6-9964-4290-a4fc-73fe1d762c2f" />
<img width="1915" height="886" alt="image" src="https://github.com/user-attachments/assets/2b05c333-50a0-4a83-9a62-d7d22b778f3c" />
<img width="1913" height="947" alt="image" src="https://github.com/user-attachments/assets/5af0c5e3-8d1c-4252-83de-2e30aa23f3e8" />

---

## 📄 Licencia

Proyecto de uso educativo.
