import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Actividad } from '../../entity/actividad';
import { ActividadService } from '../../service/actividad-service';
import { SesionService } from '../../service/sesion-service';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-actividad-detalle',
  templateUrl: './actividad-detalle.html',
})
export class ActividadDetalle implements OnInit {
  actividad: Actividad | null = null;
  mensajeOk: string = '';
  mensajeError: string = '';
  cdr = inject(ChangeDetectorRef);

  constructor(
    private route: ActivatedRoute,
    private actividadService: ActividadService,
    public sesion: SesionService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.actividadService.getActividad(id).subscribe({
      next: (data: Actividad) => {
        this.actividad = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar la actividad:', err);
        if (err.status === 404) {
          this.mensajeError = 'La actividad no existe o ya no está disponible.';
        } else {
          this.mensajeError = 'No se ha podido cargar la actividad.';
        }
        this.cdr.detectChanges();
      }
    });
  }

  solicitar(): void {
    this.mensajeOk = '';
    this.mensajeError = '';
    this.actividadService.solicitar(this.actividad!.id).subscribe({
      next: () => {
        this.mensajeOk = 'Solicitud enviada. Queda pendiente de aprobación.';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al solicitar la inscripción:', err);
        if (err.status === 409) {
          this.mensajeError = 'No se puede solicitar: ya la solicitaste, está llena o no está abierta.';
        } else if (err.status === 403 || err.status === 401) {
          this.mensajeError = 'Tienes que iniciar sesión como usuario para inscribirte.';
        } else if (err.status === 404) {
          this.mensajeError = 'La actividad ya no existe.';
        } else {
          this.mensajeError = 'No se ha podido enviar la solicitud.';
        }
        this.cdr.detectChanges();
      }
    });
  }
}