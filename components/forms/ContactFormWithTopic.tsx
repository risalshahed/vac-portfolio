"use client";

import { useSearchParams } from "next/navigation";
import ContactForm from "@/components/forms/ContactForm";
import { CONTACT_TOPIC_PARAM, toContactTopic } from "@/content/contact";

/** Reads ?topic= on the client so /contact stays static. Wrap in <Suspense>. */
const ContactFormWithTopic = () => {
  const topic = toContactTopic(useSearchParams().get(CONTACT_TOPIC_PARAM));
  return <ContactForm defaultTopic={topic} />;
};

export default ContactFormWithTopic;
