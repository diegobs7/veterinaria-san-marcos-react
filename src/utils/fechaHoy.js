// Fecha de hoy como AAAA-MM-DD (hora local del navegador), el formato del <input type="date">
export function fechaDeHoy() {
    return new Date().toLocaleDateString('en-CA')
}
