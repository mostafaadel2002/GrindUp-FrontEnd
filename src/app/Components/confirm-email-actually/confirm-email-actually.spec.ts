import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmEmailActually } from './confirm-email-actually';

describe('ConfirmEmailActually', () => {
  let component: ConfirmEmailActually;
  let fixture: ComponentFixture<ConfirmEmailActually>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmEmailActually]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmEmailActually);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
