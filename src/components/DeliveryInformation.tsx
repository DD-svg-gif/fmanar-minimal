import { DELIVERY_OPTIONS, PRODUCTION_TIME } from "@/lib/business-info";

export function DeliveryInformation() {
  return (
    <div className="space-y-9 text-sm leading-relaxed">
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Production time</h2>
        <p className="opacity-80">{PRODUCTION_TIME}</p>
        <p className="opacity-80">Please contact us with your selected products and any custom dimensions, drawings or material requirements so we can confirm your project schedule.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Customs clearance & home delivery</h2>
        <p className="opacity-80">We can arrange customs clearance and delivery to your home. Share your destination and delivery requirements with our team so the route, service scope and costs can be confirmed.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Port handover & your own freight provider</h2>
        <p className="opacity-80">If you already work with an ocean freight provider, we can hand over your order at the port. Please discuss the handover port, responsibilities and shipment details with us in advance.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Plan your delivery</h2>
        <p className="opacity-80">Production time is separate from transit time. Customs clearance, delivery arrangements and any additional services are confirmed for your specific destination and order.</p>
        <a href="/contact" className="inline-block border-b border-current pb-1">Discuss production & delivery →</a>
      </section>
    </div>
  );
}

export function ShippingInformation() {
  return (
    <div className="space-y-9 text-sm leading-relaxed">
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Two ways to ship your furniture</h2>
        <p className="opacity-80">{DELIVERY_OPTIONS}</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Confirm the scope before shipment</h2>
        <p className="opacity-80">Please provide your destination, selected furniture and delivery requirements when making an inquiry. Our team will discuss the freight arrangement, customs clearance, costs and handover details with you.</p>
        <p className="opacity-80">If you need assembly, unpacking, room placement, insurance or other additional services, please ask us to confirm their availability and scope for your order.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Production & transit</h2>
        <p className="opacity-80">{PRODUCTION_TIME}</p>
        <a href="/contact" className="inline-block border-b border-current pb-1">Ask about your shipment →</a>
      </section>
    </div>
  );
}
