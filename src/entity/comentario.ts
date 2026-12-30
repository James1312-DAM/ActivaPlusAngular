import { Solicitud } from './solicitud';

export class Comentario {
    private _id: number;
    private _contenido: string;
    private _valoracion: number;
    private _solicitud: Solicitud;

    constructor(id: number, contenido: string, valoracion: number, solicitud: Solicitud) {
        this._id = id;
        this._contenido = contenido;
        this._valoracion = valoracion;
        this._solicitud = solicitud;
    }

    public get id(): number {
        return this._id;
    }

    public get contenido(): string {
        return this._contenido;
    }

    public get valoracion(): number {
        return this._valoracion;
    }

    public get solicitud(): Solicitud {
        return this._solicitud;
    }

    public set id(value: number) {
        this._id = value;
    }

    public set contenido(value: string) {
        this._contenido = value;
    }

    public set valoracion(value: number) {
        this._valoracion = value;
    }

    public set solicitud(value: Solicitud) {
        this._solicitud = value;
    }
}