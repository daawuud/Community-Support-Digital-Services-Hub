"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";
import { cn } from "@/lib/utils";

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faqList">
      {faqs.map((faq, index) => (
        <article className="faqItem" key={faq.question}>
          <button
            aria-expanded={open === index}
            className="faqQuestion"
            onClick={() => setOpen(open === index ? -1 : index)}
            type="button"
          >
            <span>{faq.question}</span>
            <ChevronDown
              className={cn("faqIcon", open === index && "open")}
              size={20}
              aria-hidden="true"
            />
          </button>
          {open === index ? <p>{faq.answer}</p> : null}
        </article>
      ))}
    </div>
  );
}
