import { TestBed } from '@angular/core/testing';
import { ConversationStore } from './conversation.store';

describe('ConversationStore', () => {
  let service: ConversationStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConversationStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
