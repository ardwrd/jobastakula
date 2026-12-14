import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {Homepage} from '../components/public';
export default function Page(){
  const heroSrc='data:image/png;base64,'+readFileSync(join(process.cwd(),'public','hero.png')).toString('base64');
  return <Homepage heroSrc={heroSrc}/>;
}
