import { services } from "@/data/services";

export function ProjectServices() {
  return (
    <section aria-label="Furniture project services" className="border-t border-border/40 px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[--gold]">Manufactured in China · Showroom in Foshan</p>
        <h2 className="mt-4 font-display text-3xl leading-tight md:text-5xl">Luxury furniture manufactured in China</h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">FMANAR is a custom furniture manufacturer for luxury homes and villa projects. Work directly with our team on whole-home furniture coordination, production to drawings, material samples and project procurement.</p>
        <a href="/luxury-furniture-manufacturer-china" className="mt-6 inline-block border-b border-[--gold] pb-1 text-sm text-[--gold]">Explore our furniture manufacturing capabilities →</a>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {services.map(service => (
            <a key={service.path} href={service.path} className="group border-t border-border/50 pt-6">
              <h3 className="font-display text-2xl transition group-hover:text-[--gold]">{service.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.title}</p>
              <span className="mt-5 inline-block text-xs uppercase tracking-widest text-[--gold]">Explore services →</span>
            </a>
          ))}
        </div>
        <a href="/showroom" className="mt-10 inline-block border-b border-[--gold] pb-1 text-sm text-[--gold]">Visit our Lecong, Foshan showroom →</a>
      </div>
    </section>
  );
}
