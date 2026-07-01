import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Convenio } from './convenio';

@Injectable({
  providedIn: 'root',
})
export class ConvenioApi {
  private http = inject(HttpClient);
  private apiUrl = `${environment.API_URL}/convenio`;

  consultar(termoBusca?: string): Observable<Convenio[]> {
    let url = `${this.apiUrl}/consultar`;
    let parametros = new HttpParams();

    if (termoBusca) {
      parametros = parametros.set('termoBusca', termoBusca);
    }

    return this.http.get<Convenio[]>(url, { params: parametros });
  }
}
