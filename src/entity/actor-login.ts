export class ActorLogin {
    private _nombreUsuario: string;
    private _contrasena: string;

    constructor(nombreUsuario: string, contrasena: string) {
        this._nombreUsuario = nombreUsuario;
        this._contrasena = contrasena;
    }

    public get nombreUsuario(): string {
        return this._nombreUsuario;
    }

    public get contrasena(): string {
        return this._contrasena;
    }

    public set nombreUsuario(value: string) {
        this._nombreUsuario = value;
    }

    public set contrasena(value: string) {
        this._contrasena = value;
    }
}