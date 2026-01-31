import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-section-servicos',
  standalone: true,
  templateUrl: './section-servicos.component.html',
  styleUrl: './section-servicos.component.scss',
})
export class SectionServicosComponent {

  public title = input<string>("");

  public contentTitle = signal<string>("A Hi Desenvolvimento é uma startup especializada em confecções de sites e desenvolvimento web em geral, utilizando modelos pré-definidos ou fazendo um totalmente personalizado do zero");
  public contentSubtitle = signal<string>("Nosso propósito é mostrar ao mundo todo o potencial da sua marca através da criação de:");

  public cardItems = signal([
    { title: 'Sites Institucionais' },
    { title: 'Landing Pages' },
    { title: 'Sistemas Web Personalizados' },
    { title: 'Aplicativos Mobile' },
    { title: 'Lojas Virtuais' }
  ]);

}
