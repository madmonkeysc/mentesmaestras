import { BrowserRouter } from "react-router-dom";
import { AppShell } from "@/AppRoutes";

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
