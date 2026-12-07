// Promedio de las calificaciones con un decimal; 0 si todavía no hay evaluaciones
export function promedioCalificacion(evaluaciones) {
    if (evaluaciones.length === 0) return 0;
    const suma = evaluaciones.reduce((total, e) => total + e.calificacion, 0);
    return Math.round((suma / evaluaciones.length) * 10) / 10;
}

// 3 -> { llenas: '★★★', vacias: '★★' }. Las dos partes se pintan con colores distintos
export function estrellasDe(calificacion) {
    return {
        llenas: '★'.repeat(calificacion),
        vacias: '★'.repeat(5 - calificacion),
    };
}
