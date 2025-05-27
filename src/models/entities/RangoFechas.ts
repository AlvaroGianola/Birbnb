export class RangoFechas {
	fechaInicio: Date;
	fechaFin: Date;

	constructor(fechaInicio: Date, fechaFin: Date) {
		this.fechaFin = fechaFin;
		this.fechaInicio = fechaInicio;
	}


	seSuperponeCon(otroRangoFechas: RangoFechas): boolean {
		return (
			this.fechaFin >= otroRangoFechas.fechaInicio &&
			this.fechaInicio <= otroRangoFechas.fechaFin
		);
	}
}
