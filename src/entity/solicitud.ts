import { Actor } from './actor';
import { Actividad } from './actividad';
import { Comentario } from './comentario';

export class Solicitud {
    private _id: number;
    private _fechaSolicitud: string;
    private _tipoSolicitud: string;
    private _usuario: Actor;
    private _actividad: Actividad;
    private _comentarios: Comentario[];

    constructor(id: number, fechaSolicitud: string, tipoSolicitud: string, usuario: Actor, actividad: Actividad, comentarios: Comentario[]) {
        this._id = id;
        this._fechaSolicitud = fechaSolicitud;
        this._tipoSolicitud = tipoSolicitud;
        this._usuario = usuario;
        this._actividad = actividad;
        this._comentarios = comentarios;
    }

    public get id(): number {
        return this._id;
    }

    public get fechaSolicitud(): string {
        return this._fechaSolicitud;
    }

    public get tipoSolicitud(): string {
        return this._tipoSolicitud;
    }

    public get usuario(): Actor {
        return this._usuario;
    }

    public get actividad(): Actividad {
        return this._actividad;
    }

    public get comentarios(): Comentario[] {
        return this._comentarios;
    }

    public set id(value: number) {
        this._id = value;
    }

    public set fechaSolicitud(value: string) {
        this._fechaSolicitud = value;
    }

    public set tipoSolicitud(value: string) {
        this._tipoSolicitud = value;
    }

    public set usuario(value: Actor) {
        this._usuario = value;
    }

    public set actividad(value: Actividad) {
        this._actividad = value;
    }

    public set comentarios(value: Comentario[]) {
        this._comentarios = value;
    }
}