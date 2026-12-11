# Documento de cobertura de pruebas

Proyecto: Veterinaria San Marcos (React + Vite). Herramienta: Vitest con cobertura V8 (`@vitest/coverage-v8`).

Fecha del reporte: 11-12-2026 (sobre la rama `main`, con el módulo de mascotas, el historial clínico, los reportes del panel y el registro de clientes por el personal).

## Cómo generarlo

```bash
npm run test:cov
```

La configuración está en `vite.config.js` (`test.coverage`). Se mide `src/utils`, `src/components`, `src/services`, `src/context` y `src/Hooks`. Se mantiene `reportOnFailure: true` para que el reporte se genere aunque alguna prueba falle.

Las pruebas de los servicios que llaman a la API (`api.js`, `authService.js`, `usuarioService.js`, `categoriaService.js`, `servicioService.js`, `citasService.js`, `mascotaService.js`, `clinicaService.js`, `contactoService.js`, `evaluacionService.js` y `reporteService.js`) no necesitan el backend encendido: simulan las respuestas de Axios. Las de los providers simulan los services.
El porcentaje de ramas de `api.js` puede variar levemente según exista o no el archivo `.env` con `VITE_API_URL`, porque cambia qué lado del valor por defecto se ejecuta.

## Resultado de las pruebas

- 237 pruebas en 45 archivos: las 237 pasan.
- Respecto del reporte anterior (161 pruebas en 36 archivos):
  - Los reportes del panel ahora incluyen los ítems críticos que entrega el backend (`GET /reportes/criticos`): se prueban `reporteService.js`, `reporteMapper.js` y `useReporteActual.js`. La regla provisional del frontend (`itemsCriticos.js`) se eliminó junto con sus pruebas.
  - Mascotas e historial clínico: `mascotaService.js` y el nuevo `clinicaService.js` (consultas, vacunas y vacunas por vencer) se prueban contra la API simulada, igual que `formatoClinico.js`, `fechaHoy.js`, `ValidarClinica.js` y el aviso `AvisoVacunas`.
  - Registro de clientes por el personal: `useRegistroCliente.js`.
  - Filtros y búsqueda de los listados del panel: `filtros.js`; solicitudes: `solicitudes.js`; evaluaciones: `resumenEvaluaciones.js`.
  - Contacto y evaluaciones pasaron al backend: `contactoService.js` y `evaluacionService.js` se prueban contra la API simulada.
  - Sesión: `sesionAdmin.js` y `usuarioService.js` incluyen las pruebas que comprueban que, al editar el perfil propio, la sesión y la barra de navegación muestran el nombre nuevo.
- Criterio: se prueba la lógica con comportamiento (utils, services, hooks y providers). Los componentes que solo dibujan datos que reciben por props no tienen prueba individual; se revisan a mano en el navegador.

## Cobertura total

| Sentencias | Ramas | Funciones | Líneas |
| --- | --- | --- | --- |
| 45.3 % | 36.5 % | 46.9 % | 46.2 % |

Antes: 39.1 % · 29.4 % · 43.9 % · 40.2 %.

El total es bajo porque `components` (átomos, moléculas, organismos y plantillas) es visual y concentra casi todo el código medido; la lógica de datos, que es lo que se prueba, está bastante más cubierta (ver la tabla por carpeta).

## Cobertura por carpeta

| Carpeta | Sentencias | Ramas | Funciones | Líneas |
| --- | --- | --- | --- | --- |
| `Hooks` | 54.9 % | 42.6 % | 44.6 % | 57.6 % |
| `components/atoms` | 8.5 % | 10.5 % | 25.6 % | 9.7 % |
| `components/molecules` | 17.7 % | 14.3 % | 21.4 % | 16.3 % |
| `components/organisms` | 1.8 % | 1.6 % | 1.8 % | 1.7 % |
| `components/templates` | 0.0 % | 0.0 % | 0.0 % | 0.0 % |
| `context` | 94.1 % | 100.0 % | 100.0 % | 93.9 % |
| `services` | 76.7 % | 62.6 % | 81.2 % | 79.6 % |
| `utils` | 82.3 % | 80.0 % | 79.2 % | 81.4 % |
| `utils/validaciones` | 61.7 % | 64.1 % | 64.3 % | 63.5 % |

## Archivos con pruebas

Se listan los archivos que tienen alguna cobertura.

