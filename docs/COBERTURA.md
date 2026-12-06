# Documento de cobertura de pruebas

Proyecto: Veterinaria San Marcos (React + Vite). Herramienta: Vitest con cobertura V8 (`@vitest/coverage-v8`).

Fecha del reporte: 05-12-2026 (sobre la rama `main`, después de agregar los reportes del panel y las mascotas conectadas al backend).

## Cómo generarlo

```bash
npm run test:cov
```

La configuración está en `vite.config.js` (`test.coverage`). Se mide `src/utils`, `src/components`, `src/services`, `src/context` y `src/Hooks`. Se mantiene `reportOnFailure: true` para que el reporte se genere aunque alguna prueba falle.

Las pruebas de los servicios que llaman a la API (`api.js`, `authService.js`, `usuarioService.js`, `categoriaService.js`, `servicioService.js`, `citasService.js`, `mascotaService.js` y `reporteService.js`) no necesitan el backend encendido: simulan las respuestas de Axios. Las de los providers simulan los services.
El porcentaje de ramas de `api.js` puede variar levemente según exista o no el archivo `.env` con `VITE_API_URL`, porque cambia qué lado del valor por defecto se ejecuta.

## Resultado de las pruebas

- 161 pruebas en 36 archivos: las 161 pasan.
- Respecto del reporte anterior (110 pruebas en 25 archivos):
  - Se agregó `src/Hooks` a la cobertura: antes la lógica de los hooks no se medía.
  - Los reportes del panel tienen pruebas en todas sus capas: `reporteService.js`, `reporteMapper.js`, `periodoReporte.js`, `demandaServicios.js`, `itemsCriticos.js`, `usePeriodoReporte.js` y `useReportePorPeriodo.js`, todos al 100 %. También se prueba `ubicacionClinica.js` (mapa de la clínica).
  - Las mascotas pasaron al backend: `mascotaService.js` ahora se prueba contra la API simulada.
- Criterio: se prueba la lógica con comportamiento (utils, services, hooks y providers). Los componentes que solo dibujan datos que reciben por props no tienen prueba individual; se revisan a mano en el navegador.

## Cobertura total

| Sentencias | Ramas | Funciones | Líneas |
| --- | --- | --- | --- |
| 39.1 % | 29.4 % | 43.9 % | 40.2 % |

Antes: 34.5 % · 25.5 % · 39.9 % · 35.5 %.

El total es bajo porque `components` (átomos, moléculas, organismos y plantillas) es visual y concentra casi todo el código medido; la lógica de datos, que es lo que se prueba, está bastante más cubierta (ver la tabla por carpeta).

## Cobertura por carpeta

| Carpeta | Sentencias | Ramas | Funciones | Líneas |
| --- | --- | --- | --- | --- |
| `Hooks` | 54.4 % | 45.5 % | 51.6 % | 54.8 % |
| `components/atoms` | 8.5 % | 8.4 % | 25.6 % | 9.7 % |
| `components/molecules` | 17.6 % | 10.0 % | 23.3 % | 16.9 % |
| `components/organisms` | 2.5 % | 2.1 % | 2.3 % | 2.3 % |
| `components/templates` | 0.0 % | 0.0 % | 0.0 % | 0.0 % |
| `context` | 94.1 % | 100.0 % | 100.0 % | 93.9 % |
| `services` | 73.4 % | 58.4 % | 75.3 % | 77.1 % |
| `utils` | 68.9 % | 66.9 % | 70.0 % | 68.4 % |
| `utils/validaciones` | 35.1 % | 41.5 % | 41.0 % | 36.0 % |

## Archivos con pruebas

Se listan los archivos que tienen alguna cobertura.

