export class Actividad {
    private _id: number;
    private _nombre: string;
    private _descripcion: string;
    private _fecha: string;
    private _horaInicio: string;
    private _horaFinalizacion: string;
    private _ubicacion: string;
    private _maximosParticipantes: number;
    private _estadoActividad: string;

    constructor(id: number, nombre: string, descripcion: string, fecha: string, horaInicio: string, horaFinalizacion: string, ubicacion: string, maximosParticipantes: number, estadoActividad: string) {
        this._id = id;
        this._nombre = nombre;
        this._descripcion = descripcion;
        this._fecha = fecha;
        this._horaInicio = horaInicio;
        this._horaFinalizacion = horaFinalizacion;
        this._ubicacion = ubicacion;
        this._maximosParticipantes = maximosParticipantes;
        this._estadoActividad = estadoActividad;
    }

    public get id(): number {
        return this._id;
    }

    public get nombre(): string {
        return this._nombre;
    }

    public get descripcion(): string {
        return this._descripcion;
    }

    public get fecha(): string {
        return this._fecha;
    }

    public get horaInicio(): string {
        return this._horaInicio;
    }

    public get horaFinalizacion(): string {
        return this._horaFinalizacion;
    }

    public get ubicacion(): string {
        return this._ubicacion;
    }

    public get maximosParticipantes(): number {
        return this._maximosParticipantes;
    }

    public get estadoActividad(): string {
        return this._estadoActividad;
    }

    public set id(value: number) {
        this._id = value;
    }

    public set nombre(value: string) {
        this._nombre = value;
    }

    public set descripcion(value: string) {
        this._descripcion = value;
    }

    public set fecha(value: string) {
        this._fecha = value;
    }

    public set horaInicio(value: string) {
        this._horaInicio = value;
    }

    public set horaFinalizacion(value: string) {
        this._horaFinalizacion = value;
    }

    public set ubicacion(value: string) {
        this._ubicacion = value;
    }

    public set maximosParticipantes(value: number) {
        this._maximosParticipantes = value;
    }

    public set estadoActividad(value: string) {
        this._estadoActividad = value;
    }
}