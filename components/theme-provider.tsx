import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ReactNode } from "react";
import React from 'react'

 function ThemeProvider({children}: {
    children: ReactNode
 }) {
  return (
    <NextThemesProvider attribute="class"
    defaultTheme="system" enableSystem>
    </NextThemesProvider>
  );
}
export default ThemeProvider;
