import { useRef } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { ALL_ITEMS, byId } from "../data/menu.js";
import { BRANCHES, LINKS } from "../data/site.js";
import { useInView } from "../hooks/useInView.js";
import { useCountUp } from "../hooks/useCountUp.js";
import { tilt, untilt } from "../lib/motion.js";
import Photo from "../components/Photo.jsx";
import RevealTitle from "../components/RevealTitle.jsx";
import { IconFb, IconFlame, IconPin, IconScooter, IconStar } from "../components/Icons.jsx";

/* "Why Flaky?" bento grid with live counters. */
export default function Why() {
  const { t, L, lang } = useLang();
  const ref = useRef(null);
  const seen = useInView(ref);
  const fans = useCountUp(103, { duration: 1800, start: seen });
  const rating = useCountUp(4.3, { decimals: 1, duration: 1400, start: seen });
  const items = useCountUp(ALL_ITEMS.length, { duration: 1500, start: seen });
  return (
    <section className="fk-why" id="why" ref={ref}>
      <RevealTitle text={t.why.title} className="fk-h2 fk-h2--dark" />
      <div className="fk-bento">
        <article className="fk-tile fk-tile--photo" data-reveal onPointerMove={tilt} onPointerLeave={untilt}>
          <Photo file={byId("four-season").img} w={900} sizes="(max-width: 760px) 100vw, 50vw" />
          <div className="fk-tile__over">
            <span className="fk-tile__icon"><IconFlame size={24} /></span>
            <h3>{t.why.fresh}</h3>
            <p>{t.why.freshSub}</p>
          </div>
        </article>
        <article className="fk-tile fk-tile--orange" data-reveal style={{ "--d": ".08s" }}>
          <b className="fk-tile__num" dir="ltr">{fans}K+</b>
          <p>{t.why.fans}</p>
          <a href={LINKS.facebook} target="_blank" rel="noopener noreferrer" className="fk-tile__link" aria-label="Facebook"><IconFb size={20} /></a>
        </article>
        <article className="fk-tile fk-tile--honey" data-reveal style={{ "--d": ".16s" }}>
          <b className="fk-tile__num"><IconStar size={36} /> <span dir="ltr">{rating}</span></b>
          <p>{t.why.rating}</p>
        </article>
        <article className="fk-tile fk-tile--mosaic" data-reveal style={{ "--d": ".18s" }}>
          <div className="fk-mosaic" aria-hidden="true">
            {["nutella", "philly-steak", "lotus", "mix-cheese"].map((id) => <Photo key={id} file={byId(id).img} w={240} />)}
          </div>
          <b className="fk-tile__num" dir="ltr">{items}+</b>
          <p>{t.why.items}</p>
        </article>
        <article className="fk-tile fk-tile--green" data-reveal style={{ "--d": ".22s" }}>
          <span className="fk-tile__icon"><IconScooter size={26} /></span>
          <h3>{t.why.delivery}</h3>
          <p>{t.why.deliverySub}</p>
        </article>
        <article className="fk-tile fk-tile--cream" data-reveal style={{ "--d": ".28s" }}>
          <span className="fk-tile__icon fk-tile__icon--or"><IconPin size={26} /></span>
          <h3>{t.why.where}</h3>
          <p>{BRANCHES.map((b) => L(b.area)).join(lang === "ar" ? "، " : ", ")}</p>
        </article>
      </div>
    </section>
  );
}
