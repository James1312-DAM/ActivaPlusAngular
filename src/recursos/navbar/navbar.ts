import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SesionService } from '../../service/sesion-service';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class Navbar {
  constructor(public sesion: SesionService, private router: Router) { }

  cerrarSesion() {
    this.sesion.cerrar();
    this.router.navigate(['/login']);
  }

}
