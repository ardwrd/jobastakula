import type {Metadata} from 'next';
import '@fontsource-variable/plus-jakarta-sans';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './globals.css';
import {Shell} from '../components/public';
export const metadata:Metadata={title:'Job Portal — Find your dream job',description:'Discover career opportunities across Java, Indonesia.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}