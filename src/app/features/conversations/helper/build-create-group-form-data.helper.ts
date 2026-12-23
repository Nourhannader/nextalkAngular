import { CreateGroup } from '../models/create-group.model';
export function buildCreateGroupFormData(data: CreateGroup): FormData {
    const formData = new FormData();
    formData.append('Title', data.title);
    if (data.description) {
        formData.append('Description', data.description);
    }
    if (data.image) {
        formData.append('Image', data.image);
    }
    data.memberIds.forEach((memberId) => {
        formData.append('MemberIds', memberId);
    });
    return formData;
}