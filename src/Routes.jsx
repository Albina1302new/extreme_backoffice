/* Routes.jsx - alle ruter samlet ét sted.

   Opgave:
   - Sæt routing op med react-router-dom, som I plejer (opgave 2.1).
   - I opgave 3.3 skifter I til createBrowserRouter + RouterProvider, så I kan bruge loaders.
   - Sider, der skal have en adresse:
     /login                      Login (uden sidebar og topbar)
     /backoffice                 Oversigt
     /backoffice/blogs           Blogs (+ opret og ret ét blogindlæg)
     /backoffice/reviews         Udtalelser (+ opret og ret)
     /backoffice/messages        Beskeder
     /backoffice/users           Brugere (+ opret og ret)
     alt andet                   404-siden
   - Backoffice-siderne skal vises inde i BackofficeLayout (sidebar + topbar).
     Start uden layoutet. I opgave 2.2 pakker I hver side ind i layoutet,
     og i opgave 3.3 bliver det til én layout-route med <Outlet />.
   - Backoffice må kun vises, når man er logget ind (ProtectedRoute, opgave 4.4). */

import { createBrowserRouter } from "react-router-dom";
import { BackofficeLayout } from "./components/layouts/BackofficeLayout";
import Overview from "./pages/overview/Overview.jsx";
import Reviews from "./pages/reviews/Reviews.jsx";
import { blogsLoader } from "./loaders/DataLoaders.jsx";
import Blogs from "./pages/blogs/Blogs.jsx";
import NotFound from "./pages/404.jsx";
import Messages from "./pages/messages/Messages.jsx";
import Users from "./pages/users/Users.jsx";

export const routes = createBrowserRouter([
  { path: "/login", element: <h1>Login</h1> },

  { path: "/", index: true, element: <h1>Navigate</h1> },

  {
    path: "/backoffice",
    element: <BackofficeLayout />,
    hydrateFallbackElement: <p>Loader..</p>,
    children: [
      { index: true, element: <Overview /> },
      {
        path: "blogs",
        element: <Blogs />,
        loader: blogsLoader,
        errorElement: <p>Fejl</p>,
      },
      { path: "reviews", element: <Reviews /> },
      { path: "messages", element: <Messages/> },
      { path: "users", element: <Users/> },
      { path: "*", element: <NotFound /> },
    ],
  },

  { path: "*", element: <NotFound /> },
]);