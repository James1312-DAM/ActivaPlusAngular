import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Actividad } from '../../entity/actividad';
import { ActividadService } from '../../service/actividad-service';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-actividades',
  templateUrl: './actividades.html',
})
export class Actividades implements OnInit {
  actividades: Actividad[] = [];
  cdr = inject(ChangeDetectorRef);

  constructor(private actividadService: ActividadService) { }

  ngOnInit(): void {
    this.actividadService.getActividades().subscribe({
      next: (data: Actividad[]) => {
        this.actividades = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar las actividades:', err)
    });
  }
}