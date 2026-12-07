import { normalizar } from './texto'

export const TODAS = 'todas'

export function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

// Arma las opciones del filtro con los valores que hay en la lista y cuántos elementos tiene cada una.
// Si el valor elegido ya no existe (por ejemplo, se eliminó el último elemento de esa opción), vuelve a "todas"
export function aplicarFiltro(lista, obtenerValor, valor, formatear = (v) => v) {
  const cuentas = new Map()
  lista.forEach((elemento) => {
    const clave = obtenerValor(elemento)
    if (clave) cuentas.set(clave, (cuentas.get(clave) ?? 0) + 1)
  })

  const opciones = [...cuentas.entries()]
    .map(([clave, cantidad]) => ({ valor: clave, texto: formatear(clave), cantidad }))
    .sort((a, b) => a.texto.localeCompare(b.texto, 'es'))

  const activo = valor === TODAS || cuentas.has(valor) ? valor : TODAS
  const filtrados = activo === TODAS ? lista : lista.filter((e) => obtenerValor(e) === activo)

  return { opciones, activo, filtrados }
}

// Deja los elementos en que alguno de los textos indicados contiene lo escrito, sin distinguir mayúsculas ni tildes
export function buscarPorTexto(lista, obtenerTextos, consulta) {
  const buscado = normalizar(consulta ?? '')
  if (!buscado) return lista
  return lista.filter((e) => obtenerTextos(e).some((t) => normalizar(String(t ?? '')).includes(buscado)))
}
