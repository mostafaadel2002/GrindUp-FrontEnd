import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { afterAdminCheckedGuard } from './after-admin-checked-guard';

describe('afterAdminCheckedGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => afterAdminCheckedGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
