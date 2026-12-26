import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/ServicePage";
import { services } from "@/data/services";
import { seoHead } from "@/lib/seo";

const service = services[2];
export const Route = createFileRoute("/furniture-procurement")({
  head: () => seoHead(service.seoTitle, service.description, service.path),
  component: () => <ServicePage service={service} />,
});
