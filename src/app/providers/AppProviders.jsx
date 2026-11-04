import { ThemeProvider } from "./ThemeProvider";
import { Toaster } from "react-hot-toast";

export function AppProviders({ children }) {
  return <ThemeProvider>{children}<Toaster position="top-right" /></ThemeProvider>;
}
