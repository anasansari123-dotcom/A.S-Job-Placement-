"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          className: "font-sans text-sm",
          style: {
            borderRadius: "12px",
            background: "#0B1F4D",
            color: "#fff",
          },
          success: {
            iconTheme: { primary: "#D4AF37", secondary: "#0B1F4D" },
          },
        }}
      />
    </ThemeProvider>
  );
}
