import { Component, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CardBeneficioComponent } from "./card-beneficio-component/card-beneficio.component";
import { faChartLine, faClock, faDiagramProject, faSackDollar, faShieldHalved, faSliders } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-section-beneficios',
  standalone: true,
  imports: [FontAwesomeModule, CardBeneficioComponent],
  templateUrl: './section-beneficios.component.html',
  styleUrl: './section-beneficios.component.scss',
})
export class SectionBeneficiosComponent {

  public title = input<string>("");
  public faClock = faClock;
  public faShieldHalved = faShieldHalved;
  public faChartLine = faChartLine;
  public faSackDollar = faSackDollar;
  public faSliders = faSliders;
  public faDiagramProject = faDiagramProject;

}
