import CifraClinica from '../molecules/CifraClinica';

const CIFRAS = [
    { valor: '2009', etiqueta: 'Año de apertura' },
    { valor: '25', etiqueta: 'Pacientes al día, aprox.' },
    { valor: '3', etiqueta: 'Médicos veterinarios' },
    { valor: '365', etiqueta: 'Días de atención al año' },
];

function CifrasClinica() {
    return (
        <section className="bg-light rounded-4 py-4 px-3 mt-5">
            <div className="row g-4">
                {CIFRAS.map((cifra) => (
                    <div key={cifra.etiqueta} className="col-6 col-md-3">
                        <CifraClinica valor={cifra.valor} etiqueta={cifra.etiqueta} />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default CifrasClinica;