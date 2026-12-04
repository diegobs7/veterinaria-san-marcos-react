// El reporte entrega el servicio y su cantidad de citas; la categoría sale del catálogo
export function demandaPorServicio(porServicio, servicios, limite = 5) {
    const categorias = new Map(servicios.map((s) => [s.id, s.categoria]));

    return porServicio.slice(0, limite).map((fila) => ({
        ...fila,
        categoria: categorias.get(fila.servicioId) ?? 'Sin categoría',
    }));
}