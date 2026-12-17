import { useLang } from "../i18n/LangContext.jsx";
import { LINKS } from "../data/site.js";
import Logo from "../components/Logo.jsx";
import { IconFb, IconGlobe, IconIg, IconMail } from "../components/Icons.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="fk-foot">
      <div className="fk-foot__brand">
        <Logo alt="Flaky" />
        <div><b dir="ltr">FLAKY;</b><span>{t.foot}</span></div>
      </div>
      <div className="fk-foot__social">
        <a href={LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><IconFb /></a>
        <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IconIg /></a>
        <a href={LINKS.website} target="_blank" rel="noopener noreferrer" aria-label="flakyeg.com"><IconGlobe /></a>
        <a href={LINKS.email} aria-label="Email"><IconMail /></a>
      </div>
      <p className="fk-foot__copy" dir="ltr">© {new Date().getFullYear()} Flaky Egypt</p>
    </footer>
  );
}
