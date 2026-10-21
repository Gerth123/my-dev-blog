import type {ReactNode} from 'react';

import styles from './contact.module.css';

const EMAIL = 'kontakt@robin-gerth.de';
const PROFILE_URL = 'https://linkedin.com/in/robin-gerth-47100031b/';

export default function Contact(): ReactNode {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.content}>
        <div>
          <h2 className={styles.heading}>Contact me</h2>
          <p className={styles.intro}>
            Feel free to reach out if you want to talk about tech or have a project in mind:
          </p>
          <ul className={styles.points}>
            <li>I bring experience with e-commerce systems, CI/CD pipelines and AI integration.</li>
            <li>I enjoy teams that value clean code, automation and security.</li>
          </ul>
        </div>

        <div>
          <p className={styles.lead}>Looking forward to hearing from you!</p>
          <ul className={styles.links}>
            <li>
              <span className={styles.icon} aria-hidden="true" />
              <a className={styles.mail} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <span className={styles.icon} aria-hidden="true" />
              <a
                className={styles.profile}
                href={PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer">
                Profile Page
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}