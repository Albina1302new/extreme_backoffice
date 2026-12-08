/* Login - siden uden sidebar (se Figma: "Login" x2).

   Opgave:
   - Formular med email og adgangskode (react-hook-form + yup).
   - Kald login fra useAuthContext. Ved succes: gå til /backoffice.
   - Vis fejl fra API'et (forkert login, eller brugeren er ikke admin). Først som tekst,
     i opgave 5.3 med Alert.
   - Byg FormField og Input, mens I bygger denne formular (opgave 4.1). Login kobles på i opgave 4.2.

   Styling er klar i login.module.css:
     import styles from "./login.module.css";//
   Klasser: page, intro, logo, line, footer, formSide, card, back
   Global klasse: muted (grå tekst). <h1>/<p> i .intro og <h2> i .card styles automatisk. */
import styles from "./login.module.css";

function Login(){
  return (
    <main className={styles.page}>
      <div className={styles.intro}>
        <h1 className={styles.introH1}>STYR INDHOLDET PÅ XTREMEFITNESS.DK</h1>
        <p>Blogindlæg, beskeder, udtalelser og brugere – samlet ét sted.</p>
        <span>© 2025 Xtreme Fitness · Kun for administratorer</span>
      </div>
    </main>
  );
}

export default Login;
