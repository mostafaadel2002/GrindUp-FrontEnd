import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyCustomPlans } from './my-custom-plans';

describe('MyCustomPlans', () => {
  let component: MyCustomPlans;
  let fixture: ComponentFixture<MyCustomPlans>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyCustomPlans]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyCustomPlans);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
