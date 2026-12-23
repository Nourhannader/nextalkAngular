export enum SystemMessageType {
  GroupCreated = 0,
  MemberJoined = 1,
  MemberLeft = 2,
  MemberRemoved = 3,
  Promoted = 4,
  Demoted = 5,
  TitleChanged = 6,
  ImageChanged = 7,
  InviteCreated = 8,
  InviteRevoked = 9,
  OwnershipTransferred = 10
}

export enum FileCategory {
  UserProfileImage = 1,
  ConversationImage = 2,
  MessageFile = 3,
  Thumbnail = 4,
  VoiceNote = 5
}

export enum FileProcessingStatus {
  NotRequired = 1,
  Pending = 2,
  Processing = 3,
  Completed = 4,
  Failed = 5
}

export enum MessageStatus {
  Sent = 1,
  Delivered = 2,
  Read = 3
}

export enum MessageType {
  Text = 1,
  Image = 2,
  Audio = 3,
  Video = 4,
  File = 5,
  Voice = 6,
  Sticker = 7,
  Document = 8,
  System = 9
}

export enum ReactionType {
  None = 0,
  Like = 1,
  Love = 2,
  Laugh = 3,
  Wow = 4,
  Sad = 5,
  Angry = 6
}

