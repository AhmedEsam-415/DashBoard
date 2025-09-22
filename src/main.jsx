import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";

// Pages
import Dashboard from "./Pages/dashboard/Dashboard.jsx";
import Team from "./Pages/team/Team.jsx";
import Contact from "./Pages/contact/Contact.jsx";
import Invoices from "./Pages/invoices/Invoices.jsx";
import Form from "./Pages/form/Form.jsx";
import Calendar from "./Pages/calendar/Calendar.jsx";
import Faq from "./Pages/faq/Faq.jsx";
import Bar from "./Pages/bar/Bar.jsx";
import Pie from "./Pages/pie/Pie.jsx";
import Line from "./Pages/line/Line.jsx";
import Geography from "./Pages/geography/Geography.jsx";
import NotFound from "./Pages/notFound/NotFound.jsx";

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "/team", element: <Team /> },
      { path: "/contact", element: <Contact /> },
      { path: "/invoices", element: <Invoices /> },
      { path: "/form", element: <Form /> },
      { path: "/calendar", element: <Calendar /> },
      { path: "/faq", element: <Faq /> },
      { path: "/bar", element: <Bar /> },
      { path: "/pie", element: <Pie /> },
      { path: "/line", element: <Line /> },
      { path: "/geography", element: <Geography /> },

      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
