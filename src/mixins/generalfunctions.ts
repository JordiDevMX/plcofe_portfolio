/**
 * Created by Jorge Muniz.
 * Date: 2023-04-03
 * Time: 08:15 AM
 */
import Swal, { SweetAlertPosition } from 'sweetalert2';
import { ref, onMounted, Ref } from 'vue';
/**
 * Counts the number of decimals in a given number.
 *
 * @param {number} nCantidad - The number to count the decimals of.
 * @returns {number} The number of decimals in the given number, or 0 if the number is an integer.
 */
export function countDecimals(nCantidad: number): number {
    const isInteger = Math.floor(nCantidad) === nCantidad;
    const decimals = nCantidad.toString().split('.')[1];
    return isInteger ? 0 : decimals?.length || 0;
}

/**
 * Format a number to a money string.
 * @param nCantidad - The number to format.
 * @returns The formatted string.
 * @throws TypeError if nCantidad is not a number or null.
 */
export function formatMoney(nCantidad: number, nDecimales: number = 2, simbolo = '$') {
    // Asegurarse de que el valor sea un número válido
    let cantidadProcesada: any = Number(nCantidad) || 0; // Si no es número, usar 0 como predeterminado
    // Redondear a dos decimales
    cantidadProcesada = cantidadProcesada.toFixed(nDecimales);
    // Separar la parte entera y los decimales
    const [parteEntera, parteDecimal] = cantidadProcesada.split('.');
    // Formatear la parte entera con separadores de miles
    const parteEnteraFormateada = parteEntera
        .split('')
        .reverse()
        .join('')
        .replace(/(\d{3}(?!$))/g, '$1,')
        .split('')
        .reverse()
        .join('');
    // Retornar el valor formateado como dinero
    return `${simbolo} ${parteEnteraFormateada}${parteDecimal ? `.${parteDecimal}` : ''}`;
}

/**
 * Format a date string to a specific format.
 * @param Tipo - The type of format to use.
 * @param DateSent - The date string to format. If null, an empty string is returned.
 * @returns The formatted date string.
 */
