export interface ClientGetMeData {
  ok: boolean;
  data: ClientGetMe;
}

export interface ClientGetMe {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  phone: string;
  avatar: any;
}
