import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../app/api-url';
import { Actividad } from '../entity/actividad';

@Injectable({ providedIn: 'root' })
export class ActividadService {
    constructor(private httpClient: HttpClient) { }

    // GET /activities (público): solo las abiertas
    getActividades(): Observable<Actividad[]> {
        return this.httpClient.get<Actividad[]>(API_URL + "/activities");
    }

    // GET /activities/{id} (público)
    getActividad(id: number): Observable<Actividad> {
        return this.httpClient.get<Actividad>(API_URL + "/activities/" + id);
    }

    // POST /activities (administrador)
    crear(actividad: Actividad): Observable<Actividad> {
        return this.httpClient.post<Actividad>(API_URL + "/activities", actividad);
    }

    // PUT /activities/{id} (administrador)
    modificar(id: number, actividad: Actividad): Observable<Actividad> {
        return this.httpClient.put<Actividad>(API_URL + "/activities/" + id, actividad);
    }

    // DELETE /activities/{id} (administrador): 204 sin cuerpo
    borrar(id: number): Observable<void> {
        return this.httpClient.delete<void>(API_URL + "/activities/" + id);
    }

    // POST /activities/{id}/solicitudes (usuario): 201 sin cuerpo
    solicitar(id: number): Observable<void> {
        return this.httpClient.post<void>(API_URL + "/activities/" + id + "/solicitudes", {});
    }
}