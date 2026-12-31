import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import VideoHead from "@/components/VideoHead";
import ContactForm from "@/components/ContactForm";
import { site, videos } from "@/lib/site";
import Letters from "@/components/Letters";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a demo or ask for a site assessment by form, WhatsApp, phone or email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
        <section id="contact" className="sec" aria-labelledby="contact-title">
          <VideoHead src={videos.contact}>
            <p className="eyebrow">Contact / Book a Demo</p>
            <Letters as="h1" className="display" id="contact-title">
              Show us the machine or stockyard that worries you most.
            </Letters>
            <p className="lede">
              Ask for a demonstration or a site assessment. We will reply with
              the next step.
            </p>
          </VideoHead>

          <div className="wrap sec-body">
            <div className="contact">
              <Reveal>
                <ContactForm />
              </Reveal>

              <Reveal delay={120}>
                <address className="reach">
                  <h3 className="about-h">Reach us directly</h3>
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                    <span>WhatsApp</span>
                    {site.phoneDisplay}
                  </a>
                  <a href={`tel:${site.phoneHref}`}>
                    <span>Phone</span>
                    {site.phoneDisplay}
                  </a>
                  <a href={`mailto:${site.email}`}>
                    <span>Email</span>
                    {site.email}
                  </a>
                  <p>
                    <span>Office</span>
                    {site.address}
                  </p>
                </address>
              </Reveal>
            </div>
          </div>
        </section>
  );
}