export function formatDate(
    Tipo:
        | 'Completa'
        | 'NuevoId'
        | 'Hoy'
        | 'Reporte'
        | 'ReporteCompras'
        | 'ReporteDia'
        | 'ReporteHora'
        | 'DiaNombreAbrev'
        | 'DiaNombreCompleto'
        | 'Recibo'
        | 'Chat'
        | 'CorteHora'
        | 'HoraMinuto'
        | 'CorteDia'
        | 'DiaMesNombrAbrev',
    DateSent: string | null,
): string {
    if (DateSent === null) {
        return '';
    }

    let d = DateSent ? new Date(DateSent) : new Date(),
        Fecha: string = '',
        HoraCompleto: string,
        DiaNombreAbrev: string[] = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'],
        DiaNombre: string[] = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'],
        MesNombreAbrev: string[] = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
        Meridiano: string = 'AM',
        Dia: string = d.getDate().toString(),
        Hora: number = d.getHours(),
        Mes: string = (d.getMonth() + 1).toString(),
        Minuto: string = d.getMinutes().toString();

    if (Number(Mes) < 10) {
        Mes = `0${Mes}`;
    }
    if (Hora >= 12) {
        Meridiano = 'PM';
    }

    if (Hora.toString().length < 2) {
        HoraCompleto = '0' + Hora;
    } else {
        HoraCompleto = Hora.toString();
    }

    if (Hora > 12) {
        Hora = Hora - 12;
    }

    if (Number(Dia) < 10) {
        Dia = `0${Dia}`;
    }

    if (Number(Minuto) < 10) {
        Minuto = `0${Minuto}`;
    }

    switch (Tipo) {
        case 'Completa':
            Fecha = d.getFullYear() + '-' + Mes + '-' + Dia + ' ' + HoraCompleto + ':' + Minuto;
            break;
        case 'NuevoId':
            Fecha = `${d.getFullYear()}-${Mes}-${Dia}`;
            break;
        case 'Hoy':
            Fecha = d.getFullYear() + '-' + Mes + '-' + Dia;
            break;
        case 'Reporte':
            Fecha = Dia + ' ' + MesNombreAbrev[Number(d.getMonth())] + ' ' + d.getFullYear();
            break;
        case 'ReporteCompras':
            Fecha = Dia + '-' + MesNombreAbrev[Number(d.getMonth())].toUpperCase() + '-' + d.getFullYear() + ' ' + Hora + ':' + Minuto + ' ' + Meridiano;
            break;
        case 'ReporteDia':
            Fecha = MesNombreAbrev[Number(d.getMonth())] + ' ' + Dia + ', ' + d.getFullYear();
            break;
        case 'ReporteHora':
            Fecha = MesNombreAbrev[Number(d.getMonth())] + ' ' + Dia + ', ' + d.getFullYear() + ', ' + Hora + ':' + Minuto + ' ' + Meridiano;
            break;
        case 'DiaNombreAbrev':
            Fecha = DiaNombreAbrev[Number(d.getDay())];
            break;
        case 'DiaNombreCompleto':
            Fecha = DiaNombre[Number(d.getDay())];
            break;
        case 'Recibo':
            Fecha = Dia + '' + Mes + '' + d.getFullYear() + '' + Hora + '' + Minuto + d.getSeconds();
            break;
        case 'Chat':
            Fecha = MesNombreAbrev[Number(d.getMonth())] + ' ' + Dia + ', ' + Hora + ':' + Minuto + ' ' + Meridiano;
            break;
        case 'CorteHora':
            Fecha = Hora + ':' + Minuto + ' ' + Meridiano;
            break;
        case 'HoraMinuto':
            Fecha = HoraCompleto + ':' + Minuto;
            break;
        case 'CorteDia':
            Fecha = Dia + ' ' + MesNombreAbrev[Number(d.getMonth())] + ' ' + d.getFullYear() + ', ' + Hora + ':' + Minuto + ' ' + Meridiano;
            break;
        case 'DiaMesNombrAbrev':
            Fecha = Dia + ' ' + MesNombreAbrev[Number(d.getMonth())];
            break;
    }

    return isNaN(d.getTime()) ? DateSent : Fecha;
}
export function validEmail(email) {
    let re =
        /^(([^<>()[\]\\.,;:\s@"]+(.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
}

/**
 * Returns the current date in the format 'YYYY-MM-DD'.
 * @returns {string} The current date in the format 'YYYY-MM-DD'.
 */
export function fHoy(): string {
    const d = new Date();
    const Dia = d.getDate().toLocaleString('en-US', {
        minimumIntegerDigits: 2,
        useGrouping: false,
    });
    const Mes = (d.getMonth() + 1).toLocaleString('en-US', {
        minimumIntegerDigits: 2,
        useGrouping: false,
    });

    return `${d.getFullYear()}-${Mes}-${Dia}`;
}
/**
 * Muestra una ventana modal de Swal personalizada con la configuración proporcionada.
 *
 * @param {object} oConfig - El objeto de configuración para la ventana modal de Swal.
 * @param {string} oConfig.title - Título de la ventana modal.
 * @param {string} [oConfig.message] - Contenido de la ventana modal.
 * @param {'success' | 'error' | 'warning' | 'info' | 'question'} [oConfig.icon] - Icono de la ventana modal.
 * @param {string} [oConfig.confirmButtonText] - Texto del botón de confirmación.
 * @param {string} [oConfig.customClass] - Clase personalizada para el estilo.
 */
export function customSwal(oConfig: {
    title: string;
    message?: string;
    icon?: 'success' | 'error' | 'warning' | 'info' | 'question';
    confirmButtonText?: string;
    denyButtonText?: string;
    denyButtonColor?: string;
    showDenyButton?: boolean;
    customClass?: string;
    reverseButtons?: boolean;
    useIconAnimation?: boolean;
    thenFunction?: (result: any) => void;
}) {
    Swal.fire({
        title: oConfig.title, // Título de la ventana modal
        text: oConfig.message, // Contenido de la ventana modal
        icon: oConfig.icon, // Icono de la ventana modal
        confirmButtonText: oConfig?.confirmButtonText || 'Aceptar', // Texto del botón de confirmación
        showDenyButton: oConfig?.showDenyButton || false,
        denyButtonText: oConfig?.denyButtonText || `Cancelar`,
        denyButtonColor: oConfig?.denyButtonColor || '#dc3741',
        customClass: { popup: oConfig?.customClass || 'sweet-alerts' },
        reverseButtons: oConfig?.reverseButtons || true,
        showClass: {
            popup: 'swal2-show', // ANIMACION FADE-IN DE LA MODAL
            backdrop: 'swal2-backdrop-show', // ANIMACION FADE-IN DEL BACKDROP
            icon: oConfig.useIconAnimation === true ? 'swal2-icon-show' : '', // CONTROL DE LA ANIMACION DE ENTRADA DEL ICONO
        },
        hideClass: {
            popup: 'swal2-hide', // ANIMACION FADE-OUT DE LA MODAL
            backdrop: 'swal2-backdrop-hide', // ANIMACION FADE-OUT DEL BACKDROP
            icon: oConfig.useIconAnimation === true ? 'swal2-icon-hide' : '', // CONTROL DE LA ANIMACION DE SALIDA DEL ICONO
        },
    }).then((result) => {
        if (oConfig?.thenFunction) {
            oConfig.thenFunction(result);
        }
    });
}

/**
Crea una ventana modal de acción tomada con la configuración proporcionada.
@param {object} oConfig - El objeto de configuración para la ventana modal de acción tomada.
@param {string} oConfig.title - Título de la ventana modal.
@param {string} [oConfig.message] - Contenido de la ventana modal.
@param {'success' | 'error' | 'warning' | 'info' | 'question'} [oConfig.icon] - Icono de la ventana modal.
@param {string} oConfig.position - Posición de la ventana modal.
@param {number} oConfig.timer - Tiempo de duración de la ventana modal.
@param {string} [oConfig.padding] - Relleno de la ventana modal.
@param {string} [oConfig.customClass] - Clase personalizada para el estilo. */
export const showActionTakenModal = (oConfig: {
    title: string;
    message?: string;
    icon?: 'success' | 'error' | 'warning' | 'info' | 'question';
    position?: string;
    timer?: number;
    padding?: string;
    customClass?: string;
}) => {
    const toast = Swal.mixin({
        toast: true,
        position: (oConfig.position as SweetAlertPosition) || 'top-end',
        showConfirmButton: false,
        timer: oConfig.timer || 3000,
        padding: oConfig.padding || '2em',
        customClass: typeof oConfig.customClass === 'string' ? { popup: oConfig.customClass } : oConfig.customClass || { popup: 'sweet-alerts' },
    });
    toast.fire({
        icon: oConfig.icon || 'success',
        title: oConfig.title || '',
        padding: oConfig.padding || '2em',
        customClass: typeof oConfig.customClass === 'string' ? { popup: oConfig.customClass } : oConfig.customClass || { popup: 'sweet-alerts' },
    });
};
