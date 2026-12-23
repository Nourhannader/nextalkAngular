import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../../core/http/api.config';

import { MessageReaction } from '../models/message-reaction.model';
import { AddReaction } from '../models/add-reaction.model';

@Injectable({
  providedIn: 'root'
})
export class MessageReactionService {
    private http = inject(HttpClient);
    private apiUrl = inject(API_BASE_URL);
    
    private endpoint = `${this.apiUrl}/MessageReactions`;

    getReactions(messageId: string): Observable<MessageReaction[]> {
        return this.http.get<MessageReaction[]>(`${this.endpoint}/${messageId}`);
    }

    toggleReaction(data: AddReaction): Observable<MessageReaction> {
        return this.http.post<MessageReaction>(this.endpoint, data);
    }
}
