
import { meta, Cta } from "@/components/blocks";
import ServicesClient from "@/components/ServicesClient";

export const metadata = meta(
  "Air Conditioning & HVAC Services in Enugu | HVAC Highriser",
  "Explore HVAC Highriser services in Enugu, including air conditioning installation and repairs, HVAC equipment procurement, ventilation, ductwork, refrigeration and maintenance.",
  "/services"
);

export default function ServicesPage() {
  return (
    <>
      <ServicesClient />
      <Cta />
    </>
  );
}
