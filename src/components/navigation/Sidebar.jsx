/* Sidebar - den sorte menu til venstre.

   Opgave (opgave 2.3 - sæt den ind på sin plads i BackofficeLayout med det samme):
   - Logo øverst.
   - Læg menupunkterne i et array ({ to, label, icon }) og lav dem med map().
   - Brug NavLink, og giv det aktive punkt en anden klasse
     (className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}).
   - Menupunkter: Oversigt, Blogs, Udtalelser, Beskeder, Brugere.

   Styling er klar i sidebar.module.css:
     import styles from "./sidebar.module.css";
   Klasser: sidebar, brand, logo, brandText, nav, section, sectionTitle, link, icon, active
   <ul> inde i .section styles automatisk. */
import styles from "./sidebar.module.css"
import { NavLink } from "react-router-dom"
import logo from "/logo.png"
import {
  DashboardIcon,
  BlogIcon,
  MessageIcon ,
  ReviewIcon,
  UsersIcon,
} from "../icon/icons.js";

export const Sidebar = () => {

  const links =[
    {path:"/backoffice", label : "Oversigt", icon:<DashboardIcon/> },
    {path:"/backoffice/blogs", label : "Bloginlæg", icon:<BlogIcon/> },
    {path:"/backoffice/messages", label :"Beskeder" , icon:<MessageIcon/> },
    {path:"/backoffice/reviews", label : "Udtalelser", icon:<ReviewIcon/> },
    {path:"/backoffice/users", label : "Brugere", icon:<UsersIcon/> }

  ]

  return (
    <div className={styles.sidebar}>
      <div className={styles.brand}>
        <img src={logo} alt="Xtreme Fitness" className={styles.logo} />
        <span className={styles.brandText}>Backoffice</span>
      </div>
      <nav className={styles.nav}>
        <div className={styles.section}>
          <p className={styles.sectionTitle}>Indhold</p>

          <ul>
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === "/backoffice"}
                  className={({ isActive }) =>
                    isActive ? `${styles.link} ${styles.active}` : styles.link
                  }
                >
                  <span className={styles.icon}>{link.icon}</span>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
