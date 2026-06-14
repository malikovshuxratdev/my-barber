export interface BarbersEmptyDate {
  ok: boolean;
  data: EmptyDate[];
}

export interface EmptyDate {
  order_id: string;
  client_first_name: string;
  client_last_name: string;
  timestamp: string;
  services: Services;
}

export interface Services {
  order_id: string;
  services: Service[];
}

interface Service {
  name: string;
  price: number;
}

export interface GetBarberDatePayload {
  date: string;
  id: string;
}
