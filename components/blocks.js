import Link from "next/link";
import Image from "next/image";
import {site,services,posts,img} from "@/lib/data";
import {Reveal} from "./ui";
export const meta=(title,description,path)=>({title,description,alternates:{canonical:path},openGraph:{title,description,url:path,images:[img(8)]},twitter:{card:"summary_large_image"}});
export const Ld=({d})=><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org",...d})}}/>;
export const Head=({title,text,crumbs=[]})=><div className="head"><div className="wrap">{crumbs.length>0&&<><nav aria-label="Breadcrumb"><Link href="/">Home</Link>{crumbs.map(([n,h])=><span key={h}> / <Link href={h}>{n}</Link></span>)}</nav><Ld d={{"@type":"BreadcrumbList",itemListElement:[["Home","/"],...crumbs].map(([name,h],i)=>({"@type":"ListItem",position:i+1,name,item:site.url+h}))}}/></>}<h1>{title}</h1><p>{text}</p></div></div>;
export const Cards=({items=services,base="services"})=><div className="grid">{items.map((s,i)=><Reveal key={s.slug} delay={i%3*.1}><Link className="card" href={`/${base}/${s.slug}`}><div className="pic"><Image src={img(s.n)} alt={s.title} fill sizes="(max-width:700px) 100vw,33vw"/></div><h3>{s.title}</h3><p>{s.text||s.body[0].slice(0,90)+"…"}</p><b>{base=="blog"?"Read article":"Learn more"}</b></Link></Reveal>)}</div>;
export const Cta=()=><section className="dark"><Reveal className="wrap"><h2>Need cooling, ventilation or refrigeration help?</h2><p>Tell us what is happening and where you are.</p><div className="row"><Link className="btn" href="/contact">Request a service</Link><a className="btn alt" href={`tel:${site.tel}`}>Call us</a><a className="btn alt" href={site.wa}>WhatsApp us</a></div></Reveal></section>;
