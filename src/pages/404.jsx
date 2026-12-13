/* 404 - vises for adresser, der ikke findes (path='*').

   Opgave:
   - Overskrift, kort tekst og en knap tilbage til oversigten (se Figma: "404").
   - Byg Button (opgave 2.5), og brug den her med to-proppen: <Button to="/backoffice">...</Button>

   Styling er klar i notFound.module.css:
     import styles from "./notFound.module.css";
   Klasser: notFound, code, buttons, link
   Global klasse: muted (grå tekst). <h1> inde i .notFound styles automatisk. */


import { Button } from "../components/button/Button";
import styles from "./notFound.module.css";

const NotFound = () => {
  return (
    <section className={styles.notFound}>
      <p className={styles.code}>404</p>

      <h1>SIDEN FINDES IKKE</h1>

      <p className="muted">
        Linket kan være forkert, eller indholdet er blevet slettet.
      </p>

      <div className={styles.buttons}>
        <Button to="/backoffice" variant="primary">
          Til oversigten
        </Button>
      </div>
    </section>
  );
};

export default NotFound;