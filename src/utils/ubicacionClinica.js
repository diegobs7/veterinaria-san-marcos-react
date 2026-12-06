// Ubicación referencial de la clínica (proyecto escolar: la dirección es ficticia)
export const UBICACION_CLINICA = {
    referencia: "Centro de Rancagua, Región del Libertador General Bernardo O'Higgins",
    latitud: -34.1708,
    longitud: -70.7406,
};

const MARGEN_LATITUD = 0.006;
const MARGEN_LONGITUD = 0.01;

// Mapa de OpenStreetMap para incrustar, centrado en la ubicación y con su marcador
export function urlMapaIncrustado({ latitud, longitud }) {
    const caja = [
        longitud - MARGEN_LONGITUD,
        latitud - MARGEN_LATITUD,
        longitud + MARGEN_LONGITUD,
        latitud + MARGEN_LATITUD,
    ].map((n) => n.toFixed(4)).join(',');
    return `https://www.openstreetmap.org/export/embed.html?bbox=${caja}&layer=mapnik&marker=${latitud},${longitud}`;
}

// Enlace para abrir el mapa completo en otra pestaña
export function urlMapaCompleto({ latitud, longitud }) {
    return `https://www.openstreetmap.org/?mlat=${latitud}&mlon=${longitud}#map=16/${latitud}/${longitud}`;
}