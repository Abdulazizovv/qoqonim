'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { BookingType } from '@/lib/types';
import { BookingDialog } from './BookingDialog';

export interface OpenBookingArgs {
  type: BookingType;
  itemName?: string;
  title?: string;
  subtitle?: string;
}

interface BookingContextValue {
  open: (args: OpenBookingArgs) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside <BookingProvider>');
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [args, setArgs] = useState<OpenBookingArgs | null>(null);

  const open = useCallback((next: OpenBookingArgs) => setArgs(next), []);
  const close = useCallback(() => setArgs(null), []);

  const value = useMemo<BookingContextValue>(() => ({ open }), [open]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog args={args} onClose={close} />
    </BookingContext.Provider>
  );
}
