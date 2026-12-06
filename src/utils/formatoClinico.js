export function formatearFecha(iso) {
  if (!iso) return '';
  const [anio, mes, dia] = String(iso).split('-');
  return `${dia}-${mes}-${anio}`;
}

export function textoVencimiento(diasRestantes) {
  if (diasRestantes <= 0) return 'vence hoy';
  if (diasRestantes === 1) return 'vence mañana';
  return `vence en ${diasRestantes} días`;
}
