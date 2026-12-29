import EnquiryInbox from '@/components/EnquiryInbox';
import { useEffect } from 'react';
import { usePageMeta } from '@/components/subsite/shared';
export default function OwnerAccess(){
 usePageMeta('Owner access: Technophiles','Private owner access.');
 useEffect(()=>{const tag=document.createElement('meta');tag.name='robots';tag.content='noindex, nofollow';document.head.appendChild(tag);return()=>tag.remove();},[]);
 return <main className="min-h-screen bg-background text-foreground"><EnquiryInbox/></main>;
}
