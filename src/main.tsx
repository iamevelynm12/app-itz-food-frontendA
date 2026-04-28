import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter as Router } from "react-router"
import AppRoutes from "./AppRoutes"
import './index.css';
import Auth0ProviderWithNavigate from "./auth/auth0ProviderWithNavigate";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./api/queryClient";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router>
      <QueryClientProvider client={queryClient}>
        <Auth0ProviderWithNavigate>
          <AppRoutes/>
        </Auth0ProviderWithNavigate>
      </QueryClientProvider>
      <AppRoutes/>
      </Router>
  </StrictMode>
)

