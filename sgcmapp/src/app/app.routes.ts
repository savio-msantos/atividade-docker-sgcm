import { Routes } from '@angular/router';
import { AgendaList } from './paginas/atendimento/agenda-list/agenda-list';
import { AgendaForm } from './paginas/atendimento/agenda-form/agenda-form';
import { AtendimentoList } from './paginas/atendimento/atendimento-list/atendimento-list';

export const routes: Routes = [
  { path: 'agenda-list', component: AgendaList },
  { path: 'agenda-form', component: AgendaForm },
  { path: 'atendimento', component: AtendimentoList }
];
