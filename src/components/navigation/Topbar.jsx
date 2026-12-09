/* Topbar - øverst på hver backoffice-side.

   Opgave:
   - Venstre: brødkrumme ud fra adressen (useLocation, opgave 2.4).
   - Højre: navnet på den indloggede bruger + "Log ud"-knap (useAuthContext, opgave 4.5).

   Styling er klar i topbar.module.css:
     import styles from "./topbar.module.css";
   Klasser: topbar, crumbs, user, avatar, userText
   Global klasse: muted (grå tekst). <span> inde i .crumbs og .userText styles automatisk. */

import { useLocation } from "react-router-dom";
import styles from "./topbar.module.css";

export const Topbar = () => {
  const location = useLocation();

  const pages = {
    "/backoffice": "Oversigt",
    "/backoffice/blogs": "Bloginlæg",
    "/backoffice/messages": "Beskeder",
    "/backoffice/reviews": "Udtalelser",
    "/backoffice/users": "Brugere",
  };

  return (
    <div className={styles.topbar}>
      <div className={styles.crumbs}>
        <span>Backoffice</span>
        <span> / </span>
        <span>{pages[location.pathname]}</span>
      </div>
    </div>
  );
};