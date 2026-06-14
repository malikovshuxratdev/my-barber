import {
  AddImagesResponse,
  AddServiceResponse,
  BarberGetMeData,
  BarberLoginDataResponse,
  BarbersData,
  BarbersEmptyDate,
  BarberOrdersDate,
  BarberUpdateDataResponse,
  ClientGetMeData,
  ClientLoginDataResponse,
  ClientOrderResponse,
  ClientUpdateAvatarDataResponse,
  ClientUpdateDataResponse,
  RegisterResponse,
} from '~shared';

/**
 * Mock ma'lumotlar moduli.
 * Loyihada hech qanday backend/API ishlatilmaydi — barcha thunklar shu
 * yerdagi statik ma'lumotlardan foydalanadi. `mockDelay` tarmoq kechikishini
 * taqlid qiladi (loaderlar ko'rinishi uchun).
 */

export const MOCK_TOKEN = 'mock-token-1234567890';

/** Tarmoq kechikishini taqlid qiluvchi yordamchi. */
export const mockDelay = <T>(data: T, ms = 400): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));

const barberImages = [
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600',
  'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600',
  'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600',
];

/** Avatar bo'lmaganda ko'rsatiladigan zaxira rasm. */
export const AVATAR_FALLBACK =
  'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=300&q=80';

/** Dashboard yuqori karuselidagi mock bannerlar. */
export const mockCarousel = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80',
  },
];

export const mockServices = [
  { id: 's1', barber_id: 'b1', name: 'Soch olish', price: 50000 },
  { id: 's2', barber_id: 'b1', name: 'Soqol olish', price: 30000 },
  { id: 's3', barber_id: 'b1', name: 'Ukladka', price: 40000 },
];

export const mockBarbersList = [
  {
    id: 'b1',
    username: 'barber_ali',
    full_name: 'Ali Valiyev',
    phone: '+998901234567',
    location: 'Toshkent, Chilonzor',
    birth_date: '1990-05-12',
    working_hours: '09:00 - 21:00',
    images: barberImages,
    services: mockServices,
  },
  {
    id: 'b2',
    username: 'barber_sardor',
    full_name: 'Sardor Karimov',
    phone: '+998901112233',
    location: 'Toshkent, Yunusobod',
    birth_date: '1988-09-03',
    working_hours: '10:00 - 20:00',
    images: barberImages,
    services: [
      { id: 's4', barber_id: 'b2', name: 'Soch olish', price: 60000 },
      { id: 's5', barber_id: 'b2', name: 'Bolalar soch olish', price: 35000 },
    ],
  },
  {
    id: 'b3',
    username: 'barber_jasur',
    full_name: 'Jasur Toshmatov',
    phone: '+998935556677',
    location: 'Toshkent, Mirzo Ulug‘bek',
    birth_date: '1995-01-20',
    working_hours: '08:00 - 19:00',
    images: barberImages,
    services: mockServices,
  },
];

export const mockBarbersResponse: BarbersData = {
  ok: true,
  data: mockBarbersList,
};

export const mockBarberLoginResponse: BarberLoginDataResponse = {
  data: {
    barber: {
      services: [],
      id: 'b1',
      username: 'barber_ali',
      full_name: 'Ali Valiyev',
      phone: '+998901234567',
      location: 'Toshkent, Chilonzor',
      birth_date: '1990-05-12',
      working_hours: '09:00 - 21:00',
      avatar: null,
    },
    services: mockServices.map((s) => ({ name: s.name, price: s.price })),
    token: MOCK_TOKEN,
  },
};

export const mockClientLoginResponse: ClientLoginDataResponse = {
  data: {
    client: {
      id: 'c1',
      username: 'client_user',
      full_name: 'Aziz Azizov',
      phone: '+998907778899',
      location: 'Toshkent',
      birth_date: '1998-07-15',
      working_hours: '',
      avatar: '',
    },
    token: MOCK_TOKEN,
  },
};

export const mockRegisterResponse: RegisterResponse = {
  success: true,
  token: MOCK_TOKEN,
};

export const mockBarberGetMe: BarberGetMeData = {
  ok: true,
  data: {
    barber: {
      id: 'b1',
      username: 'barber_ali',
      first_name: 'Ali',
      last_name: 'Valiyev',
      phone: '+998901234567',
      location: 'Toshkent, Chilonzor',
      birth_date: '1990-05-12',
      working_hours: '09:00 - 21:00',
      images: barberImages,
    },
    services: mockServices.map((s) => ({ name: s.name, price: s.price })),
  },
};

export const mockClientGetMe: ClientGetMeData = {
  ok: true,
  data: {
    id: 'c1',
    username: 'client_user',
    first_name: 'Aziz',
    last_name: 'Azizov',
    phone: '+998907778899',
    avatar: null,
  },
};

export const mockBarberUpdateResponse: BarberUpdateDataResponse = {
  data: {
    id: 'b1',
    username: 'barber_ali',
    first_name: 'Ali',
    last_name: 'Valiyev',
    phone: '+998901234567',
    location: 'Toshkent, Chilonzor',
    birth_date: '1990-05-12',
    working_hours: '09:00 - 21:00',
    avatar: '',
  },
};

export const mockClientUpdateResponse: ClientUpdateDataResponse = {
  data: {
    id: 'c1',
    username: 'client_user',
    first_name: 'Aziz',
    last_name: 'Azizov',
    phone: '+998907778899',
    avatar: '',
  },
};

export const mockAvatarUpdateResponse: ClientUpdateAvatarDataResponse = {
  data: {
    url: barberImages[0],
  },
};

export const mockAddServiceResponse: AddServiceResponse = {
  ok: true,
};

export const mockAddImageResponse: AddImagesResponse = {
  ok: true,
  data: {
    url: barberImages[0],
  },
};

export const mockBarberEmptyDate: BarbersEmptyDate = {
  ok: true,
  data: [
    {
      order_id: 'o1',
      client_first_name: 'Aziz',
      client_last_name: 'Azizov',
      timestamp: '2026-06-13T10:00:00.000Z',
      services: {
        order_id: 'o1',
        services: [{ name: 'Soch olish', price: 50000 }],
      },
    },
    {
      order_id: 'o2',
      client_first_name: 'Bekzod',
      client_last_name: 'Bekov',
      timestamp: '2026-06-13T14:30:00.000Z',
      services: {
        order_id: 'o2',
        services: [{ name: 'Soqol olish', price: 30000 }],
      },
    },
  ],
};

export const mockBarberOrders: BarberOrdersDate = {
  ok: true,
  data: [
    {
      order_id: 'o1',
      client_first_name: 'Aziz',
      client_last_name: 'Azizov',
      timestamp: '2026-06-13T10:00:00.000Z',
      services: [{ name: 'Soch olish', price: 50000 }],
    },
    {
      order_id: 'o2',
      client_first_name: 'Bekzod',
      client_last_name: 'Bekov',
      timestamp: '2026-06-13T14:30:00.000Z',
      services: [{ name: 'Soqol olish', price: 30000 }],
    },
  ],
};

export const mockClientOrderResponse: ClientOrderResponse = {
  ok: true,
  data: {
    order: {
      id: 'o100',
      barber_id: 'b1',
      client_id: 'c1',
      timestamp: '2026-06-13T10:00:00.000Z',
    },
    services: ['s1'],
  },
};
