import { createFileRoute } from "@tanstack/react-router";
import { ServiceLayout } from "@/components/ServicePage";
import { DELIVERY_OPTIONS, PRODUCTION_TIME } from "@/lib/business-info";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/luxury-furniture-manufacturer-china")({
  head: () => seoHead(
    "Luxury Furniture Factory in China | Custom Manufacturing | FMANAR",
    "Work with FMANAR, a China luxury furniture manufacturer for villas, homeowners and interior designers. Custom production, material samples and orders from one piece.",
    "/luxury-furniture-manufacturer-china",
  ),
  component: ManufacturingPage,
});

const capabilities = [
  {
    title: "Whole-home furniture coordination",
    text: "Create a coordinated selection for living rooms, dining rooms, bedrooms, studies and relaxation spaces. We can help match furniture across your home while discussing the style and requirements of each room.",
    href: "/villa-furniture", link: "Furniture for homeowners & villas",
  },
  {
    title: "Custom furniture production to drawings",
    text: "Interior designers and project teams can provide furniture drawings, dimensions and material specifications. We can manufacture to drawings and coordinate the custom furniture requirements of your project.",
    href: "/interior-designers", link: "Manufacturing support for designers",
  },
  {
    title: "Leather, fabric & wood samples",
    text: "Material choices shape the look and feel of a furniture project. We can provide leather, fabric and wood samples. Share your required materials, textures and finishes so we can discuss the specifications together.",
  },
  {
    title: "Orders from one piece & third-party inspection",
    text: "Orders can start from one piece, and we accept third-party inspection. Buyers can discuss product selections, quantities, material requirements and inspection arrangements directly with our team.",
    href: "/furniture-procurement", link: "Discuss furniture procurement",
  },
];

const questions = [
  { question: "Is FMANAR a furniture manufacturer in China?", answer: "Yes. FMANAR is a furniture manufacturer in China working with luxury homeowners, interior designers and procurement teams. You can visit our showroom in Lecong, Foshan to discuss your furniture requirements." },
  { question: "Can your factory supply a whole villa or luxury home?", answer: "We can coordinate furniture across multiple rooms, including living, dining, bedroom and study spaces. Send us the rooms you want to furnish and any plans or reference images so we can discuss a coordinated selection." },
  { question: "Can I order custom furniture from my own drawings?", answer: "Yes. We can manufacture to drawings and provide leather, fabric and wood samples. Dimensions, materials and other project requirements are discussed with you before the custom specifications are confirmed." },
  { question: "What is the minimum order quantity?", answer: "Orders can start from one piece. Tell us your selected product and material or customization requirements so we can confirm the details and quotation." },
  { question: "How long does furniture production take?", answer: PRODUCTION_TIME },
  { question: "Can you arrange shipping from China to my home?", answer: DELIVERY_OPTIONS },
];

function ManufacturingPage() {
  return (
    <ServiceLayout>
      <section className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-12 md:py-20">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[--gold]">China manufacturing · Foshan showroom</p>
          <h1 className="mt-5 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">Luxury furniture manufacturer in China</h1>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">FMANAR manufactures custom furniture for luxury homes, villas and interior design projects. Work directly with our team on whole-home furniture coordination, production to drawings and material requirements, with orders starting from one piece.</p>
          <a href="#request-info" className="mt-8 inline-block border-b border-[--gold] pb-2 text-sm text-[--gold]">Discuss your furniture project →</a>
        </div>
        <img src="/about/mujia.jpeg" alt="Furniture frame construction at FMANAR" width={1200} height={1000} className="aspect-[6/5] w-full object-cover" />
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-12 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">A furniture factory for luxury residential projects</h2>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">Whether you are furnishing your own residence, developing an interior design scheme or sourcing furniture for a project, start with the details that matter to your order. We will discuss your drawings, room requirements and material selections rather than treating every project as the same furniture package.</p>
        <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {capabilities.map(item => (
            <article key={item.title} className="border-t border-border/40 pt-6">
              <h3 className="font-display text-2xl md:text-3xl">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              {"href" in item && <a href={item.href} className="mt-5 inline-block border-b border-[--gold] pb-1 text-sm text-[--gold]">{item.link} →</a>}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] border-t border-border/40 px-6 py-12 md:px-12 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">Planning a furniture order from China</h2>
        <ol className="mt-8 grid gap-8 text-sm leading-relaxed md:grid-cols-2">
          <li><h3 className="font-display text-2xl">01 · Share your project</h3><p className="mt-3 text-muted-foreground">Send your destination, room list, product selections and any drawings or reference images. Tell us about your preferred style and material requirements.</p></li>
          <li><h3 className="font-display text-2xl">02 · Discuss the specifications</h3><p className="mt-3 text-muted-foreground">Our team will discuss dimensions, materials, quantities and any required samples with you, then confirm the details for your quotation.</p></li>
          <li><h3 className="font-display text-2xl">03 · Confirm production timing</h3><p className="mt-3 text-muted-foreground">{PRODUCTION_TIME}</p></li>
          <li><h3 className="font-display text-2xl">04 · Agree inspection & delivery</h3><p className="mt-3 text-muted-foreground">We accept third-party inspection. Discuss customs clearance and home delivery, or port handover to your own ocean freight provider, with the scope and costs confirmed for your order.</p></li>
        </ol>
      </section>

      <section className="mx-auto max-w-[1000px] px-6 py-12 md:px-12 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">Questions about our furniture manufacturing</h2>
        <div className="mt-8 divide-y divide-border/40">
          {questions.map(item => <details key={item.question} className="py-5"><summary className="cursor-pointer text-base">{item.question}</summary><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p></details>)}
        </div>
        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">Explore our <a href="/products" className="underline underline-offset-4">luxury and minimalist furniture collections</a>, <a href="/showroom" className="underline underline-offset-4">arrange a visit to the Foshan showroom</a>, or contact our team below to discuss your requirements.</p>
      </section>
    </ServiceLayout>
  );
}
