/* Blogs - liste over blogindlæg (se Figma: Blogs liste/indlæser/tom/fejl/slet).

   Opgave:
   - Hent blogs fra API'et (GET /blogs), som I plejer (opgave 3.1).
     Bagefter bygger I om, så en loader henter dem (opgave 3.4).
   - Loading, Alert, SearchField, EmptyState og ConfirmModal nedenfor bygger I i afsnit 5.
   - Vis Loading, mens de hentes, og en Alert med fejlen, hvis det fejler.
   - Vis dem i en tabel (globale klasser fra styles/table.css).
   - Søgefelt (SearchField + filter()).
   - EmptyState, når der ingen blogs er.
   - "Ret" linker til ret-siden. "Slet" åbner ConfirmModal (DELETE /blog/:id).

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */

import { useLoaderData } from "react-router-dom";
import styles from "../listPage.module.css";
import { PageHeader } from "../../components/pageHeader/PageHeader";
import { Button } from "../../components/button/Button";

const Blogs = () => {
  /*  const { data, error,loading } = useFetch('blogs'); */
  const blogs = useLoaderData();
  console.log(blogs)

  return (
    <section>
      <PageHeader
        title="Blogs"
        subtitle="Opret, ret og slet blogindlæg på hjemmesiden"
      >
        <Button to="/backoffice/blogs/create" variant="primary">
          + Opret blogindlæg
        </Button>
      </PageHeader>
      <div className={styles.toolbar}>
        <ul>
          {blogs.map((blog) => (
            <li key={blog._id}>{blog.title}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Blogs;
