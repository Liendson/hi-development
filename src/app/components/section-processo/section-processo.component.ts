import { Component, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAnglesRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-section-processo',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './section-processo.component.html',
  styleUrl: './section-processo.component.scss',
})
export class SectionProcessoComponent {

  public title = input<string>("");
  public faAnglesRight = faAnglesRight;
  public contentList = [
    {
      id: 'Passo 1',
      title: 'Você nos informa qual tipo de site precisa',
      content: 'Ainda não sabe qual? Não se preocupa, nós te ajudamos a escolher conforme a sua necessidade!'
    },
    {
      id: 'Passo 2',
      title: 'Layout exclusivo ou modelo pré-definido?',
      content: 'Opte por utilizar um template já pronto ou por um site 100% personalizado para a sua marca!'
    },
    {
      id: 'Passo 3',
      title: 'Pronto... Seu site já está no forno!',
      content: 'Com todas as informações reunidas e contrato assinado, nossa equipe já inicia a produção!'
    }
  ]

}
