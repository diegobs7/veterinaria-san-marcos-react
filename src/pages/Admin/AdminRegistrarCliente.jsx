import TemplateAdmin from '../../components/templates/TemplateAdmin';
import EncabezadoAdmin from '../../components/molecules/EncabezadoAdmin';
import Alerta from '../../components/molecules/Alerta';
import FormularioDuenoNuevo from '../../components/organisms/FormularioDuenoNuevo';
import MascotasDelClienteNuevo from '../../components/organisms/MascotasDelClienteNuevo';
import { useRegistroCliente } from '../../Hooks/useRegistroCliente';
import { useTituloPagina } from '../../Hooks/useTituloPagina';

function AdminRegistrarCliente() {
    useTituloPagina('Registrar cliente');
    const registro = useRegistroCliente();

    return (
        <TemplateAdmin>
            <EncabezadoAdmin
                titulo="Registrar cliente"
                descripcion="Para clientes nuevos que llegan a la veterinaria: crea su cuenta y registra a su mascota."
            />

            {registro.mensaje && (
                <Alerta
                    variante={registro.mensaje.esError ? 'danger' : 'success'}
                    texto={registro.mensaje.texto}
                    clasesExtras="mb-3"
                />
            )}

            {registro.dueno ? (
                <MascotasDelClienteNuevo
                    dueno={registro.dueno}
                    mascotas={registro.mascotas}
                    valores={registro.valoresMascota}
                    errores={registro.erroresMascota}
                    onCambio={registro.cambiarMascota}
                    onEnviar={registro.enviarMascota}
                    onTerminar={registro.nuevoCliente}
                    enviando={registro.enviando}
                />
            ) : (
                <FormularioDuenoNuevo
                    valores={registro.valoresDueno}
                    errores={registro.erroresDueno}
                    onCambio={registro.cambiarDueno}
                    onEnviar={registro.enviarDueno}
                    enviando={registro.enviando}
                />
            )}
        </TemplateAdmin>
    );
}

export default AdminRegistrarCliente;
