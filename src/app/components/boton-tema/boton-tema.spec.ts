import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonTema } from './boton-tema';

describe('BotonTema', () => {
  let component: BotonTema;
  let fixture: ComponentFixture<BotonTema>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonTema],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonTema);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
