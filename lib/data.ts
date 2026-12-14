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
export type Job={id:string;title:string;location?:string;companyId:string;category:string;type:string;min:number;max:number;level:string;age:number;description:string;tags:string[]};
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
export type Application={id:string;jobId:string;candidateId:string;status:'Submitted'|'Reviewing'|'Shortlisted'|'Interview'|'Offer'|'Hired'|'Rejected';createdAt:string;candidateName?:string;candidateTitle?:string;notes?:{text:string;createdAt:string}[];history?:{status:Application['status'];at:string}[];interview?:{date:string;time:string;format:string;interviewer:string;meetingUrl?:string;completed?:boolean};offer?:{salary:string;startDate:string;decision?:'accepted'|'declined'}};
export type ListingStatus='Published'|'Draft'|'Closed'|'Pending'|'Rejected';
export type VerificationStatus='Pending'|'Verified'|'Rejected';
export type Listing={job:Job;status:ListingStatus;posted:string;deadline:string;arrangement:string;openings:number;reviewNote?:string};
export type DemoState={saved:string[];applications:Application[];listings?:Listing[];atsSeeded?:boolean;moderationSeeded?:boolean;verification?:Record<string,VerificationStatus>};
export const initialState:DemoState={saved:['data-analyst','sales-executive','marketing-officer','front-office-staff'],applications:[
{id:'seed-1',jobId:'ui-ux-designer',candidateId:'demo-candidate',status:'Reviewing',createdAt:'2026-12-14T08:00:00+07:00'},
{id:'seed-2',jobId:'graphic-designer',candidateId:'demo-candidate',status:'Interview',createdAt:'2026-12-12T08:00:00+07:00',interview:{date:'2026-12-16',time:'10:00 – 10:45 WIB',format:'Online · Google Meet',interviewer:'Recruitment team'}},
{id:'seed-3',jobId:'digital-marketing',candidateId:'demo-candidate',status:'Submitted',createdAt:'2026-12-10T08:00:00+07:00'},
{id:'seed-4',jobId:'it-support',candidateId:'demo-candidate',status:'Reviewing',createdAt:'2026-12-08T08:00:00+07:00'},
{id:'seed-5',jobId:'hr-supervisor',candidateId:'demo-candidate',status:'Reviewing',createdAt:'2026-12-06T08:00:00+07:00'},
{id:'seed-6',jobId:'content-creator',candidateId:'demo-candidate',status:'Rejected',createdAt:'2026-12-03T08:00:00+07:00'}
]};

