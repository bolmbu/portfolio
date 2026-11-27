"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

type Detail = { title: string; text: string };
export default function TechnicalAccordion({ items }: { items: readonly Detail[] }) {
  return (
    <Accordion.Root
      className="technical-accordion"
      type="single"
      collapsible
      defaultValue={items[0]?.title}
    >
      {items.map((item) => (
        <Accordion.Item key={item.title} value={item.title} className="accordion-item">
          <Accordion.Header>
            <Accordion.Trigger className="accordion-trigger">
              {item.title}
              <Plus size={20} aria-hidden="true" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="accordion-content">
            <p>{item.text}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
