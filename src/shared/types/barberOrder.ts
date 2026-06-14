export interface BarberOrdersDate {
  ok: boolean;
  data: BarberOrders[];
}

export interface BarberOrders {
  order_id: string;
  client_first_name: string;
  client_last_name: string;
  timestamp: string;
  services: Service[];
}
interface Service {
  name: string;
  price: number;
}
