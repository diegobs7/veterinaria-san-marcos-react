import BloqueInformativo from '../molecules/BloqueInformativo'
import Imagen from '../atoms/Imagen'
import equipo from '../../assets/equipo-clinica.jpg'

function SeccionNosotros() {
    return (
        <section className="row g-4 align-items-center">
            <div className="col-12 col-lg-6">
                <BloqueInformativo
                    titulo="Nuestra historia"
                    texto="Veterinaria San Marcos abrió sus puertas en Rancagua en 2009, con la idea de dar a cada mascota la misma atención cercana que le daríamos a un integrante más de la familia. Hoy atendemos alrededor de 25 pacientes al día: perros, gatos, conejos y aves."
                />
            </div>
            <div className="col-12 col-lg-6">
                <Imagen
                    src={equipo}
                    alt="Médica veterinaria saludando junto a un perro en la recepción de la clínica"
                    clasesExtras="rounded-4 shadow w-100"
                />
            </div>
        </section>
    );
}

export default SeccionNosotros;