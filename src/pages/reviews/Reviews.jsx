/* Udtalelser - samme opbygning som Blogs (GET /reviews).

   Opgave:
   - Prøv selv: brug Blogs.jsx som skabelon, men med reviews-data.

   Styling er klar i listPage.module.css:
     import styles from "../listPage.module.css";
   Klasser: toolbar, noResults, tabs, tab, activeTab, person, avatar
   Globale klasser (styles/table.css): table-card, table, thumb, title, actions, clamp.
   Desuden: muted (grå tekst) og visually-hidden (tekst kun til skærmlæsere). */


import { useFetch } from "../../hooks/useFetch";
import styles from "../listPage.module.css";

const Reviews = () => {
  const {data, error,loading} = useFetch('reviews');

  if(loading) {
    return <p>Loading</p>
  }

  return (
    <section className={styles.toolbar}>
      {error && <p>{error}</p>}
      <ul className="table-card">
        {data.map((review) => (
          <li key={review._id}>
            <p className="title">{review.author}</p>
            <p className="muted">{review.position}</p>
            <p className="clamp">{review.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );

};
export default Reviews