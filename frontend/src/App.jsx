
import { BrowserRouter } from "react-router-dom";

import AppRoutes from "./routes/AppRoutes";
import { CarrinhoProvider } from "./contexts/CarrinhoContext";

function App() {
  return (
    <BrowserRouter>
      <CarrinhoProvider>
        <AppRoutes />
      </CarrinhoProvider>
    </BrowserRouter>
  );
}

export default App;
