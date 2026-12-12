import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaEnlace } from './tarjeta-enlace';

describe('TarjetaEnlace', () => {
  let component: TarjetaEnlace;
  let fixture: ComponentFixture<TarjetaEnlace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaEnlace],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaEnlace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
