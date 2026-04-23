# Lappiz Demo - Frontend (Next.js)

Aplicación web desarrollada como prueba técnica para la gestión de interesados en demos de Lappiz LowCode.

## Descripción

Este proyecto permite:

* Registrar personas interesadas en una demo
* Visualizar la lista de interesados
* Consumir una API REST desarrollada en Node.js (Express)

Se implementó una arquitectura escalable basada en buenas prácticas de desarrollo frontend.

## Tecnologías utilizadas

* Next.js (App Router)
* React
* TypeScript
* TailwindCSS
* React Hook Form
* Zod

## Arquitectura del proyecto

```
src/
├── app/
├── components/
│   ├── ui/
│   └── people/
├── hooks/
├── services/
├── types/
└── lib/
```

## Instalación y ejecución

Clonar repositorio
* git clone https://github.com/hmvane/lappiz-demo.git 
* cd lappiz-demo

```bash
npm install
npm run dev -- -p 3001
```

Aplicación disponible en:

http://localhost:3001

## Configuración del Backend

Asegúrate de tener el backend corriendo en:

http://localhost:3000

## Endpoints utilizados

* GET /people/getPeople
* POST /people/addPerson

## Funcionalidades

* Registro de usuarios (nombre y correo)
* Validación de formulario con Zod
* Consumo de API REST
* Renderizado dinámico de lista
* Manejo de estado con hooks personalizados
* Indicador de carga

## Buenas prácticas

* Separación de responsabilidades
* Reutilización de componentes
* Tipado fuerte con TypeScript
* Validación robusta de datos

## Autor

Desarrollado por: **Heidy Vanegas Suazo**

## Nota

Frontend desarrollado como parte de una prueba técnica.
