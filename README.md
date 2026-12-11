# Equipo TDA · Veterinaria San Marcos (React)

## Integrantes

- Andres Marin · andr.marin@duocuc.cl
- Thomas Araya · thom.araya@duocuc.cl
- Diego Bergeret · di.bergeret@duocuc.cl

## Caso

Veterinaria San Marcos (Forma A) · curso DSY1104 Desarrollo Fullstack II · Evaluación final transversal (EFT)

## Descripción del caso

Veterinaria San Marcos es una clínica de Rancagua que atiende perros, gatos, conejos y aves, y hoy gestiona sus citas en una agenda de papel.
La aplicación muestra los servicios de la clínica (consultas, vacunación, cirugía, desparasitación, exámenes y otros) y permite a los dueños registrarse, inscribir a sus mascotas y solicitar citas en línea.
El personal (recepcionista y administrador) gestiona las solicitudes, registra clientes con sus mascotas y lleva el historial clínico; el administrador además gestiona servicios, categorías y usuarios, lee los mensajes y las evaluaciones, y consulta los reportes (atenciones, pacientes nuevos e ítems críticos de la agenda) desde un panel propio.
Todo se guarda o se calcula en el backend con Spring Boot y MySQL: las cuentas de usuario, el catálogo (servicios, categorías y ofertas), las citas, las mascotas y su historial clínico, los mensajes de contacto, las evaluaciones y los reportes: https://github.com/diegobs7/veterinaria-san-marcos-backend
El mismo backend lo usa la app Android PocketTrack Kaiju; cada app solo ve sus propios usuarios.

## Estructura del proyecto

Los componentes están ordenados por Atomic Design; la lógica de datos vive fuera de `components`.

```
src/
├── components/
│   ├── atoms/          piezas mínimas (botón, campo, etiqueta, ícono...)
│   ├── molecules/      pocos átomos juntos (tarjeta de servicio, buscador...)
│   ├── organisms/      bloques de pantalla (barra de navegación, formularios, listas...)
│   └── templates/      esqueletos de página, sin datos
├── pages/              una por ruta
│   └── Admin/          páginas del panel de administración
├── services/           llamadas a la API (api.js, apiErrores, authService, usuarioService, categoriaService, servicioService, citasService, mascotaService, clinicaService, contactoService, evaluacionService, reporteService)
├── dto/                cuerpos que se envían a la API (login y registro)
├── context/            estado compartido del catálogo (CategoriasProvider y ServiciosProvider)
├── data/               datos de partida (JSON) y opciones de formularios
├── utils/              funciones puras (precios, ofertas, textos, mappers del backend)
│   └── validaciones/   validadores que devuelven el mensaje de error
├── Hooks/              hooks propios (título de la página, catálogo, registro de clientes, historial clínico, vacunas por vencer, período y carga de los reportes)
└── setupTests.js       configuración de las pruebas
```

## Tecnologías utilizadas

- React 19 y Vite
- React Router (rutas) y Bootstrap con React Bootstrap (diseño responsivo)
- Axios para llamar a la API del backend (token JWT en cada solicitud)
- sessionStorage para la sesión (token JWT y datos del usuario); los datos de la clínica viven en el backend
- OpenStreetMap (mapa incrustado de la clínica en el inicio)
- Vitest, Testing Library y jsdom (pruebas unitarias y cobertura)
- oxlint (revisión de código)

## Cómo ejecutar el proyecto

Requisitos: Node.js (versión LTS) y el backend corriendo (ver su README).

1. Crear el archivo `.env` a partir de `.env.example` con la dirección de la API. No se sube a GitHub.
   ```
   VITE_API_URL=http://localhost:8080/api/v1
   ```
   La dirección debe ser accesible desde el **navegador** de quien usa la página: en la EC2 va la IP pública del backend.
   El backend publicado está en la IP elástica `34.193.175.11` (`VITE_API_URL=http://34.193.175.11:8080/api/v1`) y su documentación Swagger en http://34.193.175.11:8080/swagger-ui/index.html. Corre como servicio, así que se levanta solo al iniciar la EC2 (la instancia debe estar encendida).
2. Instalar y ejecutar:
   ```
   npm install
   npm run dev
   ```

Vite solo lee el `.env` al arrancar: si se cambia, hay que detener y volver a ejecutar `npm run dev`.
El backend debe permitir el origen de la página en `CORS_ORIGENES` (por defecto `http://localhost:5173`).

