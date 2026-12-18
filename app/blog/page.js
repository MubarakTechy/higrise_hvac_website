import {posts} from "@/lib/data";
import {Head,Cards,meta} from "@/components/blocks";
export const metadata=meta("HVAC and air conditioning advice","Practical tips on air conditioner care and HVAC maintenance.","/blog");
export default ()=><><Head title="Blog" text="Practical advice on keeping your systems working." crumbs={[["Blog","/blog"]]}/><section className="wrap"><Cards items={posts} base="blog"/></section></>;
