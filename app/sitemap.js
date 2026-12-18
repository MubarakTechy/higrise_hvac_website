import {site,services,posts} from "@/lib/data";
export default ()=>["","/about","/services","/projects","/blog","/contact",...services.map(s=>"/services/"+s.slug),...posts.map(p=>"/blog/"+p.slug)].map(p=>({url:site.url+p}));
