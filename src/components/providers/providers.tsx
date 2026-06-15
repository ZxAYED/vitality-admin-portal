"use client";

import { Toaster } from "@/components/ui/sonner";
import { store } from "@/redux/store";
import { queryClient } from "@/tanstack/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Provider as ReduxProvider } from "react-redux";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster />
      </QueryClientProvider>
    </ReduxProvider>
  );
}
