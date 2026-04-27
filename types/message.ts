export type Conversation = {
  id: string;
  username: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  verified: boolean;
  online?: boolean;
};

export type Message = {
  id: string;
  text: string;
  sentByMe: boolean;
  time: string;
};
