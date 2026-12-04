import { services } from "@/content/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ServiceBook() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {services.map((service, index) => (
        <li key={service.id}>
          <details name="services" open={index === 0} className="group">
            <summary
              data-cursor
              className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:py-6 [&::-webkit-details-marker]:hidden"
            >
              <span className="min-w-0">
                <span className="block text-balance font-display text-xl font-semibold tracking-tight group-open:text-accentink sm:text-3xl">
                  {service.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted sm:text-base">
                  {service.blurb}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-xl group-open:border-accent group-open:text-accentink"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <div className="pb-6 sm:pb-8">
              <ul className="max-w-3xl list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-accentink">
                {service.details.map((detail) => (
                  <li key={detail.label ?? detail.text}>
                    {detail.label && <strong className="mr-2 font-semibold text-fg">{detail.label}.</strong>}
                    {detail.text}
                  </li>
                ))}
              </ul>
              <a
                href={buildWhatsAppUrl(service.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-onaccent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Ask on WhatsApp <span aria-hidden="true" className="ml-2">↗</span>
              </a>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
