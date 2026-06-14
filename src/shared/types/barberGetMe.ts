export interface BarberGetMeData {
  ok: boolean;
  data: BarberGetMe;
}

export interface BarberGetMe {
  barber: BarberGet;
  services: Service[];
}

export interface BarberGet {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  phone: string;
  location: string;
  birth_date: string;
  working_hours: string;
  images: string[];
}

interface Service {
  name: string;
  price: number;
}
