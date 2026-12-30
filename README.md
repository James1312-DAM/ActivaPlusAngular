# ActivaPlus · Angular

Frontend de **ActivaPlus**, una aplicación web para gestionar actividades y las inscripciones de los usuarios en ellas.

- Los **visitantes** pueden consultar las actividades disponibles y las noticias, y registrarse.
- Los **usuarios** pueden solicitar su inscripción en actividades, consultar o cancelar sus solicitudes, dejar un comentario cuando la actividad ha finalizado y gestionar su perfil.
- Los **administradores** gestionan las actividades y las noticias, aprueban o rechazan solicitudes, revisan los comentarios y consultan los usuarios.

El backend está hecho con Spring Boot: https://github.com/aguilarcb05-collab/ProyectoPspJavaSprBot

## Cómo arrancar el proyecto

Necesitas **Node 22 o superior** y el **Angular CLI**:

```
npm install -g @angular/cli
```

Después:

```
git clone https://github.com/James1312-DAM/ActivaPlusAngular.git
cd ActivaPlusAngular
npm install
ng serve
```

La aplicación queda en http://localhost:4200.

Para que funcione, el backend tiene que estar arrancado en http://localhost:8080.
Al arrancar crea un administrador inicial: usuario `admin` y contraseña `admin`.

Si la URL del backend cambia, se modifica solo en `src/app/api-url.ts`.

## Estructura

La organización de carpetas es la del proyecto de ejemplo del profe:

| Carpeta | Contenido |
|---|---|
| `src/app` | configuración, rutas, interceptores y guards |
| `src/entity` | clases que reflejan las entidades del backend |
| `src/service` | llamadas HTTP al backend |
| `src/paginas` | una carpeta por pantalla |
| `src/recursos` | navbar y footer |

Si `entity`, `paginas` o `recursos` no existen al clonar, créalas dentro de `src`: Git no guarda carpetas vacías.

## Tecnologías

Angular 22, Bootstrap 5 y Bootstrap Icons.

## Forma de trabajar

- Cada persona trabaja en su propia rama (`RamaNombre`) y entra a `main` con una Pull Request.
- Antes de empezar, `git pull origin main` para tener lo último.
