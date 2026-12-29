import { createContext, useContext, useState, type ReactNode } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
const MetaContext=createContext<(value:{title:string;description:string})=>void>(()=>{});
export const useMetaSetter=()=>useContext(MetaContext);
export default function PageMetaProvider({children}:{children:ReactNode}){
 const {pathname}=useLocation();const [meta,setMeta]=useState({title:'Technophiles: Building the Businesses That Get Africa’s Producers Paid',description:'Focused companies for Africa’s producers.'});
 const url=`https://technophilesafrica.com${pathname==='/'?'/':pathname.replace(/\/$/,'')}`;
 return <HelmetProvider><MetaContext.Provider value={setMeta}><Helmet><title>{meta.title}</title><meta name="description" content={meta.description}/><link rel="canonical" href={url}/><meta property="og:title" content={meta.title}/><meta property="og:description" content={meta.description}/><meta property="og:url" content={url}/><meta name="twitter:title" content={meta.title}/><meta name="twitter:description" content={meta.description}/></Helmet>{children}{!(pathname === "/" || ["/about", "/group", "/group-structure", "/portfolio", "/technology", "/governance", "/impact", "/investors", "/careers", "/shop"].includes(pathname)) && <button type="button" onClick={()=>window.dispatchEvent(new Event("open-cookie-settings"))} className="fixed bottom-3 right-3 z-40 rounded-full border border-border bg-card px-4 py-2 text-xs text-primary shadow-sm">Cookie settings</button>}</MetaContext.Provider></HelmetProvider>;
}
