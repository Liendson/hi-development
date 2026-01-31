import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardBeneficioComponent } from './card-beneficio.component';

describe('CardBeneficioComponent', () => {
  let component: CardBeneficioComponent;
  let fixture: ComponentFixture<CardBeneficioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardBeneficioComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardBeneficioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
