'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useState, type ReactNode } from 'react';
import { BookingProvider } from './components/booking/BookingContext';

export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={client}>
      <BookingProvider>{children}</BookingProvider>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#000666',
            color: '#FFF9EC',
            border: '1px solid #FCD400',
            borderRadius: '9999px',
            fontFamily: 'var(--font-inter), Inter, sans-serif',
          },
        }}
      />
    </QueryClientProvider>
  );
}
