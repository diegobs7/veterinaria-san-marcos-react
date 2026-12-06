import TemplatePagina from '../components/templates/TemplatePagina'
import SeccionNosotros from '../components/organisms/SeccionNosotros'
import CifrasClinica from '../components/organisms/CifrasClinica'
import ValoresClinica from '../components/organisms/ValoresClinica'
import LlamadoAgendarCita from '../components/organisms/LlamadoAgendarCita'
import { useTituloPagina } from '../Hooks/useTituloPagina'

// Página informativa: quiénes somos.
function Nosotros() {
    useTituloPagina('Nosotros');

    return (
        <TemplatePagina titulo="Sobre nosotros">
            <SeccionNosotros />
            <CifrasClinica />
            <ValoresClinica />
            <LlamadoAgendarCita />
        </TemplatePagina>
    );
}

export default Nosotros;