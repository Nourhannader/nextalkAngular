import { TestBed } from '@angular/core/testing';
import { MessageReactionService } from './message-reaction.service';

describe('MessageReactionService', () => {
  let service: MessageReactionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessageReactionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
