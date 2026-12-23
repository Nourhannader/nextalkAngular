import { Injectable , inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../../../core/http/api.config';

import{ ConversationDetails } from '../models/conversation-details.model';  
import { UpdateGroup } from '../models/update-group.model';
import{ CreateGroup } from '../models/create-group.model';
import { buildCreateGroupFormData } from '../helper/build-create-group-form-data.helper';

@Injectable({
    providedIn: 'root'
})
export class GroupService {
    private http=inject(HttpClient);
    private apiUrl=inject(API_BASE_URL);

    private endpoint = `${this.apiUrl}/Groups`;

    createGroup(data : CreateGroup) : Observable<ConversationDetails> {
        const formData = buildCreateGroupFormData(data);
        return this.http.post<ConversationDetails>(this.endpoint, formData);
    }

    updateGroup(groupId: string, data: UpdateGroup): Observable<ConversationDetails> {
        return this.http.patch<ConversationDetails>(`${this.endpoint}/${groupId}`, data);
    }

    deleteGroup(groupId: string): Observable<void> {
        return this.http.delete<void>(`${this.endpoint}/${groupId}`);
    }

    leaveGroup(groupId: string): Observable<void> {
        return this.http.post<void>(`${this.endpoint}/${groupId}/leave`, {});
    }
}
