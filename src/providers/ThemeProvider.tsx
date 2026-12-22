import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ReactNode } from 'react';

interface ThemeProviderProps{
    children: ReactNode;
}
const ThemeProvider = ({children}: ThemeProviderProps) => {
  return (
      <NextThemesProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="pixelmart-theme"
          disableTransitionOnChange
      >
          {children}
      </NextThemesProvider>
  );
};

export default ThemeProvider;