import type { ReactNode } from "react";
import { RequestInfo } from "./RequestInfo";
import { services } from "@/data/services";
import { SHOWROOM_ADDRESS } from "@/lib/business-info";

export function ServiceLayout({children}: {children: ReactNode}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/40 px-6 py-6 md:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6">
          <a href="/" aria-label="FMANAR home" className="font-display text-2xl tracking-[0.3em]">FMANAR</a>
          <nav aria-label="Main navigation" className="flex flex-wrap gap-5 text-[10px] uppercase tracking-[0.18em] md:text-xs">
            <a href="/">Home</a><a href="/products">Products</a><a href="/about">About us</a><a href="/contact">Contact us</a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <RequestInfo />
      <footer className="border-t border-border/40 px-6 py-12 md:px-12">
        <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-2">
          <div><p className="font-display text-2xl tracking-[0.2em]">FMANAR</p><p className="mt-4 max-w-lg text-xs leading-relaxed text-muted-foreground">Showroom: {SHOWROOM_ADDRESS}</p></div>
          <nav aria-label="Project services" className="flex flex-col items-start gap-3 text-sm text-muted-foreground">
            <a href="/luxury-furniture-manufacturer-china">Luxury furniture manufacturing in China</a>
            {services.map(service => <a key={service.path} href={service.path}>{service.label}</a>)}
            <a href="/showroom">Visit the showroom</a><a href="/delivery">Production & delivery</a><a href="/privacy-policy">Privacy policy</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export function ServicePage({service}: {service: (typeof services)[number]}) {
  return (
    <ServiceLayout>
      <section className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-12 md:py-20">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[--gold]">{service.label}</p>
          <h1 className="mt-5 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">{service.title}</h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{service.intro}</p>
          <a href="#request-info" className="mt-8 inline-block border-b border-[--gold] pb-2 text-sm text-[--gold]">{service.cta} →</a>
        </div>
        <img src={service.image} alt={service.imageAlt} width={1200} height={1000} className="aspect-[6/5] w-full object-cover" />
      </section>
      <section className="mx-auto grid max-w-[1400px] gap-x-16 gap-y-10 px-6 py-12 md:grid-cols-2 md:px-12 md:py-16">
        {service.sections.map(section => <article key={section.title} className="border-t border-border/40 pt-6"><h2 className="font-display text-2xl md:text-3xl">{section.title}</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{section.text}</p></article>)}
      </section>
      <section className="mx-auto max-w-[1000px] px-6 py-12 md:px-12 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">Planning your project</h2>
        <div className="mt-8 divide-y divide-border/40">
          {service.questions.map(item => <details key={item.question} className="py-5"><summary className="cursor-pointer text-base">{item.question}</summary><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p></details>)}
        </div>
        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">You can also <a href="/products" className="underline underline-offset-4">explore our furniture collections</a> or <a href="/showroom" className="underline underline-offset-4">plan a showroom visit in Foshan</a>.</p>
      </section>
    </ServiceLayout>
  );
}
