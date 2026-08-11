import { createBrowserRouter } from "react-router-dom";
import App from "./src/App";
import Dashboard from "./src/pages/Dashboard/Dashboard";
import ErrorPage from "./src/pages/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
]);
