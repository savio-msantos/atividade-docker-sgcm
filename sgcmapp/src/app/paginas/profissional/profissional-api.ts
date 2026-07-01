import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Profissional } from './profissional';

@Injectable({
  providedIn: 'root',
})
export class ProfissionalApi {
  private http = inject(HttpClient);
  private apiUrl = `${environment.API_URL}/profissional`;

  consultar(termoBusca?: string): Observable<Profissional[]> {
    let url = `${this.apiUrl}/consultar`;
    let parametros = new HttpParams();

    if (termoBusca) {
      parametros = parametros.set('termoBusca', termoBusca);
    }

    return this.http.get<Profissional[]>(url, { params: parametros });
  }
}
