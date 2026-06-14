export interface ClientOrderData {
  order: OrderData;
  service_ids: string[];
}

export interface OrderData {
  barber_id: string;
  timestamp: string;
}

export interface ClientOrderResponse {
  ok: boolean;
  data: Data;
}

export interface Data {
  order: OrderResponse;
  services: string[];
}

export interface OrderResponse {
  id: string;
  barber_id: string;
  client_id: string;
  timestamp: string;
}
