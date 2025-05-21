


export class NotificacionOutputDTO {
    id: Number;
    mensaje: string;
    idUsuario: string;
    fechaAlta: Date;
    leida: boolean;
    fechaLeida?: Date;

    constructor(id: Number, mensaje: string, idUsuario: string, fechaAlta: Date, leida: boolean, fechaLeida?: Date) {
        this.id = id
        this.mensaje = mensaje;
        this.idUsuario = idUsuario;
        this.fechaAlta = fechaAlta;
        this.leida = leida;
        this.fechaLeida = fechaLeida;
    }
} 