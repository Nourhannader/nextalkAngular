import { Injectable, computed, inject, signal } from '@angular/core';

import { Message } from '../models/message.model';
import { SendMessage } from '../models/send-message.model';
import { MessageService } from '../services/message.service';

@Injectable({
  providedIn: 'root'
})

export class MessageStore {
    private messageService = inject(MessageService);

  // State
  private _messages = signal<Message[]>([]);
  private _currentConversationId = signal<string | null>(null);

  private _isLoading = signal(false);
  private _isLoadingMore = signal(false);
  private _isSending = signal(false);

  private _error = signal<string | null>(null);

  private _page = signal(1);
  private _pageSize = signal(20);
  private _totalCount = signal(0);

  // Read-only signals
  messages = this._messages.asReadonly();

  currentConversationId =this._currentConversationId.asReadonly();

  isLoading = this._isLoading.asReadonly();
  isLoadingMore = this._isLoadingMore.asReadonly();
  isSending = this._isSending.asReadonly();

  error = this._error.asReadonly();

  page = this._page.asReadonly();
  totalCount = this._totalCount.asReadonly();

  // Computed
  hasMessages = computed(() => this._messages().length > 0);

  hasMoreMessages = computed(() => this._messages().length < this._totalCount() );

  // 1. Load first page
  loadMessages(conversationId: string): void {

    this._currentConversationId.set(conversationId);

    this._messages.set([]);
    this._page.set(1);
    this._totalCount.set(0);
    this._error.set(null);

    this._isLoading.set(true);

    this.messageService
      .getMessages(conversationId,1,this._pageSize())
      .subscribe({
        next: (response) => {
          // Ignore response if user changed conversation
          if (this._currentConversationId() !== conversationId) {
            return; }

          this._messages.set(response.items);
          this._totalCount.set(response.totalCount);
          this._page.set(response.pageNumber);

          this._isLoading.set(false);
        },

        error: (err) => {
          this._error.set(err?.error?.message ?? 'Failed to load messages');

          this._isLoading.set(false);
        }
      });
  }

  // 2. Load older messages
  loadMoreMessages(): void {

    const conversationId = this._currentConversationId();

    if (!conversationId || this._isLoadingMore() || !this.hasMoreMessages()) {
      return;}

    const nextPage = this._page() + 1;

    this._isLoadingMore.set(true);
    this._error.set(null);

    this.messageService
      .getMessages(conversationId,nextPage,this._pageSize())
      .subscribe({
        next: (response) => {
          if (this._currentConversationId() !== conversationId) {
            return;
          }
          this._messages.update(current => [
            ...current,
            ...response.items
          ]);

          this._page.set(response.pageNumber);
          this._totalCount.set(response.totalCount);

          this._isLoadingMore.set(false);
        },

        error: (err) => {
          this._error.set(err?.error?.message ?? 'Failed to load older messages');

          this._isLoadingMore.set(false);
        }
      });
  }

  // 3. Send text message
  sendMessage(dto: SendMessage): void {

    this._isSending.set(true);
    this._error.set(null);

    this.messageService
      .sendMessage(dto)
      .subscribe({
        next: (message) => {
          this._messages.update(current => [
            ...current,
            message
          ]);
          this._totalCount.update(count => count + 1);
          this._isSending.set(false);
        },

        error: (err) => {
          this._error.set(err?.error?.message ?? 'Failed to send message');
          this._isSending.set(false);
        }
      });
  }

  // 4. Add message received from another source
  addMessage(message: Message): void {

    const exists = this._messages().some(item => item.id === message.id);
    if (exists) {
      return;
    }

    if (message.conversationId !== this._currentConversationId()) {
      return;
    }

    this._messages.update(current => [
      ...current,
      message
    ]);

    this._totalCount.update(count => count + 1);
  }

  // 5. Update existing message
  updateMessage(updatedMessage: Message): void {

    this._messages.update(current =>
      current.map(message =>
        message.id === updatedMessage.id ? updatedMessage : message
      )
    );
  }

  // 6. Remove message from local state
  removeMessage(messageId: string): void {

    this._messages.update(current =>
      current.filter(message => message.id !== messageId)
    );

    this._totalCount.update(count => Math.max(0, count - 1) );
  }

  // 7. Clear store
  clearMessages(): void {

    this._messages.set([]);
    this._currentConversationId.set(null);

    this._page.set(1);
    this._totalCount.set(0);

    this._error.set(null);

    this._isLoading.set(false);
    this._isLoadingMore.set(false);
    this._isSending.set(false);
  }
}
