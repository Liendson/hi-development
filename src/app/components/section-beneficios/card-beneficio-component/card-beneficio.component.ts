import { Component, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CardContentBeneficio } from './shared/card-content-beneficio.model';

@Component({
  selector: 'app-card-beneficio-component',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './card-beneficio.component.html',
  styleUrl: './card-beneficio.component.scss',
})
export class CardBeneficioComponent {

  public card = input.required<CardContentBeneficio>();

}
