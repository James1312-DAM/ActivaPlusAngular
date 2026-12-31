import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Actividad } from '../../entity/actividad';
import { ActividadService } from '../../service/actividad-service';
import { SesionService } from '../../service/sesion-service';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-admin-actividades',
  templateUrl: './admin-actividades.html',
})
export class AdminActividades implements OnInit {
  actividades: Actividad[] = [];
  mensajeOk: string = '';
  mensajeError: string = '';
  cdr = inject(ChangeDetectorRef);

  constructor(private actividadService: ActividadService, public sesion: SesionService) { }

  ngOnInit(): void {
    if (!this.sesion.esAdmin()) {
      return;
    }
    this.actividadService.getActividades().subscribe({
      next: (data: Actividad[]) => {
        this.actividades = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar las actividades:', err);
        this.mensajeError = 'No se han podido cargar las actividades.';
        this.cdr.detectChanges();
      }
    });
  }

  borrar(actividad: Actividad): void {
    if (!confirm('¿Seguro que quieres borrar "' + actividad.nombre + '"? También se borrarán sus solicitudes.')) {
      return;
    }
    this.mensajeOk = '';
    this.mensajeError = '';
    this.actividadService.borrar(actividad.id).subscribe({
      next: () => {
        this.actividades = this.actividades.filter(a => a.id !== actividad.id);
        this.mensajeOk = 'Actividad borrada.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al borrar la actividad:', err);
        if (err.status === 404) {
          this.mensajeError = 'La actividad ya no existe.';
        } else if (err.status === 403 || err.status === 401) {
          this.mensajeError = 'No tienes permiso para borrar actividades.';
        } else {
          this.mensajeError = 'No se ha podido borrar la actividad.';
        }
        this.cdr.detectChanges();
      }
    });
  }
}