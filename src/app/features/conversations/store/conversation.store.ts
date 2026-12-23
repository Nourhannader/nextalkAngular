import {Injectable, computed, inject,signal } from '@angular/core';

import { ConversationService } from '../services/conversation.service';
import { GroupService } from '../services/group.service';

import { Conversation } from '../models/conversation.model';
import { ConversationDetails } from '../models/conversation-details.model';
import { ConversationType} from '../models/conversation.enums';
import { CreatePrivateConversation } from '../models/create-private-conversation.model';
import { CreateGroup } from '../models/create-group.model';
import { UpdateGroup } from '../models/update-group.model';

@Injectable({
  providedIn: 'root'
})
export class ConversationStore {
  private conversationService = inject(ConversationService);
    private groupService = inject(GroupService);
  // State

  private _conversations = signal<Conversation[]>([]);

  private _selectedConversation = signal<ConversationDetails | null>(null);
  
  private _selectedConversationId = signal<string | null>(null);

  private _isLoading = signal(false);

  private _isLoadingDetails = signal(false);

  private _isCreating = signal(false);

  private _isUpdating = signal(false);

  private _error = signal<string | null>(null);

  // Readonly Signals

  conversations = this._conversations.asReadonly();

  selectedConversation =this._selectedConversation.asReadonly();

  selectedConversationId =this._selectedConversationId.asReadonly();

  isLoading = this._isLoading.asReadonly();

  isLoadingDetails = this._isLoadingDetails.asReadonly();

  isCreating = this._isCreating.asReadonly();

  isUpdating = this._isUpdating.asReadonly();

  error = this._error.asReadonly();

  // Computed

  hasConversations = computed(() => this._conversations().length > 0 );

  privateConversations = computed(
    () => this._conversations().filter(
      conversation => conversation.type === ConversationType.PRIVATE
    )
  );

  groupConversations = computed(
    () => this._conversations().filter(
      conversation => conversation.type === ConversationType.GROUP
    )
  );
  // 1. Load Conversations

  loadConversations(): void {

    this._isLoading.set(true);
    this._error.set(null);

    this.conversationService.getMine().subscribe({
      next: (res) => {
        this._conversations.set(res.data ?? []);
        this._isLoading.set(false);
      },

      error: (err) => {
        this._error.set(
          err?.error?.message ??
          'Failed to load conversations');
        this._isLoading.set(false);
      }

    });
  }

  // 2. Load Conversation Details

  loadConversationDetails(conversationId: string): void {

  this._isLoadingDetails.set(true);
  this._error.set(null);

  this.conversationService
    .getDetails(conversationId)
    .subscribe({
      next: (res) => {
        if (this._selectedConversationId() !== conversationId ) {
          return;
        }

        this._selectedConversation.set(res.data);
        this._isLoadingDetails.set(false);
      },

      error: (err) => {
        if (this._selectedConversationId() !== conversationId) {
          return;
        }

        this._error.set(
          err?.error?.message ??
          'Failed to load conversation details');

        this._isLoadingDetails.set(false);
      }

    });
}

  // 3. Select Conversation

  selectConversation(conversation: Conversation): void {
    this._selectedConversationId.set(conversation.id);

    this.loadConversationDetails(conversation.id);
  }

  // 4. Create Private Conversation

  createPrivate(dto: CreatePrivateConversation): void {

    this._isCreating.set(true);
    this._error.set(null);

    this.conversationService
      .createPrivateConversation(dto.userId)
      .subscribe({
        next: (res) => {
          const conversation = res.data;
          this._selectedConversation.set(conversation);

          if (conversation) {
            this.addOrUpdateConversation({
              id: conversation.id,
              type: conversation.type ?? '',
              title: conversation.title,
              description: conversation.description,
              image: conversation.image,
              lastMessage: null,
              unreadCount: 0,
              currentUserRole: conversation.currentUserRole,
              createdAt: conversation.createdAt
            });
          }

          this._isCreating.set(false);
        },

        error: (err) => {
          this._error.set(
            err?.error?.message ??
            'Failed to create private conversation');

          this._isCreating.set(false);
        }

      });
  }

  // 5. Create Group

  createGroup(dto: CreateGroup): void {

    this._isCreating.set(true);
    this._error.set(null);

    this.groupService
      .createGroup(dto)
      .subscribe({

        next: (conversation) => {
          this._selectedConversation.set(conversation);
          this.addOrUpdateConversation({
            id: conversation.id,
            type: conversation.type,
            title: conversation.title,
            description: conversation.description,
            image: conversation.image,
            lastMessage: null,
            unreadCount: 0,
            currentUserRole: conversation.currentUserRole,
            createdAt: conversation.createdAt
          });

          this._isCreating.set(false);
        },

        error: (err) => {
          this._error.set(
            err?.error?.message ??
            'Failed to create group');

          this._isCreating.set(false);
        }

      });
  }

  // 6. Update Group

  updateGroup( groupId: string, dto: UpdateGroup): void {

    this._isUpdating.set(true);
    this._error.set(null);

    this.groupService
      .updateGroup(groupId, dto)
      .subscribe({
        next: (updatedConversation) => {
          this._selectedConversation.set(updatedConversation);
          this.addOrUpdateConversation({
            id: updatedConversation.id,
            type: updatedConversation.type,
            title: updatedConversation.title,
            description: updatedConversation.description,
            image: updatedConversation.image,
            lastMessage: null,
            unreadCount: 0,
            currentUserRole: updatedConversation.currentUserRole,
            createdAt: updatedConversation.createdAt
          });

          this._isUpdating.set(false);
        },

        error: (err) => {

          this._error.set(
            err?.error?.message ??
            'Failed to update group');
          this._isUpdating.set(false);
        }

      });
  }

  // 7. Delete Group

  deleteConversation(groupId: string): void {

    this._error.set(null);

    this.groupService
      .deleteGroup(groupId)
      .subscribe({
        next: () => {
          this._conversations.update(current =>
            current.filter(item => item.id !== groupId)
          );
          if (this.selectedConversationId() === groupId) {
            this._selectedConversation.set(null);
          }
        },
        error: (err) => {
          this._error.set(
            err?.error?.message ??
            'Failed to delete group');
        }
      });
  }

  // 8. Leave Group

  leaveGroup(groupId: string): void {

    this._error.set(null);

    this.groupService
      .leaveGroup(groupId)
      .subscribe({
        next: () => {
          this._conversations.update(current =>
            current.filter(item => item.id !== groupId)
          );

          if (this.selectedConversationId() === groupId) {
            this._selectedConversation.set(null);
          }
        },

        error: (err) => {
          this._error.set(
            err?.error?.message ??
            'Failed to leave group');
        }

      });
  }

  // 9. Add Or Update Conversation

  addOrUpdateConversation(conversation: Conversation): void {
    this._conversations.update(current => {
      const exists = current.some(
        item => item.id === conversation.id
      );

      if (exists) {
        return current.map(item =>
          item.id === conversation.id
            ? { ...item, ...conversation }
            : item
        );
      }

      return [conversation, ...current];

    });
  }

  // 10. Clear Store

  clearStore(): void {
    this._conversations.set([]);
    this._selectedConversation.set(null);
    this._selectedConversationId.set(null)

    this._isLoading.set(false);
    this._isLoadingDetails.set(false);
    this._isCreating.set(false);
    this._isUpdating.set(false);

    this._error.set(null);
  }
}
