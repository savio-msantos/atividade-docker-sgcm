import { DatePipe, SlicePipe, NgClass } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Atendimento } from '../atendimento';
import { BarraComandos } from '../../../compartilhado/componentes/barra-comandos/barra-comandos';
import { AtendimentoApi } from '../atendimento-api';

@Component({
  selector: 'app-agenda-list',
  imports: [DatePipe, SlicePipe, NgClass, BarraComandos],
  templateUrl: './agenda-list.html',
  styles: ``,
})
export class AgendaList implements OnInit {
  private servico = inject(AtendimentoApi);

  registros = signal<Atendimento[]>([]);

  ngOnInit(): void {
    this.consultar();
  }

  consultar(termoBusca?: string): void {
    const status = ['AGENDADO', 'CONFIRMADO'];
    this.servico.consultar(termoBusca, status).subscribe({
      next: resposta => this.registros.set(resposta)
    });
  }
  
  remover(id: number): void {
    console.log('Remover', id);
  }

  atualizarStatus(id: number): void {
    console.log('Atualizar status', id);
  }
}