| Archivo | Sentencias | Ramas | Funciones | Líneas |
| --- | --- | --- | --- | --- |
| `Hooks/useCategorias.js` | 75.0 % | 50.0 % | 100.0 % | 75.0 % |
| `Hooks/usePeriodoReporte.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `Hooks/useRegistroCliente.js` | 98.4 % | 75.0 % | 100.0 % | 98.3 % |
| `Hooks/useReporteActual.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `Hooks/useReportePorPeriodo.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `Hooks/useServicios.js` | 75.0 % | 50.0 % | 100.0 % | 75.0 % |
| `Hooks/useTotalUsuarios.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/atoms/Boton.jsx` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `components/atoms/Enlace.jsx` | 100.0 % | 90.0 % | 100.0 % | 100.0 % |
| `components/atoms/EtiquetaEspecie.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/atoms/Icono.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/atoms/Input.jsx` | 100.0 % | 70.0 % | 100.0 % | 100.0 % |
| `components/atoms/Parrafo.jsx` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `components/atoms/Selector.jsx` | 100.0 % | 66.7 % | 100.0 % | 100.0 % |
| `components/atoms/Subtitulo.jsx` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `components/molecules/AvisoVacunas.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/molecules/BuscadorServicios.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/molecules/DatoResumen.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/molecules/ListaEnlaces.jsx` | 100.0 % | 75.0 % | 100.0 % | 100.0 % |
| `components/molecules/TarjetaResumenAdmin.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/molecules/TarjetaServicio.jsx` | 100.0 % | 87.5 % | 100.0 % | 100.0 % |
| `components/organisms/MenuAdmin.jsx` | 85.7 % | 66.7 % | 66.7 % | 83.3 % |
| `context/CategoriasProvider.jsx` | 91.7 % | 100.0 % | 100.0 % | 91.3 % |
| `context/ServiciosProvider.jsx` | 96.0 % | 100.0 % | 100.0 % | 95.8 % |
| `context/categoriasContexto.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `context/serviciosContexto.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `services/api.js` | 100.0 % | 92.3 % | 100.0 % | 100.0 % |
| `services/apiErrores.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `services/authService.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `services/categoriaService.js` | 83.3 % | 50.0 % | 100.0 % | 86.4 % |
| `services/citasService.js` | 84.1 % | 80.0 % | 100.0 % | 86.8 % |
| `services/clinicaService.js` | 87.5 % | 72.1 % | 100.0 % | 87.5 % |
| `services/contactoService.js` | 87.5 % | 100.0 % | 100.0 % | 87.5 % |
| `services/evaluacionService.js` | 87.5 % | 100.0 % | 100.0 % | 87.5 % |
| `services/mascotaService.js` | 83.3 % | 70.2 % | 80.0 % | 88.9 % |
| `services/reporteService.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `services/servicioService.js` | 82.6 % | 50.0 % | 100.0 % | 85.7 % |
| `services/usuarioService.js` | 52.5 % | 31.5 % | 48.1 % | 54.1 % |
| `utils/categoriaMapper.js` | 100.0 % | 85.7 % | 100.0 % | 100.0 % |
| `utils/categorias.js` | 85.7 % | 100.0 % | 80.0 % | 91.7 % |
| `utils/citaMapper.js` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `utils/demandaServicios.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/duracion.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/fechaHoy.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/filtros.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/formatoClinico.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/ofertas.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/periodoReporte.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/precios.js` | 88.9 % | 90.0 % | 100.0 % | 88.9 % |
| `utils/reporteMapper.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/resumenEvaluaciones.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/roles.js` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `utils/rut.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/servicioMapper.js` | 100.0 % | 68.2 % | 100.0 % | 100.0 % |
| `utils/sesionAdmin.js` | 95.7 % | 92.9 % | 100.0 % | 95.2 % |
| `utils/solicitudes.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/texto.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/ubicacionClinica.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/usuarioMapper.js` | 100.0 % | 77.3 % | 100.0 % | 100.0 % |
| `utils/validaciones/ValidarClinica.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/validaciones/ValidarLogin_Registro.js` | 67.1 % | 63.2 % | 72.2 % | 67.1 % |
| `utils/validaciones/ValidarServicio.js` | 86.4 % | 82.8 % | 100.0 % | 94.1 % |
| `utils/validaciones/ValidarUsuario.js` | 90.9 % | 78.3 % | 100.0 % | 90.0 % |

## Lógica sin pruebas (mejoras pendientes)

Archivos de lógica (no visuales) que hoy están en 0 %:

- `Hooks/useCatalogo.js`
- `Hooks/useHistorialClinico.js`
- `Hooks/useResumenAdmin.jsx`
- `Hooks/useScrollAlInicio.js`
- `Hooks/useTituloPagina.jsx`
- `Hooks/useVacunasPorVencer.js`
- `Hooks/useVerificarSesion.jsx`
- `utils/ClasificarCitas.js`
- `utils/FormatearPrecio.js`
- `utils/MascotasReserva.js`
- `utils/ObtenerEspeciesServicio.js`
- `utils/validaciones/ValidarCateogria.jsx`
- `utils/validaciones/ValidarEvaluacion.jsx`
- `utils/validaciones/ValidarPerfil.js`
- `utils/validaciones/ValidarReserva.js`

`useCatalogo` solo combina dos hooks que ya tienen cobertura, y `useScrollAlInicio`, `useTituloPagina` y `useVerificarSesion` son efectos de pocas líneas. Los candidatos naturales para la siguiente ronda de pruebas son las validaciones (`ValidarPerfil`, `ValidarReserva`, `ValidarEvaluacion` y `ValidarCateogria`), los hooks que cargan datos (`useHistorialClinico`, `useVacunasPorVencer` y `useResumenAdmin`) y las utilidades `MascotasReserva`, `ClasificarCitas`, `ObtenerEspeciesServicio` y `FormatearPrecio`.
