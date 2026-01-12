import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authGuaerdGuard } from './auth-guaerd-guard';

describe('authGuaerdGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authGuaerdGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
