


export class NotificacionOutputDTO {
    id: Number;
    mensaje: string;
    fechaAlta: Date;
    leida: boolean;
    fechaLeida?: Date;

    constructor(id: Number, mensaje: string, fechaAlta: Date, leida: boolean, fechaLeida?: Date) {
        this.id = id
        this.mensaje = mensaje;
        this.fechaAlta = fechaAlta;
        this.leida = leida;
        this.fechaLeida = fechaLeida;
    }
} 