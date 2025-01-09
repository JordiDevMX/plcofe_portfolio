/**
 * Created by Jorge Muniz.
 * Date: 2023-04-03
 * Time: 08:15 AM
 */
import Swal from 'sweetalert2';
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
export function formatMoney(nCantidad: any): string {
    if (nCantidad !== null && typeof nCantidad !== 'number') {
        throw new TypeError('nCantidad must be a number or null');
    }

    let nCantidadProcesa: number = nCantidad === null ? 0 : Number(nCantidad);
    let nDecimales: number = countDecimals(nCantidadProcesa) > 2 ? 3 : 2;
    let numero: string = nCantidadProcesa.toString();
    let cantidad: string = numero.split('.')[0] || '';
    let cents: string = (numero.split('.')[1] || '').padEnd(2, '0');
    cents = Number(cents.slice(0, nDecimales)).toString().padStart(nDecimales, '0');
    cantidad = cantidad
        .split('')
        .reverse()
        .join('')
        .replace(/(\d{3}(?!$))/g, '$1,')
        .split('')
        .reverse()
        .join('');

    return isNaN(nCantidad) ? nCantidad.toString() : '$ ' + cantidad + (cents !== '00' ? '.' + cents : '');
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
        | 'DiaNombreAbrev'
        | 'DiaNombreCompleto'
        | 'Recibo'
        | 'Chat'
        | 'CorteHora'
        | 'HoraMinuto'
        | 'CorteDia'
        | 'DiaMesNombrAbrev',
    DateSent: string | null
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
 * Displays a custom Swal modal with the provided configuration.
 *
 * @param {object} oConfig - The configuration object for the Swal modal.
 * @param {string} oConfig.title - Title of the modal.
 * @param {string} [oConfig.message] - Content of the modal.
 * @param {'success' | 'error' | 'warning' | 'info' | 'question'} [oConfig.icon] - Icon of the modal.
 * @param {string} [oConfig.confirmButtonText] - Text of the confirm button.
 * @param {string} [oConfig.customClass] - Custom class for styling.
 */
export function customSwal(oConfig: {
    title: string;
    message?: string;
    icon?: 'success' | 'error' | 'warning' | 'info' | 'question';
    confirmButtonText?: string;
    denyButtonText?: string;
    showDenyButton?: boolean;
    customClass?: string;
    thenFunction?: (result: any) => void;
}) {
    Swal.fire({
        title: oConfig.title, // Title of the modal
        text: oConfig.message, // Content of the modal
        icon: oConfig.icon, // Icon of the modal
        confirmButtonText: oConfig?.confirmButtonText || 'Aceptar', // Text of the confirm button
        showDenyButton: oConfig?.showDenyButton || false,
        denyButtonText: oConfig?.denyButtonText || `Cancelar`,
        customClass: oConfig?.customClass || 'sweet-alerts', // Custom class for styling
        animation: false,
    }).then((result) => {
        if (oConfig?.thenFunction) {
            oConfig.thenFunction(result);
        }
    });
}
