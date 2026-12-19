"use client";

import { useState, type ReactNode } from "react";

interface FaqItem {
  question: string;
  answer: ReactNode;
}

const faqs: FaqItem[] = [
  {
    question: "What is AIESEC?",
    answer:
      "AIESEC is a global youth-led organisation that develops leadership through volunteering, internships, and membership experiences. In Nigeria, we connect young people to opportunities to learn, lead, and make an impact locally and globally.",
  },
  {
    question: "What opportunities does AIESEC offer?",
    answer:
      "You can volunteer in communities across Nigeria, participate in international exchanges, join AIESEC as a member, or explore opportunities to work with organisations and partners.",
  },
  {
    question: "Who can participate in an AIESEC exchange?",
    answer:
      "Young Nigerians who meet the requirements for a specific exchange opportunity can apply. Eligibility may vary depending on the programme, destination, and role.",
  },
   {
    question: "How do I apply for an international exchange?",
    answer: (
      <>
        Explore available exchange opportunities at{" "}
        <a
          href="https://aiesec.ng/ogx"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold underline underline-offset-2 hover:opacity-80"
        >
          aiesec.ng/ogx
        </a>
        , find one that matches your interests and eligibility, and submit an
        application. Our team will guide you through the process.
      </>
    ),
  },
  {
    question: "Is AIESEC in my city?",
    answer:
      "AIESEC is currently present in the following cities and regions in Nigeria: Abeokuta, Abuja, Akure, Awka, Benin City, Calabar, Enugu, Ekiti, Ibadan, Ile-Ife, Ilorin, Jos, Kano, Lagos, Port Harcourt, and Zaria.",
  },
  {
    question: "Who can become a member of AIESEC in Nigeria?",
    answer:
      "AIESEC is open to young people in Nigeria who want to develop their skills, gain practical experience, build connections, and take on leadership opportunities.",
  },
  {
    question: "Do I need previous experience to become a member?",
    answer:
      "No. AIESEC is a learning environment, and many roles provide opportunities to develop practical skills while working with a team and taking on real responsibilities.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="bg-aiesec-section px-4 py-10 lg:px-20 lg:py-21">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,431px)_minmax(0,664px)] lg:justify-between lg:gap-13">
        <h2 className="max-w-84.5 text-subheading text-aiesec-blue lg:max-w-none lg:tracking-[-0.01em] lg:text-rd-heading-02 lg:text-adaptive-48! lg:leading-[1.2]">
          Frequently Asked Questions (FAQs)
        </h2>

        <div className="flex flex-col gap-6 bg-white lg:gap-4 lg:bg-transparent">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={
                  isOpen
                    ? "rounded-2xl bg-aiesec-blue p-4 text-white lg:p-5"
                    : "text-aiesec-neutral-950 lg:text-aiesec-heading"
                }
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 text-left text-xl font-semibold leading-6 lg:tracking-[-0.01em] lg:text-adaptive-24 lg:leading-[1.3333333] ${
                    isOpen ? "text-white" : "lg:min-h-16 lg:px-5 lg:py-4"
                  }`}
                >
                  <span>{faq.question}</span>
                  <span className="shrink-0 lg:[&>svg]:size-8">
                    {isOpen ? (
                      <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
                        <path d="M5 12h14" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-4 text-body text-white lg:text-adaptive-16 lg:leading-[1.5]">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
