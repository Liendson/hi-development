import { Component, signal } from '@angular/core';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from "./components/header/header.component";
import { SectionBeneficiosComponent } from './components/section-beneficios/section-beneficios.component';
import { SectionOrcamentoComponent } from './components/section-orcamento/section-orcamento.component';
import { SectionProcessoComponent } from './components/section-processo/section-processo.component';
import { SectionProjetosComponent } from './components/section-projetos/section-projetos.component';
import { SectionServicosComponent } from './components/section-servicos/section-servicos.component';

const imports = [
  FooterComponent,
  HeaderComponent,
  SectionBeneficiosComponent,
  SectionOrcamentoComponent,
  SectionProcessoComponent,
  SectionProjetosComponent,
  SectionServicosComponent,
];

@Component({
  selector: 'app-root',
  imports,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('hi-development');
}
