import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { useroradminGuard } from './useroradmin-guard';

describe('useroradminGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => useroradminGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
