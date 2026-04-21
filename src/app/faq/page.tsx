import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function FaqPage() {
  const faqs = [
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all our products. If you're not satisfied with your purchase, you can return it for a full refund or exchange within 30 days of receipt. The product must be in its original condition and packaging."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping typically takes 3-5 business days within India. We also offer expedited 2-day shipping for an additional fee. You'll receive a tracking number as soon as your order is dispatched."
    },
    {
      question: "Are JustCase cases protective?",
      answer: "Absolutely. Our cases are designed to offer excellent protection without adding bulk. We use a dual-layer construction with shock-absorbent materials to protect your phone from drops and impacts. Many of our models meet military-grade drop test standards."
    },
    {
      question: "Are your cases compatible with wireless charging?",
      answer: "Yes, all our cases are designed to be fully compatible with Qi-certified wireless chargers. You can charge your phone without removing the case."
    },
    {
      question: "How do I clean my phone case?",
      answer: "For most of our cases, you can simply wipe them down with a damp cloth and a little bit of mild soap. For clear cases, this can help prevent yellowing over time. Avoid using harsh chemicals or abrasive materials."
    },
     {
      question: "Do you ship internationally?",
      answer: "Currently, we only ship within India. We are working on expanding our shipping options to more countries in the near future. Stay tuned for updates!"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Frequently Asked Questions</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Have questions? We've got answers. If you can't find what you're looking for, feel free to contact our support team.
        </p>
      </div>
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}
