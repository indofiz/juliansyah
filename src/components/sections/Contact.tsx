import Image from "next/image";
import { getContent } from "@/content";
import { mailto } from "@/lib/mailto";
import { whatsappHref } from "@/lib/whatsapp";
import { trackAttrs, type TrackAttrs } from "@/lib/analytics";
import { Icon } from "../ui/Icon";
import { Placeholder, isTodo } from "../ui/Placeholder";
import { Badge, Button } from "../ui/primitives";
import { CopyEmail } from "../contact/CopyEmail";

/** A link, or its label as a dashed placeholder while the href is a "TODO:". */
function MaybeLink({ href, label, download, track }: { href: string; label: string; download?: boolean; track?: TrackAttrs }) {
  if (isTodo(href)) {
    return (
      <span className="todo" title={href}>
        {label}
      </span>
    );
  }
  const isExternal = /^https?:\/\//.test(href);
  const external = isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
  // download only works for files on this site; an external page just opens.
  return (
    <a href={href} download={(download && !isExternal) || undefined} {...external} {...track}>
      {label}
    </a>
  );
}

/** "I reply with my questions {reply}." with the reply time (or its placeholder) in place. */
function Step({ text, reply }: { text: string; reply: string }) {
  const [before, after] = text.split("{reply}");
  if (after === undefined) return <>{text}</>;
  return (
    <>
      {before}
      <Placeholder text={reply} />
      {after}
    </>
  );
}

/**
 * How do I reach you? Left: what to do (email, WhatsApp, copy the address,
 * or the résumé for recruiters). Right: what to expect (who answers, when
 * they're free, what happens after you write, the time zone). One column
 * on ≤ 900px, with the card last.
 */
export async function Contact() {
  const { about, contact, footer, site } = await getContent();
  const { card } = contact;
  const mailHref = mailto(site.email, contact.mail);
  const chatHref = whatsappHref(contact.whatsapp.number, contact.whatsapp.text);
  return (
    <section id="contact" className="section cta" aria-labelledby="contact-title">
      <div className="container">
        <div className="cta-panel" data-cta data-reveal>
          <span className="cta-glow-corner" />
          <span className="cta-glow-bottom" />
          <span className="dots cta-dots" />

          <div className="cta-copy">
            <Badge icon="mail">{contact.badge}</Badge>
            <h2 id="contact-title" className="cta-title grad-text">
              {contact.title}
            </h2>
            <p className="cta-text">{contact.text}</p>
            <div className="btn-row cta-actions">
              <Button href={mailHref} icon="send" track={trackAttrs("contact_click", { method: "email", location: "contact" })}>
                {contact.primary}
              </Button>
              <Button href={chatHref} variant="ghost" icon="whatsapp" track={trackAttrs("contact_click", { method: "whatsapp", location: "contact" })}>
                {contact.whatsapp.label}
              </Button>
            </div>
            <CopyEmail />
            <p className="cta-hiring">
              {contact.hiring.text} <MaybeLink href={footer.resume.href} label={contact.hiring.resume} download track={trackAttrs("resume_view", { location: "contact" })} />
              <span aria-hidden="true"> · </span>
              <MaybeLink href={site.linkedin} label={contact.hiring.linkedin} />
            </p>
          </div>

          <div className="cta-card" data-reveal>
            <div className="cta-card-head">
              <Image className="cta-card-avatar" src={about.photo.src} alt="" width={about.photo.width} height={about.photo.height} sizes="3.25rem" />
              <div>
                <p className="cta-card-name">{site.name}</p>
                <p className="cta-card-sub">{card.sub}</p>
              </div>
            </div>
            <p className="status status-live cta-avail">
              <span className="sr-only">{card.availabilityLabel}: </span>
              <Placeholder text={card.availability} />
            </p>
            <h3 className="cta-card-title">{card.nextTitle}</h3>
            {/* role="list": Safari drops list semantics when list-style is none. */}
            <ol className="cta-steps" role="list">
              {card.steps.map((s) => (
                <li key={s}>
                  <span>
                    <Step text={s} reply={card.reply} />
                  </span>
                </li>
              ))}
            </ol>
            <p className="cta-card-place">
              <Icon name="mapPin" size={15} />
              <span className="sr-only">{card.placeLabel}: </span>
              {card.place}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
