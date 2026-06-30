import { Component } from '@angular/core';
import { BarraComandos } from '../../../compartilhado/componentes/barra-comandos/barra-comandos';

@Component({
  selector: 'app-atendimento-list',
  imports: [BarraComandos],
  templateUrl: './atendimento-list.html',
  styles: `
    ::ng-deep  div#comandos a.botao { visibility: hidden; }
  `,
})
export class AtendimentoList {}
