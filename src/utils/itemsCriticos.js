import { duracionEnMinutos } from './duracion';

export const DURACION_CRITICA_MIN = 60;

// Regla provisional: un servicio es crítico si ocupa el box DURACION_CRITICA_MIN minutos o más,
// o si no tuvo citas en el período del reporte
export function itemsCriticos(servicios, porServicio, limite = 6) {
    const citasPorServicio = new Map(porServicio.map((f) => [f.servicioId, f.total]));

    return servicios
        .map((servicio) => ({ ...servicio, solicitudes: citasPorServicio.get(servicio.id) ?? 0 }))
        .filter((s) => s.solicitudes === 0 || duracionEnMinutos(s.duracion) >= DURACION_CRITICA_MIN)
        .slice(0, limite);
}