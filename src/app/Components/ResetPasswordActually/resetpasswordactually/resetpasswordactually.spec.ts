import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Resetpasswordactually } from './resetpasswordactually';

describe('Resetpasswordactually', () => {
  let component: Resetpasswordactually;
  let fixture: ComponentFixture<Resetpasswordactually>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resetpasswordactually]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Resetpasswordactually);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
