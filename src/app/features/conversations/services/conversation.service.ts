import { inject } from '@angular/core';
import{ Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../../../core/http/api.config';
import { ApiResponse } from '../../../core/auth/models/api-response.model';
import { Conversation } from '../models/conversation.model';
import { ConversationDetails } from '../models/conversation-details.model';
import { CreatePrivateConversation } from '../models/create-private-conversation.model';
import { ConversationImage } from '../models/conversation-image.model';


@Injectable({
    providedIn: 'root'
})
export class ConversationService {
    private http=inject(HttpClient);
    private apiUrl=inject(API_BASE_URL);

    private endpoint = `${this.apiUrl}/Conversations`;

    getMine():Observable<ApiResponse<Conversation[]>>{
        return this.http.get<ApiResponse<Conversation[]>>(`/GetMyConversations`);
    }

    getDetails(conversationId: string):Observable<ApiResponse<ConversationDetails>>{
        return this.http.get<ApiResponse<ConversationDetails>>(`${this.endpoint}/${conversationId}`);
    }

    createPrivateConversation(userId:string) : Observable<ApiResponse<ConversationDetails>> {
        const data:CreatePrivateConversation = { userId };
        return this.http.post<ApiResponse<ConversationDetails>>(`${this.endpoint}/private`, data);
    }

    addOrUpdateConversationImage(conversationId: string, formData:FormData ): Observable<ApiResponse<ConversationImage>> {
        return this.http.put<ApiResponse<ConversationImage>>(`${this.endpoint}/${conversationId}/image`, formData);
    }

    removeConversationImage(conversationId: string): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/${conversationId}/image`);
    }
}
