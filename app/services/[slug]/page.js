import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {services,site,img} from "@/lib/data";
import {Head,Cta,Ld,meta} from "@/components/blocks";
export const generateStaticParams=()=>services.map(({slug})=>({slug}));
const get=async p=>services.find(x=>x.slug===p.slug);
export async function generateMetadata({params}){const s=await get(await params);return s?meta(`${s.title} in Enugu`,`${s.text} Serving Enugu from 9th Mile Corner.`,`/services/${s.slug}`):{}}
export default async function P({params}){const s=await get(await params);if(!s)notFound();return <><Head title={`${s.title} in Enugu`} text={s.text} crumbs={[["Services","/services"],[s.title,`/services/${s.slug}`]]}/><section className="wrap two"><div className="tall"><Image src={img(s.n)} alt={s.title} fill sizes="(max-width:700px) 100vw,50vw"/></div><div><h2>What is involved</h2><ul>{s.points.map(x=><li key={x}>{x}</li>)}</ul><p>Send us your location and a short description of the job. See our <Link href="/projects">project photos</Link> or <Link href="/services">other services</Link>.</p><Link className="btn" href="/contact">Request this service</Link></div></section><Ld d={{"@type":"Service",name:s.title,areaServed:"Enugu State",provider:{"@type":"HVACBusiness",name:site.name}}}/><Cta/></>}
