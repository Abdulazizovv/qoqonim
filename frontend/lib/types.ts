export type AttractionCategory = 'history' | 'religion' | 'nature' | 'food';

export interface AttractionListItem {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  image: string;
  category: AttractionCategory;
  category_display: string;
  rating: string;
  is_featured: boolean;
  latitude: string;
  longitude: string;
}

export interface AttractionImage {
  id: number;
  image: string;
  caption: string;
  order: number;
}

export interface Review {
  id: number;
  author_name: string;
  country: string;
  rating: number;
  text: string;
  avatar: string | null;
  created_at: string;
}

export interface AttractionDetail extends AttractionListItem {
  description: string;
  entrance_fee: string;
  opening_hours: string;
  address: string;
  transport_info: string;
  visit_count: number;
  gallery: AttractionImage[];
  reviews: Review[];
  created_at: string;
  updated_at: string;
}

export interface Hotel {
  id: number;
  name: string;
  slug: string;
  description: string;
  stars: number;
  address: string;
  image: string;
  price_from: string;
  rating: string;
  phone: string;
  website: string;
  latitude: string;
  longitude: string;
}

export interface EventItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  start_date: string;
  end_date: string;
  location: string;
  is_free: boolean;
  price: string;
}

export interface TouristRoute {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  duration_hours: string;
  distance_km: string;
  price_per_person: string;
  attractions: AttractionListItem[];
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export type BookingType = 'hotel' | 'tour' | 'restaurant' | 'excursion';

export interface BookingPayload {
  booking_type: BookingType;
  item_name?: string;
  customer_name: string;
  email: string;
  phone?: string;
  booking_date: string;
  booking_time?: string | null;
  guests: number;
  notes?: string;
}

export interface BookingResponse extends BookingPayload {
  id: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  booking_type_display: string;
  created_at: string;
}

export interface Stats {
  attractions_count: number;
  hotels_count: number;
  events_count: number;
  routes_count: number;
  total_visits: number;
  years_of_history: number;
  annual_visitors: number;
}

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
