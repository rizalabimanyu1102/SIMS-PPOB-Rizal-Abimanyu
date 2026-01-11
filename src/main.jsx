import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <Provider store={store}>
        <Suspense
          fallback={
            <div className="text-center mt-10 text-red-600">Loading...</div>
          }
        >
          <App />
        </Suspense>
      </Provider>
    </StrictMode>
  </BrowserRouter>
);