La aplicación queda en la dirección que muestra la terminal (normalmente http://localhost:5173).

Para generar la versión de producción: `npm run build`.

## Cómo probar el proyecto

| Comando | Qué hace |
| --- | --- |
| `npm test` | Ejecuta las pruebas y queda vigilando los cambios |
| `npm run test:run` | Ejecuta todas las pruebas una vez |
| `npm run test:cov` | Ejecuta las pruebas y muestra el reporte de cobertura |

Hoy hay 237 pruebas en 45 archivos y todas pasan. La cobertura total es 45 %: la lógica está bastante más cubierta (utils 82 %, services 77 %, context 94 %) que los componentes visuales. Se prueba la lógica (utils, services, hooks y providers); los componentes que solo dibujan no tienen prueba individual. Cada archivo `.test.js` o `.test.jsx` está junto al código que prueba.

El documento de cobertura está en [`docs/COBERTURA.md`](docs/COBERTURA.md).

## Rutas y roles

| Quién | Rutas principales |
| --- | --- |
| Visitante | `/`, `/servicios`, `/servicios/:id`, `/categorias`, `/categorias/:slug`, `/ofertas`, `/nosotros`, `/blogs`, `/blogs/:id`, `/contacto`, `/evaluacion`, `/registro`, `/login` |
| Cliente (con sesión) | `/citas` (Mis citas), `/perfil` (sus datos, sus mascotas y el aviso de vacunas por vencer) y `/mascotas/:id/historial` (historial clínico de su mascota); la solicitud de cita se hace desde el detalle de un servicio |
| Recepcionista | `/admin/solicitudes`, `/admin/clientes/nuevo`, `/admin/mascotas` y el historial de cada mascota; el resto del panel lo redirige a las solicitudes |
| Administrador | `/admin`, `/admin/servicios`, `/admin/categorias`, `/admin/usuarios`, `/admin/solicitudes`, `/admin/clientes/nuevo`, `/admin/mascotas`, `/admin/mensajes`, `/admin/reportes` |

**Cómo entrar.**

- Cliente: crear una cuenta en `/registro` (el correo debe ser @duocuc.cl, @profesor.duoc.cl o @gmail.com; contraseña de al menos 8 caracteres). El backend le asigna el rol Cliente (`DUENO`).
- Administrador: el backend lo crea al arrancar con `ADMIN_EMAIL` y `ADMIN_PASSWORD` de su `.env`.
- Recepcionista: lo crea un administrador desde `/admin/usuarios` eligiendo ese rol.
- Cliente registrado por el personal: desde `/admin/clientes/nuevo` (ver "Registro de clientes por el personal").

## Gestión de usuarios (administrador)

Desde `/admin/usuarios` el administrador gestiona las cuentas de la veterinaria a través del backend:

| Acción | Llamada a la API |
| --- | --- |
| Listar | `GET /usuarios` |
| Ver / editar | `GET /usuarios/{id}` y `PUT /usuarios/{id}` |
| Crear con rol | `POST /usuarios` |
| Cambiar rol | `PATCH /usuarios/{id}/rol` |
| Desactivar | `DELETE /usuarios/{id}` (la cuenta queda inactiva y no puede iniciar sesión) |
| Reactivar | `PATCH /usuarios/{id}/activar` |
| Eliminar | `DELETE /usuarios/{id}/eliminar` (solo para cuentas ya desactivadas; si el usuario tiene citas o historial clínico responde 409 y se sugiere desactivarlo, y si no tiene, sus mascotas se borran con él) |

Roles en la página: Administrador (`ADMINISTRADOR`), Recepcionista (`RECEPCIONISTA`) y Cliente (`DUENO`).
El listado se puede filtrar por rol y buscar por nombre.
Los nombres de la página se traducen a los del backend en `src/utils/usuarioMapper.js` y `src/utils/roles.js` (por ejemplo, `correo` ↔ `email` y `tipo` ↔ `rol`).
Los errores del backend (correo o RUT repetido, rol no permitido, datos inválidos) se muestran bajo el campo que corresponde.
Un administrador se reconoce por su **rol**, no por su correo: las cuentas con rol Administrador y la cuenta con la sesión activa no se pueden desactivar ni eliminar desde el listado. Para dar de baja a un administrador, otro administrador primero le cambia el rol.

## Catálogo: servicios, categorías y ofertas

El catálogo se lee del backend. Las páginas públicas no necesitan sesión (`GET` es público); crear, editar y eliminar exige un token de administrador de la veterinaria.

| Acción | Llamada a la API |
| --- | --- |
| Listar servicios | `GET /servicios` (opcional `?categoria=vacunacion`) |
| Ver un servicio | `GET /servicios/{id}` |
| Crear / editar / eliminar servicio | `POST /servicios`, `PUT /servicios/{id}`, `DELETE /servicios/{id}` |
| Listar categorías | `GET /categorias` |
| Ver una categoría | `GET /categorias/{id}` o `GET /categorias/slug/{slug}` |
| Crear / editar / eliminar categoría | `POST /categorias`, `PUT /categorias/{id}`, `DELETE /categorias/{id}` |

- El **código** del servicio (VA001, CI002…) lo genera el backend según la categoría; la URL del detalle usa el **id** numérico (`/servicios/6`).
- Las **ofertas** son los servicios que tienen `descuento`; el precio rebajado se calcula en `src/utils/ofertas.js`.
- Reglas del backend que se muestran en la página: nombre de categoría repetido (409), servicio con el mismo nombre en la categoría (409) y categoría con servicios que no se puede eliminar (409).
- Los datos se cargan una vez y se comparten con `CategoriasProvider` y `ServiciosProvider` (`src/context`), que se leen con los hooks `useCategorias`, `useServicios` y `useCatalogo`. Mientras cargan, o si el backend no responde, las páginas muestran `EstadoCatalogo` ("Cargando catálogo…" o el error).
- Los nombres del backend se traducen en `src/utils/servicioMapper.js` y `src/utils/categoriaMapper.js`.
- El listado de servicios del panel se puede filtrar por categoría (`src/utils/filtros.js`).

## Citas

Las citas se guardan en el backend. Cada llamada lleva el token JWT y el backend decide qué devuelve según el rol.

| Acción | Llamada a la API | Quién |
| --- | --- | --- |
| Listar | `GET /citas` | El dueño recibe solo las suyas; el recepcionista y el administrador, todas |
| Ver una cita | `GET /citas/{id}` | Dueño de la cita, recepcionista o administrador |
| Solicitar | `POST /citas` | Dueño (la cita queda Pendiente) |
| Confirmar, completar o cancelar | `PATCH /citas/{id}/estado` | Recepcionista y administrador; el dueño solo puede cancelar las suyas |
| Eliminar | `DELETE /citas/{id}` | Solo administrador |

- El dueño solicita la cita desde el detalle de un servicio (`FormularioReserva`) y la ve en `/citas`; el personal las gestiona en `/admin/solicitudes`.
- Reglas del backend que se muestran en la página: confirmar una cita en un horario que ya tiene otra confirmada (409), la misma mascota con dos citas el mismo día y hora (409) y modificar una cita cancelada (409). Un servicio que tiene citas tampoco se puede eliminar (409).
- Los nombres del backend se traducen en `src/utils/citaMapper.js` (por ejemplo, los estados `PENDIENTE` y `CONFIRMADA` ↔ `Pendiente` y `Confirmada`).

## Reportes del panel (administrador)

En `/admin/reportes` el administrador ve, para un período (por defecto, el año actual), las métricas de la clínica. El período se elige con las fechas Desde y Hasta y alimenta las atenciones y los pacientes nuevos; los ítems críticos siempre miran los próximos días.

| Reporte | Llamada a la API | Qué muestra |
| --- | --- | --- |
| Atenciones | `GET /reportes/atenciones?desde=AAAA-MM-DD&hasta=AAAA-MM-DD` | Total de solicitudes y su detalle por estado (pendientes, confirmadas, completadas y canceladas) y por servicio |
| Pacientes nuevos | `GET /reportes/pacientes-nuevos?desde=AAAA-MM-DD&hasta=AAAA-MM-DD` | Mascotas registradas en el período, por especie |
| Ítems críticos | `GET /reportes/criticos` | Horarios libres de los próximos días y servicios con más citas activas |

- Los tres son solo para el administrador. En las atenciones y los pacientes nuevos, el backend responde 400 si falta una fecha o si Desde es posterior a Hasta; la página valida eso antes de llamar (`src/utils/periodoReporte.js`).
- **Demanda por servicio:** los 5 servicios con más citas (el backend los entrega ordenados de mayor a menor) con su categoría (`src/utils/demandaServicios.js`).
- **Ítems críticos:** el backend revisa la agenda de los próximos días (solo las citas confirmadas ocupan un horario) y avisa con "Disponibilidad reducida" cuando los horarios libres son el porcentaje configurado o menos (`CRITICOS_UMBRAL_LIBRES_PCT` y `CRITICOS_VENTANA_DIAS` en el `.env` del backend; por defecto 30 % y 7 días). La página muestra el aviso, los horarios libres por día y los servicios con más citas activas, con un botón para revisarlas.
- **Perfil del administrador:** nombre, correo, rol activo, total de usuarios y acceso para editar el perfil.
- Los hooks `usePeriodoReporte` y `useReportePorPeriodo` (`src/Hooks`) manejan el período y la carga, y descartan respuestas atrasadas si el período cambia mientras se espera; `useReporteActual` carga los ítems críticos. Los nombres del backend se traducen en `src/utils/reporteMapper.js`.

## Mascotas e historial clínico

Las mascotas y su historial se guardan en el backend.

| Acción | Llamada a la API | Quién |
| --- | --- | --- |
| Listar | `GET /mascotas` | El dueño recibe solo las suyas; el personal, todas, con nombre, correo y teléfono del dueño |
| Registrar | `POST /mascotas` | El dueño, desde su perfil (el dueño sale del token) |
| Registrar a nombre de un dueño | `POST /mascotas/dueno/{duenoId}` | Recepcionista y administrador |
| Consultas y vacunas | `GET /mascotas/{id}/consultas` y `GET /mascotas/{id}/vacunas` | Dueño de la mascota, recepcionista y administrador |
| Registrar o eliminar consulta o vacuna | `POST` y `DELETE` sobre `/mascotas/{id}/consultas` y `/mascotas/{id}/vacunas` | Solo el personal |
| Vacunas por vencer | `GET /mascotas/vacunas-por-vencer?dias=30` | El dueño ve las suyas; el personal, todas |

- El dueño agrega una mascota desde `/perfil`; el personal las ve en `/admin/mascotas` (con filtros y búsqueda por nombre) y registra el historial desde la ficha de cada una.
- Regla del backend: un mismo dueño no puede tener dos mascotas con el mismo nombre (409).
- El aviso de vacunas por vencer aparece en el perfil del cliente (`AvisoVacunas`) y lo carga `useVacunasPorVencer`; los datos del historial se dan formato en `src/utils/formatoClinico.js`.

## Registro de clientes por el personal

En `/admin/clientes/nuevo` el recepcionista o el administrador registra a un cliente y a sus mascotas en un solo formulario. El hook `useRegistroCliente` valida los datos (RUT, teléfono, correo y contraseña), crea la cuenta con `POST /auth/register` y registra cada mascota con `POST /mascotas/dueno/{duenoId}`. Si el correo o el RUT ya existen, el backend responde 409 y el formulario lo avisa en el campo.

## Contacto y evaluaciones

Los formularios de Contacto y de Evaluación envían los datos al backend (`POST /contacto` y `POST /evaluaciones`); no necesitan sesión. El administrador los ve en `/admin/mensajes` (`GET /contacto` y `GET /evaluaciones`), junto con el promedio de las evaluaciones (`src/utils/resumenEvaluaciones.js`).

## Perfil

En `/perfil` cada usuario edita sus datos. El correo y el RUT son de solo lectura y nadie puede cambiar su propio rol. Al guardar, la sesión y la barra de navegación muestran el nombre nuevo (`actualizarSesion` en `src/utils/sesionAdmin.js`). El cliente ve además sus mascotas y puede agregar otra.

## Mapa y diseño responsivo

- El inicio termina con la sección "Cómo llegar": un mapa de OpenStreetMap centrado en el centro de Rancagua, el horario de atención y un enlace para ver el mapa más grande. Los datos están en `src/utils/ubicacionClinica.js`; el mapa necesita conexión a internet.
- El sitio y el panel de administración se revisaron en 360, 768 y 1280 px. En pantallas chicas el menú del panel se pliega con el botón "Menú", y las tablas de reportes, servicios, usuarios, categorías y solicitudes muestran los datos secundarios bajo el nombre y apilan los botones de acciones, para evitar el scroll horizontal.

## Datos

Las cuentas de usuario, el catálogo (servicios, categorías y ofertas), las citas, las mascotas, el historial clínico, los mensajes de contacto y las evaluaciones están en la base de datos del backend. En el navegador solo queda la sesión (token JWT y datos del usuario), en sessionStorage: al cerrar la pestaña o cerrar sesión se borra.
Los datos iniciales (administrador y catálogo) los carga el backend la primera vez que arranca con la base vacía (ver su README).

## Trabajo en equipo

Se trabaja con una rama por integrante (`RamaAndres`, `RamaThom`, `RamaDiego`) que se une a `main` con Pull Request.

## Material complementario

Carpeta de Drive con los documentos del semestre (ERS V2, documento de cobertura y otros):
https://drive.google.com/drive/folders/1XoHdWsXdQcClQxJM8CxnDOYn-IjnEHnn?usp=sharing
