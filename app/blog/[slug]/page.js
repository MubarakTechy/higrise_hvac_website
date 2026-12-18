import {notFound} from "next/navigation";
import {posts} from "@/lib/data";
import {Head,Cta,Ld,meta} from "@/components/blocks";
export const generateStaticParams=()=>posts.map(({slug})=>({slug}));
const get=async params=>{const{slug}=await params;return posts.find(p=>p.slug===slug)};
export async function generateMetadata({params}){const p=await get(params);return p?meta(p.title,p.body[0].slice(0,150),`/blog/${p.slug}`):{}}
export default async function P({params}){const p=await get(params);if(!p)notFound();return <><Head title={p.title} text="" crumbs={[["Blog","/blog"],[p.title,`/blog/${p.slug}`]]}/><article className="wrap">{p.body.map(t=><p key={t}>{t}</p>)}</article><Ld d={{"@type":"Article",headline:p.title,datePublished:p.date}}/><Cta/></>}
