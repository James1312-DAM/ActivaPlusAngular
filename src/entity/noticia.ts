export class Noticia {
    private _id: number;
    private _titulo: string;
    private _contenido: string;
    private _fechaPublicacion: string;
    private _imagen: string;

    constructor(id: number, titulo: string, contenido: string, fechaPublicacion: string, imagen: string) {
        this._id = id;
        this._titulo = titulo;
        this._contenido = contenido;
        this._fechaPublicacion = fechaPublicacion;
        this._imagen = imagen;
    }

    public get id(): number {
        return this._id;
    }

    public get titulo(): string {
        return this._titulo;
    }

    public get contenido(): string {
        return this._contenido;
    }

    public get fechaPublicacion(): string {
        return this._fechaPublicacion;
    }

    public get imagen(): string {
        return this._imagen;
    }

    public set id(value: number) {
        this._id = value;
    }

    public set titulo(value: string) {
        this._titulo = value;
    }

    public set contenido(value: string) {
        this._contenido = value;
    }

    public set fechaPublicacion(value: string) {
        this._fechaPublicacion = value;
    }

    public set imagen(value: string) {
        this._imagen = value;
    }
}