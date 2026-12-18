import {site} from "@/lib/data";
import {Enquiry} from "@/components/ui";
import {Head,meta} from "@/components/blocks";
export const metadata=meta("Contact our Enugu HVAC team","Call, WhatsApp or request HVAC service from 9th Mile Corner, Enugu.","/contact");
export default ()=><><Head title="Request a service" text="Tell us what you need." crumbs={[["Contact","/contact"]]}/><section className="wrap two"><Enquiry/><div><h2>Contact</h2><p><a href={`tel:${site.tel}`}>{site.tel}</a></p><p><a href={site.wa}>Chat on WhatsApp</a></p><p>{site.address}</p>{site.hours.map(h=><p key={h}>{h}</p>)}</div></section></>;
