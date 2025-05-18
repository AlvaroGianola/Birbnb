


export class NotificacionOutputDTO {
    id: Number;
    mensaje: string;
    usuarioId: string;
    fechaAlta: Date;
    leida: boolean;
    fechaLeida?: Date;

    constructor(id: Number, mensaje: string, usuarioId: string, fechaAlta: Date, leida: boolean, fechaLeida?: Date) {
        this.id = id
        this.mensaje = mensaje;
        this.usuarioId = usuarioId;
        this.fechaAlta = fechaAlta;
        this.leida = leida;
        this.fechaLeida = fechaLeida;
    }
} 