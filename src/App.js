import { StrictMode } from "react";
import RootRoutes from "./routes";

/* css */
import "./css/App.css";
import "./css/index.css";
import "./css/Base.css";

function App() {
  return (
    <StrictMode>
      <RootRoutes />
    </StrictMode>
  );
}

export default App;
