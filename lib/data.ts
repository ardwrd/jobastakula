export type Company={id:string;name:string;city:string;region:string;industry:string;tag:string;size:string;description:string};
export const companies:Company[]=[
{id:'nusa-digital',name:'Nusa Digital',city:'Semarang',region:'Central Java',industry:'Technology',tag:'Technology',size:'51–200 employees',description:'Digital products and technology solutions for local businesses.'},
{id:'teras-retail',name:'Teras Retail',city:'Kudus',region:'Central Java',industry:'Retail',tag:'Retail',size:'201–500 employees',description:'Modern retail and customer experiences for Indonesian communities.'},
{id:'karya-tekstil',name:'Karya Tekstil',city:'Jepara',region:'Central Java',industry:'Manufacturing',tag:'Manufacturing',size:'500+ employees',description:'Textile production with a focus on quality and craftsmanship.'},
{id:'aruna-hotel',name:'Aruna Hotel',city:'Solo',region:'Central Java',industry:'Hospitality',tag:'Hospitality',size:'51–200 employees',description:'Warm hospitality and memorable stays for every guest.'},
{id:'loka-creative',name:'Loka Creative',city:'Yogyakarta',region:'Yogyakarta',industry:'Creative & Design',tag:'Creative Agency',size:'1–50 employees',description:'A creative team building meaningful digital experiences.'},
{id:'rupa-studio',name:'Rupa Studio',city:'Bandung',region:'West Java',industry:'Creative & Design',tag:'Design',size:'1–50 employees',description:'Branding, visual design and creative solutions for growing businesses.'},
{id:'saka-logistik',name:'Saka Logistik',city:'Surabaya',region:'East Java',industry:'Logistics',tag:'Logistics',size:'201–500 employees',description:'Reliable distribution and logistics services across Java.'},
{id:'aksa-data',name:'Aksa Data',city:'Jakarta',region:'Jakarta',industry:'Technology',tag:'Technology',size:'51–200 employees',description:'Data-driven solutions for modern Indonesian enterprises.'}
];
export type Job={id:string;title:string;companyId:string;category:string;type:string;min:number;max:number;level:string;age:number;description:string;tags:string[]};
const raw:[string,string,string,string,number,number,string,string?][]=[
['UI/UX Designer','loka-creative','Design','Full-Time',5,8,'Mid level','Design intuitive interfaces for digital products.'],
['Graphic Designer','rupa-studio','Design','Full-Time',5,7,'Entry level','Create visual assets for brands and digital media.'],
['Digital Marketing','nusa-digital','Marketing','Full-Time',4,7,'Entry level','Manage digital campaigns and grow local audiences.'],
['IT Support','loka-creative','Technology','Full-Time',4,6,'Entry level'],
['HR Supervisor','karya-tekstil','Human Resource','Full-Time',6,9,'Senior level','Support recruitment and employee development.'],
['Sales Executive','teras-retail','Sales','Full-Time',3,5,'Mid level','Develop new accounts and support retail sales.'],
['Front Office Staff','aruna-hotel','Hospitality','Full-Time',3,4,'Entry level','Welcome guests and support daily hotel operations.'],
['Marketing Officer','saka-logistik','Marketing','Full-Time',4,7,'Mid level','Plan marketing activities and build partnerships.'],
['Data Analyst','aksa-data','Technology','Full-Time',6,9,'Mid level','Turn operational data into actionable business insights.'],
['Social Media Assistant','nusa-digital','Marketing','Internship',2,3,'Entry level'],
['Warehouse Staff','saka-logistik','Logistics','Contract',3,5,'Entry level'],
['HR Officer','karya-tekstil','Human Resource','Full-Time',4,6,'Entry level'],
['Sales Administrator','teras-retail','Sales','Full-Time',3,5,'Entry level'],
['Finance Staff','aksa-data','Finance','Full-Time',5,7,'Mid level'],
['Content Creator','loka-creative','Marketing','Full-Time',3,5,'Entry level'],
['Software Engineer','nusa-digital','Technology','Full-Time',7,12,'Senior level'],
['Product Designer','rupa-studio','Design','Part-Time',4,6,'Mid level'],
['Quality Control','karya-tekstil','Engineering','Contract',4,6,'Mid level'],
['Housekeeping Staff','aruna-hotel','Hospitality','Full-Time',3,4,'Entry level'],
['Data Engineer','aksa-data','Technology','Full-Time',8,12,'Senior level'],
['Account Executive','nusa-digital','Business','Full-Time',5,8,'Mid level'],
['Customer Service','teras-retail','Business','Part-Time',3,5,'Entry level'],
['Production Supervisor','karya-tekstil','Engineering','Full-Time',6,9,'Senior level'],
['Hotel Sales Manager','aruna-hotel','Sales','Full-Time',7,10,'Manager'],
['Operations Coordinator','saka-logistik','Business','Full-Time',5,7,'Mid level'],
['Business Analyst','aksa-data','Business','Full-Time',6,9,'Mid level'],
['Web Developer','nusa-digital','Technology','Contract',6,9,'Mid level']
];
export const jobs:Job[]=raw.map(([title,companyId,category,type,min,max,level,description],i)=>({id:title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),title,companyId,category,type,min,max,level,age:i,description:description||'Join our team and contribute to meaningful work across Indonesia.',tags:[category]}));
export const companyOf=(id:string)=>companies.find(c=>c.id===id)!;
export const salary=(j:Job)=>'Rp '+j.min+'–'+j.max+' million / month';
export const initials=(name:string)=>name.split(' ').map(x=>x[0]).slice(0,2).join('');
export const categories=['Design','Sales','Marketing','Finance','Technology','Engineering','Business','Human Resource'];
export type Application={id:string;jobId:string;candidateId:string;status:'Submitted'|'Reviewing'|'Interview'|'Offer'|'Hired'|'Rejected';createdAt:string;interview?:{date:string;time:string;format:string;interviewer:string;meetingUrl?:string};offer?:{salary:string;startDate:string;decision?:'accepted'|'declined'}};
export type DemoState={saved:string[];applications:Application[]};
export const initialState:DemoState={saved:['data-analyst','sales-executive','marketing-officer','front-office-staff'],applications:[
{id:'seed-1',jobId:'ui-ux-designer',candidateId:'demo-candidate',status:'Reviewing',createdAt:'2026-12-14T08:00:00+07:00'},
{id:'seed-2',jobId:'graphic-designer',candidateId:'demo-candidate',status:'Interview',createdAt:'2026-12-12T08:00:00+07:00',interview:{date:'2026-12-16',time:'10:00 – 10:45 WIB',format:'Online · Google Meet',interviewer:'Recruitment team'}},
{id:'seed-3',jobId:'digital-marketing',candidateId:'demo-candidate',status:'Submitted',createdAt:'2026-12-10T08:00:00+07:00'},
{id:'seed-4',jobId:'it-support',candidateId:'demo-candidate',status:'Reviewing',createdAt:'2026-12-08T08:00:00+07:00'},
{id:'seed-5',jobId:'hr-supervisor',candidateId:'demo-candidate',status:'Reviewing',createdAt:'2026-12-06T08:00:00+07:00'},
{id:'seed-6',jobId:'content-creator',candidateId:'demo-candidate',status:'Rejected',createdAt:'2026-12-03T08:00:00+07:00'}
]};
