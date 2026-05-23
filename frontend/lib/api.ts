import type {
  AttractionDetail,
  AttractionListItem,
  BookingPayload,
  BookingResponse,
  ContactPayload,
  EventItem,
  Hotel,
  Paginated,
  Stats,
  TouristRoute,
} from './types';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1';

class ApiError extends Error {
  status: number;
  body: unknown;
  constructor(status: number, body: unknown, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

async function request<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const url = path.startsWith('http') ? path : `${API_URL}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(init.headers ?? {}),
    },
    cache: init.cache ?? 'no-store',
  });

  if (!res.ok) {
    let body: unknown = null;
    try {
      body = await res.json();
    } catch {
      // ignore
    }
    throw new ApiError(res.status, body, `API ${res.status}: ${res.statusText}`);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

function toQuery(params: Record<string, unknown> | undefined): string {
  if (!params) return '';
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue;
    sp.append(k, String(v));
  }
  const s = sp.toString();
  return s ? `?${s}` : '';
}

export const api = {
  attractions: {
    list: (params?: {
      category?: string;
      is_featured?: boolean;
      search?: string;
      ordering?: string;
      page?: number;
    }) =>
      request<Paginated<AttractionListItem>>(
        `/attractions/${toQuery(params)}`,
      ),
    featured: () =>
      request<AttractionListItem[]>(`/attractions/featured/`),
    detail: (slug: string) =>
      request<AttractionDetail>(`/attractions/${slug}/`),
    incrementVisit: (slug: string) =>
      request<{ visit_count: number }>(
        `/attractions/${slug}/increment_visit/`,
        { method: 'POST' },
      ),
  },
  hotels: {
    list: (params?: { stars?: number; search?: string; ordering?: string }) =>
      request<Paginated<Hotel>>(`/hotels/${toQuery(params)}`),
    detail: (slug: string) => request<Hotel>(`/hotels/${slug}/`),
  },
  events: {
    list: (params?: { upcoming?: boolean }) =>
      request<Paginated<EventItem>>(`/events/${toQuery(params)}`),
    detail: (slug: string) => request<EventItem>(`/events/${slug}/`),
  },
  routes: {
    list: () => request<Paginated<TouristRoute>>(`/routes/`),
    detail: (slug: string) => request<TouristRoute>(`/routes/${slug}/`),
  },
  contact: {
    send: (payload: ContactPayload) =>
      request<ContactPayload>(`/contact/`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
  },
  bookings: {
    create: (payload: BookingPayload) =>
      request<BookingResponse>(`/bookings/`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
  },
  stats: () => request<Stats>(`/stats/`),
};

export { ApiError };