| Archivo | Sentencias | Ramas | Funciones | Líneas |
| --- | --- | --- | --- | --- |
| `Hooks/useCategorias.js` | 75.0 % | 50.0 % | 100.0 % | 75.0 % |
| `Hooks/usePeriodoReporte.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `Hooks/useReportePorPeriodo.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `Hooks/useServicios.js` | 75.0 % | 50.0 % | 100.0 % | 75.0 % |
| `Hooks/useTotalUsuarios.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/atoms/Boton.jsx` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `components/atoms/Enlace.jsx` | 100.0 % | 60.0 % | 100.0 % | 100.0 % |
| `components/atoms/EtiquetaEspecie.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/atoms/Icono.jsx` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `components/atoms/Input.jsx` | 100.0 % | 83.3 % | 100.0 % | 100.0 % |
| `components/atoms/Parrafo.jsx` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `components/atoms/Selector.jsx` | 100.0 % | 66.7 % | 100.0 % | 100.0 % |
| `components/atoms/Subtitulo.jsx` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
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
| `services/contactoService.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `services/evaluacionService.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `services/mascotaService.js` | 78.1 % | 65.3 % | 75.0 % | 85.2 % |
| `services/reporteService.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `services/servicioService.js` | 82.6 % | 50.0 % | 100.0 % | 85.7 % |
| `services/usuarioService.js` | 45.2 % | 28.8 % | 36.0 % | 48.1 % |
| `utils/categoriaMapper.js` | 100.0 % | 85.7 % | 100.0 % | 100.0 % |
| `utils/categorias.js` | 85.7 % | 100.0 % | 80.0 % | 91.7 % |
| `utils/citaMapper.js` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `utils/demandaServicios.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/duracion.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/itemsCriticos.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/ofertas.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/periodoReporte.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/precios.js` | 88.9 % | 90.0 % | 100.0 % | 88.9 % |
| `utils/reporteMapper.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/roles.js` | 100.0 % | 50.0 % | 100.0 % | 100.0 % |
| `utils/rut.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/servicioMapper.js` | 100.0 % | 68.2 % | 100.0 % | 100.0 % |
| `utils/sesionAdmin.js` | 94.1 % | 91.7 % | 100.0 % | 93.8 % |
| `utils/texto.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/ubicacionClinica.js` | 100.0 % | 100.0 % | 100.0 % | 100.0 % |
| `utils/usuarioMapper.js` | 100.0 % | 77.3 % | 100.0 % | 100.0 % |
| `utils/validaciones/ValidarLogin_Registro.js` | 32.9 % | 31.1 % | 27.8 % | 34.2 % |
| `utils/validaciones/ValidarServicio.js` | 86.4 % | 82.8 % | 100.0 % | 94.1 % |
| `utils/validaciones/ValidarUsuario.js` | 90.9 % | 78.3 % | 100.0 % | 90.0 % |

## Lógica sin pruebas (mejoras pendientes)

Archivos de lógica (no visuales) que hoy están en 0 %:

- `Hooks/useCatalogo.js`
- `Hooks/useResumenAdmin.jsx`
- `Hooks/useTituloPagina.jsx`
- `Hooks/useVerificarSesion.jsx`
- `utils/ClasificarCitas.js`
- `utils/FormatearPrecio.js`
- `utils/MascotasReserva.js`
- `utils/ObtenerEspeciesServicio.js`
- `utils/solicitudes.js`
- `utils/validaciones/ValidarCateogria.jsx`
- `utils/validaciones/ValidarEvaluacion.jsx`
- `utils/validaciones/ValidarPerfil.js`
- `utils/validaciones/ValidarReserva.js`

`useCatalogo` solo combina dos hooks que ya tienen cobertura, y `useTituloPagina` y `useVerificarSesion` son efectos de pocas líneas. En cambio `useResumenAdmin` (cuenta usuarios y citas), las validaciones (`ValidarPerfil`, `ValidarReserva`, `ValidarEvaluacion`, `ValidarCateogria`) y `MascotasReserva`, `ClasificarCitas` y `solicitudes.js` son los candidatos naturales para la siguiente ronda de pruebas.
