import SEO from '../seo/SEO.jsx';
import { buildContactSchema } from '../seo/structuredData.js';
import PageHero from '../components/PageHero.jsx';
import Contact from '../components/Contact.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Reservation from '../components/Reservation.jsx';

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us | The Beans Talk – Baramati & Indapur Café"
        description="Get in touch with The Beans Talk in Baramati and Indapur, Maharashtra. Find phone numbers, WhatsApp chat links, email placeholder, business hours, social links, contact form, and table requests."
        path="/contact"
        image="/images/location-indapur.webp"
        structuredData={buildContactSchema()}
      />

      <PageHero
        eyebrow="Get in Touch"
        title="Contact The Beans Talk"
        subtitle="Questions about our menu, directions, opening hours, or group seating? Reach our Baramati or Indapur branch directly via WhatsApp or send us a message below."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' }
        ]}
      />

      <Contact showHeading={false} />
      <ContactForm />
      <Reservation defaultBranchId="baramati" altBg={false} />
    </>
  );
}
