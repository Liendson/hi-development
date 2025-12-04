import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { CardContentSection } from './shared/card-content-section.model';

@Component({
  selector: 'app-section-projetos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-projetos.component.html',
  styleUrl: './section-projetos.component.scss',
})
export class SectionProjetosComponent {

  public title = input<string>("");
  public cards: CardContentSection[] = [
    {
      title: 'Le Berto Clinique',
      image: '../../../assets/images/leberto-clinique.png',
      subtitle: 'Especializada em Estética Regenerativa'
    },
    {
      title: 'Davi Colombo',
      image: '../../../assets/images/davicolombo.png',
      subtitle: 'Venda de eBook com foco no público masculino',
    }
  ];

}
