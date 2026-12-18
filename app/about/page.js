import { meta } from "@/components/blocks";
import AboutClient from "../../components/AboutClient";

export const metadata = meta(
  "About HVAC Highriser | HVAC Company in Enugu",
  "Meet HVAC Highriser, providing air conditioning, ventilation, refrigeration, installation, repairs and maintenance in Enugu.",
  "/about"
);

export default function AboutPage() {
  return <AboutClient />;
}