export function hoyISO(ahora = new Date()) {
    const mes = String(ahora.getMonth() + 1).padStart(2, '0');
    const dia = String(ahora.getDate()).padStart(2, '0');
    return `${ahora.getFullYear()}-${mes}-${dia}`;
}

export function validarConsulta(valores, hoy = hoyISO()) {
    const errores = {};

    if (!valores.fecha) {
        errores.fecha = 'Ingresa la fecha de la consulta.';
    } else if (valores.fecha > hoy) {
        errores.fecha = 'La fecha de la consulta no puede ser futura.';
    }

    const motivo = valores.motivo.trim();
    if (motivo === '') {
        errores.motivo = 'Ingresa el motivo de la consulta.';
    } else if (motivo.length > 255) {
        errores.motivo = 'El motivo admite hasta 255 caracteres.';
    }

    if (valores.diagnostico.trim().length > 500) {
        errores.diagnostico = 'El diagnóstico admite hasta 500 caracteres.';
    }
    if (valores.tratamiento.trim().length > 500) {
        errores.tratamiento = 'El tratamiento admite hasta 500 caracteres.';
    }
    if (valores.medicamentos.trim().length > 255) {
        errores.medicamentos = 'Los medicamentos admiten hasta 255 caracteres.';
    }

    if (valores.proximoControl && valores.fecha && valores.proximoControl <= valores.fecha) {
        errores.proximoControl = 'El próximo control debe ser posterior a la consulta.';
    }

    return errores;
}

export function validarVacuna(valores, hoy = hoyISO()) {
    const errores = {};

    const nombre = valores.nombre.trim();
    if (nombre === '') {
        errores.nombre = 'Ingresa el nombre de la vacuna.';
    } else if (nombre.length > 80) {
        errores.nombre = 'El nombre de la vacuna admite hasta 80 caracteres.';
    }

    if (!valores.fechaAplicacion) {
        errores.fechaAplicacion = 'Ingresa la fecha de aplicación.';
    } else if (valores.fechaAplicacion > hoy) {
        errores.fechaAplicacion = 'La fecha de aplicación no puede ser futura.';
    }

    if (!valores.fechaVencimiento) {
        errores.fechaVencimiento = 'Ingresa la fecha de vencimiento.';
    } else if (valores.fechaAplicacion && valores.fechaVencimiento <= valores.fechaAplicacion) {
        errores.fechaVencimiento = 'El vencimiento debe ser posterior a la aplicación.';
    }

    if (valores.observacion.trim().length > 255) {
        errores.observacion = 'La observación admite hasta 255 caracteres.';
    }

    return errores;
}
