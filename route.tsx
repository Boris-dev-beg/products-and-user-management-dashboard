import { createBrowserRouter } from "react-router-dom";
import App from "./src/App";
import Dashboard from "./src/pages/Dashboard/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
]);