export const seedListings:Listing[]=[
...['ui-ux-designer','it-support','content-creator'].map((id,i)=>({job:jobs.find(j=>j.id===id)!,status:'Published' as const,posted:'2026-12-'+[12,10,8][i],deadline:'2026-12-31',arrangement:'Hybrid',openings:1})),
{job:{id:'demo-social-media-specialist',title:'Social Media Specialist',companyId:'loka-creative',category:'Marketing',type:'Full-Time',min:4,max:6,level:'Entry level',age:0,description:'Plan and create content for social channels.',tags:['Social Media']},status:'Draft',posted:'',deadline:'2026-12-31',arrangement:'Hybrid',openings:1},
{job:{id:'demo-account-executive',title:'Account Executive',companyId:'loka-creative',category:'Sales',type:'Full-Time',min:5,max:8,level:'Mid level',age:24,description:'Manage relationships with local clients.',tags:['Sales']},status:'Closed',posted:'2026-11-20',deadline:'2026-12-10',arrangement:'On-site',openings:1}];
const uiNames:[string,string,Application['status']][]=[['Fajar Pratama','Product Designer','Submitted'],['Siti Aulia','UI Designer','Submitted'],['Dewi Maharani','Visual Designer','Submitted'],['Bagas Saputra','UX Designer','Submitted'],['Dimas Nugraha','UX Designer','Reviewing'],['Rani Wulandari','UI Designer','Reviewing'],['Aditya Putra','Product Designer','Reviewing'],['Intan Sari','UI Designer','Reviewing'],['Salsa Amelia','Product Designer','Shortlisted'],['Bima Santoso','UX Designer','Shortlisted'],['Farhan Akbar','UI Designer','Offer']];
const itNames:[string,string,Application['status']][]=[['Rizky Pratama','IT Support','Interview'],['Arif Hidayat','IT Technician','Submitted'],['Maya Sari','IT Support','Submitted'],['Yoga Saputra','IT Support','Submitted'],['Nina Lestari','Technical Support','Reviewing'],['Budi Santoso','IT Support','Shortlisted']];
const contentNames:[string,string,Application['status']][]=[['Nabila Rahma','Content Creator','Interview'],['Rizka Amelia','Social Media','Reviewing'],['Adit Wibowo','Content Writer','Submitted'],['Sinta Dewi','Content Creator','Submitted'],['Reno Putra','Content Creator','Submitted']];
export const atsSeeds:Application[]=[...uiNames.map(x=>({j:'ui-ux-designer',x})),...itNames.map(x=>({j:'it-support',x})),...contentNames.map(x=>({j:'content-creator',x}))].map(({j,x:[name,title,status]},i)=>({id:'ats-seed-'+i,jobId:j,candidateId:'ats-person-'+i,candidateName:name,candidateTitle:title,status,createdAt:'2026-12-'+(i%3===0?'14':i%3===1?'13':'12')+'T08:00:00+07:00',...(status==='Interview'?{interview:{date:j==='it-support'?'2026-12-15':'2026-12-17',time:j==='it-support'?'10:00 WIB':'13:30 WIB',format:'Online',interviewer:'Loka Creative recruitment team'}}:{}),...(status==='Offer'?{offer:{salary:'Rp 7,000,000 / month',startDate:'2027-01-04'}}:{})}));
export function listingsOf(s:DemoState){return s.listings??seedListings}
export function allJobs(s:DemoState){const listings=listingsOf(s);return [...jobs.filter(j=>!listings.some(l=>l.job.id===j.id)),...listings.map(l=>l.job)]}
export function publicJobs(s:DemoState){const listings=listingsOf(s);return allJobs(s).filter(j=>verificationOf(s,j.companyId)!=='Rejected'&&!listings.some(l=>l.job.id===j.id&&l.status!=='Published'))}
export function jobHref(j:Job|string){const id=typeof j==='string'?j:j.id;return jobs.some(x=>x.id===id)?'/jobs/'+id:'/jobs/listing/?id='+encodeURIComponent(id)}

export const pendingListings:Listing[]=[
['moderation-junior-designer','Junior UI/UX Designer','loka-creative','Design',5,7,'Design user interfaces and collaborate with the creative team.'],
['moderation-retail-supervisor','Retail Supervisor','teras-retail','Sales',4,6,'Coordinate store operations and support the retail team.'],
['moderation-frontend-developer','Frontend Developer','nusa-digital','Technology',6,9,'Build accessible and responsive web applications.']
].map(([id,title,companyId,category,min,max,description])=>({job:{id:String(id),title:String(title),companyId:String(companyId),category:String(category),type:'Full-Time',min:Number(min),max:Number(max),level:'Entry level',age:0,description:String(description),tags:[String(category)]},status:'Pending',posted:'',deadline:'2026-12-31',arrangement:'Hybrid',openings:1}));
export function verificationOf(s:DemoState,id:string):VerificationStatus{return s.verification?.[id]??(['saka-logistik','karya-tekstil'].includes(id)?'Pending':'Verified')}
export function moderationCounts(s:DemoState){return {companies:companies.filter(c=>verificationOf(s,c.id)==='Pending').length,verified:companies.filter(c=>verificationOf(s,c.id)==='Verified').length,jobs:listingsOf(s).filter(l=>l.status==='Pending').length}}
