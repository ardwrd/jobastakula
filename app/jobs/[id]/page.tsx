import {jobs} from '../../../lib/data';import {JobDetail} from '../../../components/public';import {notFound} from 'next/navigation';
export function generateStaticParams(){return jobs.map(j=>({id:j.id}))}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const j=jobs.find(x=>x.id===id);if(!j)notFound();return <JobDetail job={j}/>}