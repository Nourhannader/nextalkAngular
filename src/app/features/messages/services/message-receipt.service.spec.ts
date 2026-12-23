import { TestBed } from '@angular/core/testing';
import { MessageReceiptService } from './message-receipt.service';

describe('MessageReceiptService', () => {
  let service: MessageReceiptService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessageReceiptService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
