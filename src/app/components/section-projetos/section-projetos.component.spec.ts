import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionProjetosComponent } from './section-projetos.component';

describe('SectionProjetos', () => {
  let component: SectionProjetosComponent;
  let fixture: ComponentFixture<SectionProjetosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionProjetosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionProjetosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
