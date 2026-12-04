import { useState, useEffect } from 'react';
import { listarUsuarios } from '../services/usuarioService';

// Devuelve el total de usuarios, o un texto mientras carga o si el servidor no responde
export function useTotalUsuarios() {
    const [total, setTotal] = useState('Cargando...');

    useEffect(() => {
        listarUsuarios()
            .then((lista) => setTotal(String(lista.length)))
            .catch(() => setTotal('No disponible'));
    }, []);

    return total;
}