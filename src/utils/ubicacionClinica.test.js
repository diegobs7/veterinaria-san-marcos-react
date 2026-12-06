import { describe, it, expect } from 'vitest'
import { urlMapaIncrustado, urlMapaCompleto } from './ubicacionClinica'

const PUNTO = { latitud: -34.1708, longitud: -70.7406 }

describe('ubicacionClinica', () => {
    it('el mapa incrustado centra la caja en el punto y lleva su marcador', () => {
        const url = urlMapaIncrustado(PUNTO)

        expect(url).toContain('bbox=-70.7506,-34.1768,-70.7306,-34.1648')
        expect(url).toContain('marker=-34.1708,-70.7406')
    })

    it('el enlace al mapa completo apunta al mismo punto', () => {
        const url = urlMapaCompleto(PUNTO)

        expect(url).toContain('mlat=-34.1708')
        expect(url).toContain('mlon=-70.7406')
        expect(url).toContain('#map=16/-34.1708/-70.7406')
    })
})