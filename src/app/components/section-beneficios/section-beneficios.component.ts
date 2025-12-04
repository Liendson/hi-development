import { Component, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CardBeneficioComponent } from "./card-beneficio-component/card-beneficio.component";

@Component({
  selector: 'app-section-beneficios',
  standalone: true,
  imports: [FontAwesomeModule, CardBeneficioComponent],
  templateUrl: './section-beneficios.component.html',
  styleUrl: './section-beneficios.component.scss',
})
export class SectionBeneficiosComponent {

  public title = input<string>("");

}
