import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionOrcamentoComponent } from './section-orcamento.component';

describe('SectionOrcamento', () => {
  let component: SectionOrcamentoComponent;
  let fixture: ComponentFixture<SectionOrcamentoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionOrcamentoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionOrcamentoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
