export class Actor {
    private _id: number;
    private _rol: string;
    private _nombreUsuario: string;
    private _nombre: string;
    private _apellidos: string;
    private _fechaNacimiento: string;
    private _fotografia: string;
    private _correo: string;
    private _contrasena: string;

    constructor(id: number, rol: string, nombreUsuario: string, nombre: string, apellidos: string, fechaNacimiento: string, fotografia: string, correo: string, contrasena: string) {
        this._id = id;
        this._rol = rol;
        this._nombreUsuario = nombreUsuario;
        this._nombre = nombre;
        this._apellidos = apellidos;
        this._fechaNacimiento = fechaNacimiento;
        this._fotografia = fotografia;
        this._correo = correo;
        this._contrasena = contrasena;
    }

    public get id(): number {
        return this._id;
    }

    public get rol(): string {
        return this._rol;
    }

    public get nombreUsuario(): string {
        return this._nombreUsuario;
    }

    public get nombre(): string {
        return this._nombre;
    }

    public get apellidos(): string {
        return this._apellidos;
    }

    public get fechaNacimiento(): string {
        return this._fechaNacimiento;
    }

    public get fotografia(): string {
        return this._fotografia;
    }

    public get correo(): string {
        return this._correo;
    }

    public get contrasena(): string {
        return this._contrasena;
    }

    public set id(value: number) {
        this._id = value;
    }

    public set rol(value: string) {
        this._rol = value;
    }

    public set nombreUsuario(value: string) {
        this._nombreUsuario = value;
    }

    public set nombre(value: string) {
        this._nombre = value;
    }

    public set apellidos(value: string) {
        this._apellidos = value;
    }

    public set fechaNacimiento(value: string) {
        this._fechaNacimiento = value;
    }

    public set fotografia(value: string) {
        this._fotografia = value;
    }

    public set correo(value: string) {
        this._correo = value;
    }

    public set contrasena(value: string) {
        this._contrasena = value;
    }
}