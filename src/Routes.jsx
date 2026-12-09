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
import { createBrowserRouter} from "react-router-dom"
import BackofficeLayout from "./components/layouts/BackofficeLayout"
import Blogs from "./pages/blogs/Blogs.jsx"


  export const routes = createBrowserRouter([
    { path: "/login", element: <h1>Login</h1> },

    { path: "/",
      index:true,
      element: <h1>Navigate</h1> },

    { path: "/backoffice", element: 
      <BackofficeLayout>
        <h1>Backoffice</h1> 
      </BackofficeLayout>
     },

    { path: "/backoffice/blogs", element:
      <BackofficeLayout>
        <Blogs/>
      </BackofficeLayout>
       },

    { path: "/backoffice/reviews", element: 
     <BackofficeLayout>
       <h1> Rewiews</h1> 
      </BackofficeLayout>
      },

    { path: "/backoffice/messages", element:
      <BackofficeLayout>
        <h1> Messages</h1> 
      </BackofficeLayout>
      },

    { path: "/backoffice/users", element: 
      <BackofficeLayout>
        <h1>Users</h1> 
      </BackofficeLayout>
     },

    { path: "*", element: 
    <h1>404 - Page not found</h1> },
  ]);



