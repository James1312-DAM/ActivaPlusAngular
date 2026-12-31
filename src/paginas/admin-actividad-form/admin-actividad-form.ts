import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ActividadService } from '../../service/actividad-service';
import { SesionService } from '../../service/sesion-service';
import { Actividad } from '../../entity/actividad';

@Component({
  selector: 'app-admin-actividad-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-actividad-form.html'
})
export class AdminActividadForm {
  id: string | null = null;
  mensajeError: string = '';

  actividadForm = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
    descripcion: new FormControl('', [Validators.required]),
    fecha: new FormControl('', [Validators.required]),
    horaInicio: new FormControl('', [Validators.required]),
    horaFinalizacion: new FormControl('', [Validators.required]),
    ubicacion: new FormControl('', [Validators.required]),
    maximosParticipantes: new FormControl(1, [Validators.required, Validators.min(1)]),
    estadoActividad: new FormControl('ABIERTA', [Validators.required])
  });

  constructor(
    public sesion: SesionService,
    private actividadService: ActividadService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.actividadService.getActividad(Number(this.id)).subscribe({
        next: (data) => {
          const d: any = data;
          this.actividadForm.patchValue({
            ...d,
            horaInicio: d.horaInicio.substring(11, 16),
            horaFinalizacion: d.horaFinalizacion.substring(11, 16)
          });
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.mensajeError = 'No se ha podido cargar la actividad.';
          this.cdr.detectChanges();
        }
      });
    }
  }

  guardar(): void {
    this.mensajeError = '';
    if (this.actividadForm.invalid) {
      this.actividadForm.markAllAsTouched();
      return;
    }
    const f = this.actividadForm.value;
    if (f.horaFinalizacion! <= f.horaInicio!) {
      this.mensajeError = 'La hora de finalización debe ser posterior a la de inicio.';
      return;
    }

    const actividad = {
      ...f,
      horaInicio: f.fecha + 'T' + f.horaInicio + ':00',
      horaFinalizacion: f.fecha + 'T' + f.horaFinalizacion + ':00'
    } as unknown as Actividad; 
    
    const peticion = this.id
      ? this.actividadService.modificar(Number(this.id), actividad)
      : this.actividadService.crear(actividad);

    peticion.subscribe({
      next: () => this.router.navigate(['/admin/actividades']),
      error: (err) => {
        console.error(err);
        if (err.status == 400) this.mensajeError = 'Datos no válidos. Revisa el formulario.';
        else if (err.status == 403 || err.status == 401) this.mensajeError = 'No tienes permiso para hacer esto.';
        else if (err.status == 404) this.mensajeError = 'La actividad no existe.';
        else this.mensajeError = 'Ha ocurrido un error.';
        this.cdr.detectChanges();
      }
    });
  }
}