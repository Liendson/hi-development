import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionProcessoComponent } from './section-processo.component';

describe('SectionProcesso', () => {
  let component: SectionProcessoComponent;
  let fixture: ComponentFixture<SectionProcessoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionProcessoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionProcessoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
