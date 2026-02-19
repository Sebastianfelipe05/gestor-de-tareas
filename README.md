# ✅ Gestor de Tareas

Aplicación web para gestionar tareas personales con autenticación, prioridades y estados en tiempo real.

## 🚀 Stack

| Tecnología | Uso |
|---|---|
| Vue 3 + TypeScript | Framework principal |
| Vite | Bundler |
| Tailwind CSS v4 + DaisyUI v5 | Estilos |
| PrimeVue (Aura) | Componentes UI |
| Pinia | Estado global |
| TanStack Vue Query | Servidor de estado / caché |
| Firebase Auth | Autenticación |
| Firebase Firestore | Base de datos |
| Vue Router | Navegación |
| Vue3 Toastify | Notificaciones |

## 🏗️ Arquitectura

Screaming Architecture — módulos organizados por feature:

```
src/
├── config/firebase/        # Inicialización Firebase
├── router/                 # Rutas + guards
├── stores/auth/            # Store de autenticación (Pinia)
└── modules/
    ├── core/               # BaseRepository + interfaces
    ├── auth/               # Login, registro, repositorio Firebase Auth
    └── tasks/              # CRUD de tareas, Vue Query, componentes
```

## ⚙️ Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/task-manager.git
cd task-manager

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Completar con las credenciales de Firebase
```

## 🔑 Variables de entorno

Crea un archivo `.env` en la raíz con las credenciales de tu proyecto Firebase:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## 🧑‍💻 Desarrollo

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
```

## 🔥 Configuración Firebase

1. Crear proyecto en [Firebase Console](https://console.firebase.google.com)
2. Habilitar **Authentication** → Correo electrónico/contraseña
3. Crear base de datos **Firestore** y aplicar estas reglas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/tasks/{taskId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 📦 Despliegue en Vercel

1. Conectar el repositorio en [vercel.com](https://vercel.com)
2. Agregar las variables de entorno en el panel de Vercel
3. Deploy automático en cada push a `main`
