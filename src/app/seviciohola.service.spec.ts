import { TestBed } from '@angular/core/testing';

import { SevicioholaService } from './seviciohola.service';

describe('SevicioholaService', () => {
  let service: SevicioholaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SevicioholaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
