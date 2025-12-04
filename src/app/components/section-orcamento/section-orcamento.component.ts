import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-orcamento',
  standalone: true,
  templateUrl: './section-orcamento.component.html',
  styleUrl: './section-orcamento.component.scss',
})
export class SectionOrcamentoComponent {

  public title = input<string>("");

}
