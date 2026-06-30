import { DatePipe, SlicePipe, NgClass } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Atendimento } from '../atendimento';
import { BarraComandos } from '../../../compartilhado/componentes/barra-comandos/barra-comandos';

@Component({
  selector: 'app-agenda-list',
  imports: [DatePipe, SlicePipe, NgClass, BarraComandos],
  templateUrl: './agenda-list.html',
  styles: ``,
})
export class AgendaList implements OnInit {
  registros = signal<Atendimento[]>([]);

  ngOnInit(): void {
    this.consultar();
  }

  consultar(termoBusca?: string): void {
    console.log(termoBusca);
    fetch('./json/agendamentos.json')
      .then(resposta => resposta.json())
      .then(dados => this.registros.set(dados));
  }
  
  remover(id: number): void {
    console.log('Remover', id);
  }

  atualizarStatus(id: number): void {
    console.log('Atualizar status', id);
  }
}
