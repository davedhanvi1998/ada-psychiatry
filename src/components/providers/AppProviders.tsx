"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";
import { muiTheme } from "@/theme/muiTheme";

/**
 * Client providers: MUI (SSR-safe styles in a CSS layer) and Framer Motion.
 * LazyMotion + `m` components keep the animation bundle small; `strict` flags any `motion.*` usage.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={muiTheme}>
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LazyMotion>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
