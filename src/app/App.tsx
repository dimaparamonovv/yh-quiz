import { RouterProvider } from "./providers/RouterProvider";
import { StoreProvider } from "./providers/StoreProvider";

export const App = () => (
  <StoreProvider>
    <RouterProvider />
  </StoreProvider>
);
