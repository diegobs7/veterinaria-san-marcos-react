import TarjetaValor from '../molecules/TarjetaValor';

const VALORES = [
    {
        icono: '🩺',
        titulo: 'Nuestro equipo',
        texto: 'Contamos con 3 médicos veterinarios, un técnico veterinario y una recepcionista, trabajando juntos para que cada consulta, vacuna o cirugía quede bien registrada y ningún dueño tenga que esperar en el teléfono para saber cómo sigue su mascota.',
    },
    {
        icono: '🤝',
        titulo: 'Nuestro compromiso',
        texto: 'Sabemos que llevar a tu mascota al veterinario puede ser estresante. Por eso trabajamos con agenda ordenada, fichas clínicas completas y recordatorios de vacunación, para que lo único de lo que tengas que preocuparte sea de acompañar a tu mascota.',
    },
    {
        icono: '🐾',
        titulo: 'Quiénes nos visitan',
        texto: 'Atendemos perros, gatos, conejos y aves, en espacios adaptados para que cada mascota se sienta cómoda y segura.',
    },
];

function ValoresClinica() {
    return (
        <section className="row g-4 mt-1">
            {VALORES.map((valor) => (
                <div key={valor.titulo} className="col-12 col-md-4">
                    <TarjetaValor icono={valor.icono} titulo={valor.titulo} texto={valor.texto} />
                </div>
            ))}
        </section>
    );
}

export default ValoresClinica;