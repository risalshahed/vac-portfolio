"use client";

import { useSearchParams } from "next/navigation";
import ContactEmailFallback from "@/components/forms/ContactEmailFallback";
import { CONTACT_TOPIC_PARAM, toContactTopic } from "@/content/contact";

/** Reads ?topic= on the client so /contact stays static. Wrap in <Suspense>. */
const ContactEmailFallbackWithTopic = () => {
  const topic = toContactTopic(useSearchParams().get(CONTACT_TOPIC_PARAM));
  return <ContactEmailFallback topic={topic} />;
};

export default ContactEmailFallbackWithTopic;
