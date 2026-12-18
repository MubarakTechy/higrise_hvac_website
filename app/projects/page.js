import {projects} from "@/lib/data";
import {Gallery} from "@/components/ui";
import {Head,Cta,meta} from "@/components/blocks";
export const metadata=meta("HVAC project photos","Photos of air conditioning units, ductwork and diffusers from HVAC Highriser in Enugu.","/projects");
export default ()=><><Head title="Our work" text="Select a photo to view it larger." crumbs={[["Projects","/projects"]]}/><section className="wrap"><Gallery items={projects}/></section><Cta/></>;
