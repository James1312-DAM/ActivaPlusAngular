import { Injectable, signal } from '@angular/core';

// Guarda el token y el rol en sessionStorage
// y expone el rol como signal para que la navbar se actualice sola.
@Injectable({ providedIn: 'root' })
export class SesionService {
    rol = signal<string | null>(sessionStorage.getItem("rol"));

    guardar(token: string, rol: string) {
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("rol", rol);
        this.rol.set(rol);
    }

    cerrar() {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("rol");
        this.rol.set(null);
    }

    estaLogueado(): boolean { return this.rol() != null; }
    esUsuario(): boolean { return this.rol() === "USUARIO"; }
    esAdmin(): boolean { return this.rol() === "ADMINISTRADOR"; }
}