// El período de un reporte usa fechas AAAA-MM-DD: el formato de <input type="date"> y de la API

// Por defecto se muestra el año completo, porque las citas se agendan a futuro
export function periodoDelAnioActual(hoy = new Date()) {
    const anio = hoy.getFullYear();
    return { desde: `${anio}-01-01`, hasta: `${anio}-12-31` };
}

// Devuelve el mensaje de error, o '' si el período es válido
export function validarPeriodo({ desde, hasta }) {
    if (!desde || !hasta) return 'Indica la fecha inicial y la fecha final.';
    if (desde > hasta) return 'La fecha inicial no puede ser posterior a la final.';
    return '';
}