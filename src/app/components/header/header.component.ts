import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly logoPath = signal('../assets/images/logo-hi-development.png');
  protected readonly title = signal('Tire as suas ideias do papel');
  protected readonly subtitle = signal('Juntos, criaremos a solução que o seu site merece');
  protected readonly btnText = signal('SOLICITAR ORÇAMENTO');

  public menuItems = signal([
    {
      text: 'Serviços',
      href: '#servicos'
    },
    {
      text: 'Portfólio',
      href: '#portifolio'
    },
    {
      text: 'Contato',
      href: '#contato'
    }
  ]);

  doButtonAction() {
    // TODO:
  }
}
