/* Brugere - liste med roller.

   Opgave:
   - Hent brugere fra API'et (GET /users).
   - Kræver token, når API'et kører med USE_JWT=true (opgave 4.6).
   - Vis rollen med Badge.
   - Ret/slet som på Blogs. Man må ikke kunne slette sig selv.

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */
import { PageHeader } from "../../components/pageHeader/PageHeader";
import { Button } from "../../components/button/Button";

const Users = () => {
  return (
    <section>
      <PageHeader
        title="Brugere"
        subtitle="Administrer brugere og deres roller"
      >
        <Button to="/backoffice/users/create" variant="primary">
          + Opret bruger
        </Button>
      </PageHeader>
    </section>
  );
};

export default Users;
