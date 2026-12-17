const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)]
const links=[
['ORCID','https://orcid.org/0009-0005-4554-7397'],['Google Scholar','https://scholar.google.com/citations?user=hEaEqPQAAAAJ'],['ResearchGate','https://www.researchgate.net/profile/Shivam-Bhardwaj-31'],['GitHub','https://github.com/DrShivamBhardwaj'],['LinkedIn','https://www.linkedin.com/in/shivam-bhardwaj-68873b184/'],['Scopus','https://www.scopus.com/authid/detail.uri?authorId=59680436700'],["Web of Science", "https://www.webofscience.com/wos/author/record/RTO-0013-2026"], ["VIDWAN", "https://vidwan.inflibnet.ac.in/profile/756432"], ["OSF", "https://osf.io/pb65q/"], ["IEEE Collabratec", "https://ieee-collabratec.ieee.org/app/p/ShivamBhardwaj1166956"], ["Academia.edu", "https://independent.academia.edu/ShivamBhardwaj237"], ["Figshare", "https://figshare.com/authors/Shivam_Bhardwaj/26661406"], ["Semantic Scholar \u00b7 author record", "https://www.semanticscholar.org/author/Shivam-Bhardwaj/2358250504"], ["Zenodo \u00b7 ORCID search", "https://zenodo.org/search?q=%220009-0005-4554-7397%22"],['YouTube','https://www.youtube.com/@TechTrends1'],['Instagram','https://www.instagram.com/prayagibhaiya/'],['Facebook','https://www.facebook.com/00shivambhardwaj/'],['UIM · MCA','https://www.united.ac.in/uim/academics.html#dept-mca']]
const external=([name,url])=>'<a href="'+url+'">'+name+' <span aria-hidden="true">↗</span></a>'
$('quick').insertAdjacentHTML('beforeend',links.slice(0,5).map(external).join(''))
const profileDetails = [
 [
  "Research",
  "0009-0005-4554-7397",
  "Research identity and publications"
 ],
 [
  "Research",
  "hEaEqPQAAAAJ",
  "Citations and publication history"
 ],
 [
  "Research",
  "Shivam-Bhardwaj-31",
  "Research updates and collaboration"
 ],
 [
  "Code & data",
  "DrShivamBhardwaj",
  "Source code and simulations"
 ],
 [
  "Community",
  "shivam-bhardwaj-68873b184",
  "Professional updates and invitations"
 ],
 [
  "Research",
  "59680436700",
  "Scopus author record"
 ],
 [
  "Research",
  "RTO-0013-2026",
  "ResearcherID and publication list"
 ],
 [
  "Research",
  "756432",
  "Publications, teaching appointment and degrees"
 ],
 [
  "Code & data",
  "pb65q",
  "ORCID, education and employment"
 ],
 [
  "Community",
  "ShivamBhardwaj1166956",
  "IEEE professional network. Sign-in required."
 ],
 [
  "Research",
  "ShivamBhardwaj237",
  "Academic networking and biography"
 ],
 [
  "Code & data",
  "26661406",
  "Research biography and institutional affiliation"
 ],
 [
  "Research",
  "2358250504",
  "Author record. Check individual papers for namesakes."
 ],
 [
  "Code & data",
  "ORCID search",
  "Find deposits by ORCID. Results may be empty."
 ],
 [
  "Community",
  "@TechTrends1",
  "Lectures and worked examples"
 ],
 [
  "Community",
  "@prayagibhaiya",
  "Instagram profile"
 ],
 [
  "Community",
  "00shivambhardwaj",
  "Facebook profile"
 ],
 [
  "Community",
  "UIM · Prayagraj",
  "Department of Computer Application"
 ]
]
function showProfiles(group){
  const selected=links.flatMap(([name,url],i)=>{
    const [category,id,purpose]=profileDetails[i]
    if(group!=='All' && category!==group)return []
    return ['<a href="'+url+'"><span><strong>'+name.split(' · ')[0]+'</strong><span class="profile-id">'+id+'</span><span class="profile-purpose">'+purpose+'</span></span><span aria-hidden="true">↗</span></a>']
  })
  $('directory').innerHTML=selected.join('')
  $('profile-count').textContent=selected.length+' links'
  all('#profile-filter button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===group))
}
$('profile-filter').onclick=e=>{if(e.target.tagName==='BUTTON')showProfiles(e.target.textContent)}
showProfiles('All')
function theme(on){document.documentElement.classList.toggle('dark',on);$('theme').setAttribute('aria-pressed',on);$('theme').innerHTML=on?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg>'}
try{theme(localStorage.skin==='dark')}catch{}
$('theme').onclick=()=>{theme(!document.documentElement.classList.contains('dark'));try{localStorage.skin=document.documentElement.classList.contains('dark')?'dark':'light'}catch{}}
function menu(on){$('nav').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',on)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function highlight(){let current=all('section').filter(e=>e.getBoundingClientRect().top<170).pop()?.id||'top';if(innerHeight+scrollY>=document.body.scrollHeight-4)current='contact';all('nav a').forEach(e=>e.classList.toggle('active',e.hash==='#'+current))}
addEventListener('scroll',highlight,{passive:true});highlight()
const detail=(t,body,opened=false)=>'<details '+(opened?'open':'')+'><summary>'+t+'</summary>'+body+'</details>'
$('topics').innerHTML=[
['Ambient IoT and backscatter','A sensor can transmit its own signal or send information by reflecting a signal already present. I study how the value of a reading and the energy available influence that choice.'],
['Energy-efficient clustering','A cluster head collects readings from nearby sensors. I study how a discrete version of the whale optimization algorithm can select these heads and distribute the cost of forwarding.'],
['Information freshness and routing','An old reading can still be useful when conditions stay stable. I study how changes in the measured signal can guide the amount of data a node sends and the route it takes.']
].map(([t,b],i)=>detail(t,'<p>'+b+'</p>',!i)).join('')
const nodes=[[50,74],[110,35],[97,157],[165,99],[169,190],[247,60],[266,154],[336,106]], sink=[385,40]
$('head').innerHTML=nodes.map((_,i)=>'<option value="'+i+'">Node '+(i+1)+'</option>').join('')
function network(idx){
 const head=nodes[idx];$('head').value=idx
 const dist=([x,y])=>Math.hypot(head[0]-x,head[1]-y)
 const path=(p,c,d)=>'<path d="M'+head+'L'+p+'" stroke="'+c+'" stroke-width="2" stroke-dasharray="'+d+'"/>'
 $('network').innerHTML=nodes.map(p=>path(p,'var(--orbit)','4 5')).join('')+path(sink,'var(--rust)','0')+'<rect x="376" y="31" width="18" height="18" rx="3" fill="var(--rust)"/><text x="370" y="21">Sink</text>'+nodes.map(([x,y],i)=>'<g data-node="'+i+'" transform="translate('+x+' '+y+')"><circle r="18" fill="transparent"/><circle r="'+(i===idx?13:7)+'" fill="'+(i===idx?'var(--rust)':'var(--green)')+'"/><text text-anchor="middle" y="29">'+(i===idx?'Head ':'')+(i+1)+'</text></g>').join('')
 $('distance').textContent='Total transmission distance · '+(nodes.reduce((a,p)=>a+dist(p),0)+dist(sink)).toFixed(1)+' units'
}
$('head').onchange=e=>network(+e.target.value);$('reset').onclick=()=>network(3)
$('network').onclick=e=>{const g=e.target.closest('g');if(g)network(+g.dataset.node)};network(3)
$('projects').innerHTML=[
['AD-CWOA','Cluster head selection','Explore the code, datasets and simulation outputs for discrete whale optimization in sensor networks.','AD_CWOA_Reproducibility'],
['RE-ETX','Energy-aware routing','Examine how payload size and residual energy enter routing decisions in a wireless sensor network.','Relevance_Aware_RE_ETX_'],
['LA-CPPO','Constrained forwarding','Inspect the simulation code, evaluation outputs and validation records for a learned forwarding policy.','JICCE_LA_CPPO_Reproducibility'],
['ACR-MCR','Dynamic IoT networks','Explore the data repository for dynamic wireless sensor network experiments.','ACR-MCR_Dynamic_IoT_WSN_Data'],
['AHCE-FL','Federated learning','Browse the implementation and project files for the AHCE-FL research project.','AHCE-FL'],
['Transport','Road safety analysis','Explore risk simulations and driving-simulator event analysis with participants separated across data splits.','NextGen-Transportation-Safety']
].map(([c,t,d,r])=>'<article class="project"><small>'+c+'</small><h3>'+t+'</h3><p>'+d+'</p>'+external(['View on GitHub',links[3][1]+'/'+r])+'</article>').join('')
const papers=[
[2026,'Journal','Content-Aware Information Freshness with Energy-Aware Hybrid Active and Backscatter Scheduling for Ambient IoT Sensor Networks','Array','10.1016/j.array.2026.101539'],
[2026,'Journal','Adaptive discrete clustering based whale optimization for energy efficient cluster head selection in internet of things-enabled wireless sensor networks','Discover Electronics','10.1007/s44291-026-00317-5'],
[2026,'Conference','Conscientious Communication: A Predictive Collision-Mitigation Framework for VANETs','IEEE CISCT','10.1109/cisct69589.2026.11726974'],
[2026,'Conference','Advanced Energy-Efficient Clustering Protocols for IoT-based Wireless Sensor Networks: A Review and Future Direction','IEEE ICICAT 2025','10.1109/icicat68430.2025.11414566'],
[2025,'Journal','Recognition and evaluation of cutaneous condition through assorted artificial intelligence reliant algorithms','International Journal of Information Technology','10.1007/s41870-025-02483-3'],
[2025,'Chapter','Clinical Uses of Ingestion Sensors and Smart Pills: A Review of the Literature','ICDLAIR 2024 proceedings','10.2991/978-94-6463-740-3_10'],
[2025,'Chapter','Cyber Security for Smart Factories Using Qualitative and Quantitative Research','Advancing Cybersecurity in Smart Factories Through Autonomous Robotic Defenses','10.4018/979-8-3373-0583-7.ch008'],
[2025,'Chapter','Approaches of Deep Learning for Critical Security Representation in the Society','IGI Global','10.4018/979-8-3373-0563-9.ch029'],
[2024,'Chapter','Approaches of Deep Learning Used in Cyber Security and Cyber-Crime','IGI Global','10.4018/979-8-3693-7883-0.ch006'],
[2024,'Book','Internet of Things','SIPH','','https://www.researchgate.net/publication/419353179_Internet_of_Things'],
[2023,'Conference','Performance Evaluation and Analysis of Round Robin Load Balancing in SDN','Intelligent Systems and Smart Infrastructure','','https://www.researchgate.net/profile/Shivam-Bhardwaj-31/research'],
[2022,'Journal','Enhancement of Layered Security in IoT for Cloud Infrastructure','International Journal of Science and Research','','https://www.linkedin.com/in/shivam-bhardwaj-68873b184/details/publications/']
]
const types=['All','Journal','Conference','Chapter','Book']
let kind='All',expanded=false
$('types').innerHTML=types.map(t=>'<button>'+t+'</button>').join('')
function render(){
 const term=$('find').value.trim().toLowerCase()
 const items=papers.filter(p=>(kind==='All'||kind===p[1])&&term.split(/\s+/).every(w=>p.join(' ').toLowerCase().includes(w)))
 all('#types button').forEach(e=>e.setAttribute('aria-pressed',e.textContent===kind))
 const visible=expanded?items:items.slice(0,4)
 $('count').textContent=items.length?'Showing '+visible.length+' of '+items.length+' works':'No match. Try another keyword or select All.'
 $('papers').innerHTML=visible.map(p=>{let [y,k,t,v,d,url]=p;return '<article class="paper"><small>'+y+'</small><div><h3>'+t+'</h3><p>'+v+' · '+k+'</p></div><div class="tools">'+external([d?'DOI':'Record',d?'https://doi.org/'+d:url])+'<button data-paper="'+papers.indexOf(p)+'">Reference</button></div></article>'}).join('')
 $('expand').hidden=items.length<=4;$('expand').textContent=expanded?'Show fewer ↑':'Show all '+items.length+' works ↓'
}
$('types').onclick=e=>{if(e.target.tagName==='BUTTON'){kind=e.target.textContent;expanded=false;render()}}
$('find').oninput=()=>{expanded=true;render()};$('expand').onclick=()=>{expanded=!expanded;render();if(!expanded)$('publications').scrollIntoView()};render()
$('papers').onclick=e=>{let i=e.target.dataset.paper;if(i===undefined)return;let [y,k,t,v,d,u]=papers[i];$('reference').textContent=t+'. '+v+' ('+y+'). '+(d?'https://doi.org/'+d:u);$('copy').textContent='Copy reference';$('cite').showModal()}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('reference').innerText);$('copy').textContent='Copied'}catch{getSelection().selectAllChildren($('reference'));$('copy').textContent='Selected · copy manually'}}
const lessons=[
['Decision trees','2FZeioUutPU','A split groups observations by a feature. The Gini impurity of a node is one minus the sum of the squared class proportions. A useful split lowers the weighted impurity.','A node contains four positive and four negative cases, so its impurity is 0.5. A split creates two equal groups with class counts (3, 1) and (1, 3). Both have impurity 0.375. The reduction is 0.125.','What if both child nodes are pure?','The weighted impurity falls to zero. The reduction is 0.5.'],
['SVM kernels','mhq4vUk9nWc','A kernel gives a similarity score between two observations. The radial basis function uses exp(−γ‖x − z‖²). A larger γ makes similarity drop more quickly with distance.','Take x = 1, z = 3 and γ = 0.5. The squared distance is 4, so the score is exp(−2), about 0.135.','What is the score for two identical vectors?','Their distance is zero, so exp(0) = 1.'],
['Bayesian learning','GU-Ym9pE-J8','Bayes’ rule updates a prior probability using evidence. For an event A and observation B, P(A | B) = P(B | A)P(A) / P(B).','Of 100 readings, 20 are unusual. A detector flags 15 unusual and 5 ordinary readings. Given a flag, the probability of an unusual reading is 15 / 20 = 0.75.','What happens if 15 ordinary readings are flagged instead of 5?','The denominator rises to 30. The probability falls to 15 / 30 = 0.5.'],
['Linear and logistic regression','QWkMmt0hpCA','Linear regression predicts a numerical outcome. Binary logistic regression maps a linear score z to a probability using 1 / (1 + exp(−z)).','For z = 0, the predicted probability is 0.5. At z = 2 it rises to about 0.881.','Does a score of 2 pass a probability threshold of 0.9?','No. The predicted probability is about 0.881, below the threshold.'],
['Backpropagation','AJkuRWCmOOc','Backpropagation applies the chain rule to compute gradients. An optimizer uses those gradients to change the parameters.','Let the prediction be wx and loss be (wx − y)² / 2. For w = 1, x = 2 and y = 3, the gradient (wx − y)x is −2. A gradient descent step of size 0.1 changes w to 1.2.','What is the new prediction?','The new prediction is 1.2 × 2 = 2.4. The loss falls from 0.5 to 0.18.']
]
$('lessonlist').innerHTML=lessons.map(([t],i)=>'<button><small>0'+(i+1)+'</small>'+t+'</button>').join('')
function lesson(i){const [t,id,b,ex,q,ans]=lessons[i];all('#lessonlist button').forEach((e,j)=>e.setAttribute('aria-pressed',i===j));$('notes').innerHTML='<small>Lecture 0'+(i+1)+'</small><h3>'+t+'</h3><p>'+b+'</p><div class="example">'+ex+'</div>'+detail(q,'<p>'+ans+'</p>')+external(['Watch the lecture','https://www.youtube.com/watch?v='+id])}
all('#lessonlist button').forEach((e,i)=>e.onclick=()=>lesson(i));lesson(0)
const record=[
['Books and intellectual property',[
'Book · Internet of Things, SIPH (2024).',
'Published patent application 202211068162 · AI-based spam classification and email spoofing prevention in hybrid cloud environments.',
'Published patent application 202241063449 · IoT wrist device for sharing health measurements between patients and doctors.',
'Registered design 430649-001 · IoT breath analyser, 16 September 2024.',
'Registered design 383378-001 · AI-based network intrusion detection device, 8 April 2023.',
'Design application 495116-001 · AI-based location identification ring, filed 18 March 2026.',
'Copyright registration L-158430/2024 · AI in Special Education: Enhancing Learning for Students with Disabilities.']],
['Awards and certifications',[
'Training of Trainers (ToT) certification · Institute of Secretariat Training and Management (ISTM), Government of India, and CBSE Training Unit, 16–17 November 2024.',
'NPTEL · SPOC Certificate of Appreciation, January–April 2026. I represented United Institute of Management at IIT Kanpur to receive its Active Local Chapter Award.',
'Google · Certified Educator Level 1 and Gemini Certified Educator.',
'NPTEL · Introduction to Internet of Things (2023), Introduction to Industry 4.0 and Industrial Internet of Things (2023), Computer Networks and Internet Protocol (2024), Big Data (2024).',
'NIELIT · O Level (2020), Course on Computer Concepts (2018) and an advanced course on Ethereum and blockchain applications (2025).']],
['CBSE teacher training',[
'As a Resource Person for the CBSE Centre of Excellence, Prayagraj, I delivered 13 programmes over 16 training days between May 2024 and December 2026.',
'I taught seven one-day programmes on using AI in classrooms and three two-day Python courses for senior secondary computer science teachers. I also led one-day sessions on basic Python, cyber safety and stress management.',
'<a href="Shivam_Bhardwaj_CV.pdf#page=4">View training dates in my CV (PDF)</a>']],
['Workshops and invited lectures',[
'Workshop facilitator · Digital Education, Police Modern School, Prayagraj.',
'Guest lecture · Big Data at a Glance, Computer Society of India, Allahabad chapter.',
'Faculty development participant · Applied AI: Practical Implementations, Microsoft India and SAP India with AICTE and Edunet Foundation, 3–7 February 2025.',
'Faculty development participant · Enhancing Network Performance with AI and Machine Learning, IILM University, Gurugram, 6–11 January 2025.']],
['Academic service',[
'Session chair · International Conference on IoT, Communication and Automation Technology (ICICAT), Gorakhpur, 23–24 November 2024.',
'Reviewer · International Conference on Innovative Sustainable Computational Technologies (CISCT), Dehradun, 27–28 December 2024.']]
]
$('record').innerHTML=record.map(([h,items])=>detail(h,items.map(x=>'<p>'+x+'</p>').join(''))).join('')
