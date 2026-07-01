import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Paciente } from './paciente';

@Injectable({
  providedIn: 'root',
})
export class PacienteApi {
  private http = inject(HttpClient);
  private apiUrl = `${environment.API_URL}/paciente`;

  consultar(termoBusca?: string): Observable<Paciente[]> {
    let url = `${this.apiUrl}/consultar`;
    let parametros = new HttpParams();

    if (termoBusca) {
      parametros = parametros.set('termoBusca', termoBusca);
    }

    return this.http.get<Paciente[]>(url, { params: parametros });
  }
}
