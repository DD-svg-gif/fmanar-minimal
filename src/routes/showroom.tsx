import { createFileRoute } from "@tanstack/react-router";
import { ServiceLayout } from "@/components/ServicePage";
import { SHOWROOM_ADDRESS, SHOWROOM_ADDRESS_ZH, SHOWROOM_MAP_URL, SHOWROOM_MAP_EMBED_URL } from "@/lib/business-info";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/showroom")({
  head: () => seoHead("Luxury Furniture Showroom in Lecong, Foshan | FMANAR", "Visit the FMANAR furniture showroom in Building A2, Shanghua Intelligent Manufacturing Industrial Park, Lecong, Foshan. Discuss whole-home furniture and material samples.", "/showroom"),
  component: ShowroomPage,
});

function ShowroomPage() {
  return (
    <ServiceLayout>
      <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-12 md:py-20">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[--gold]">Lecong · Shunde · Foshan</p>
        <h1 className="mt-5 max-w-4xl font-display text-4xl leading-tight md:text-6xl">Visit our luxury furniture showroom in Foshan</h1>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">Explore furniture for your home or design project and discuss leather, fabric and wood samples with our team. Contact us to arrange your visit and tell us what you would like to see.</p>
        <img src="/about/zhangting.jpg" alt="FMANAR furniture showroom" width={1600} height={900} className="mt-10 aspect-[16/9] w-full object-cover" />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <h2 className="font-display text-3xl">Showroom address</h2>
            <address className="text-sm not-italic leading-relaxed text-muted-foreground">{SHOWROOM_ADDRESS}</address>
            <p lang="zh-CN" className="text-sm leading-relaxed text-muted-foreground">{SHOWROOM_ADDRESS_ZH}</p>
            <a href={SHOWROOM_MAP_URL} target="_blank" rel="noopener noreferrer" className="inline-block border-b border-[--gold] pb-1 text-sm text-[--gold]">Open address in Google Maps →</a>
            <p className="text-sm leading-relaxed text-muted-foreground">For a whole-home project, bring your floor plan, room dimensions and reference images. Designers and buyers can share drawings, material specifications and product selections in advance.</p>
            <a href="#request-info" className="inline-block border-b border-[--gold] pb-1 text-sm text-[--gold]">Arrange a showroom visit →</a>
          </div>
          <iframe title="FMANAR showroom address in Lecong, Foshan" src={SHOWROOM_MAP_EMBED_URL} className="h-[340px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </ServiceLayout>
  );
}
