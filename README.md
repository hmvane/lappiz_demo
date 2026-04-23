# Lappiz Demo - Frontend (Next.js)

Aplicación web desarrollada como prueba técnica para la gestión de interesados en demos de Lappiz LowCode.

## Descripción

Este proyecto permite:

Registrar personas interesadas en una demo
Visualizar la lista de interesados
Consumir una API REST desarrollada en Node.js (Express)

Se implementó una arquitectura escalable basada en buenas prácticas de desarrollo frontend.

## Tecnologías utilizadas

Next.js (App Router)
React
TypeScript
TailwindCSS
React Hook Form
Zod

## Arquitectura del proyecto

El proyecto sigue una estructura modular y escalable:

```
src/
├── app/              # Rutas de la aplicación
├── components/       # Componentes reutilizables
│   ├── ui/           # Componentes genéricos
│   └── people/       # Componentes del dominio
├── hooks/            # Lógica reutilizable (custom hooks)
├── services/         # Comunicación con API
├── types/            # Tipos globales
└── lib/              # Utilidades y configuración
```

### Principios aplicados

Separación de responsabilidades
Reutilización de componentes
Tipado fuerte con TypeScript
Manejo de estado desacoplado (custom hooks)

## Instalación y ejecución

### 1. Clonar repositorio

git clone https://github.com/hmvane/lappiz-demo.git
cd lappiz-demo

### 2. Instalar dependencias

npm install

### 3. Ejecutar proyecto

npm run dev

Aplicación disponible en:
http://localhost:3000

## Configuración del Backend

Este frontend consume una API REST desarrollada en Node.js (Express).

Asegúrate de tener el backend corriendo en:

http://localhost:3001

Endpoints utilizados:

`GET /getPeople`
`POST /addPerson`

## Funcionalidades implementadas

Registro de usuarios (nombre y correo)
Validación de formulario con Zod
Consumo de API REST
Renderizado dinámico de lista
Manejo de estado con hooks personalizados
Indicador de carga (loading state)

## Buenas prácticas aplicadas

Código modular y escalable
Separación entre UI, lógica y servicios
Uso de tipado estricto
Validación robusta de datos
Commits estructurados

## Mejoras futuras

Manejo de errores más robusto (UI feedback)
Implementación de notificaciones (toasts)
Pruebas unitarias
Persistencia con base de datos

##  Autor

Desarrollado por: **Heidy Vanegas Suazo**

## Nota

Inicialmente el backend fue desarrollado en FastAPI, pero se adaptó a Node.js para cumplir con los requerimientos de la prueba técnica.
