"use client";
import { useState } from "react";

const C = {
  blue:"#1a56db",blueDark:"#1341a8",blueLight:"#e8f0fe",blueMid:"#3b82f6",
  white:"#ffffff",bg:"#f5f7fa",border:"#e2e8f0",borderBlue:"#bfdbfe",
  text:"#0f172a",textMid:"#475569",textLight:"#94a3b8",
  green:"#16a34a",greenBg:"#f0fdf4",greenBorder:"#bbf7d0",
  red:"#dc2626",redBg:"#fef2f2",orange:"#ea580c",orangeBg:"#fff7ed",
  shadow:"0 1px 4px rgba(0,0,0,0.07),0 4px 16px rgba(0,0,0,0.05)",
  shadowBlue:"0 4px 20px rgba(26,86,219,0.12)",
};

const SCHOLARSHIPS=[
  {id:1,title:"Chevening Scholarship 2025/2026",provider:"UK Government",amount:"Full Funding",deadline:"2025-11-05",level:"Masters",field:"All Fields",country:"United Kingdom",eligibility:"Nigerian citizens with leadership potential and 2+ years work experience",link:"https://chevening.org",flag:"🇬🇧"},
  {id:2,title:"Commonwealth Scholarship 2025",provider:"Commonwealth Scholarship Commission",amount:"Full Funding",deadline:"2025-12-15",level:"PhD",field:"All Fields",country:"United Kingdom",eligibility:"Citizens of Commonwealth countries including Nigeria",link:"https://cscuk.fcdo.gov.uk",flag:"🌍"},
  {id:3,title:"DAAD Scholarship for Africans",provider:"DAAD Germany",amount:"€934/month + Tuition",deadline:"2025-10-31",level:"Masters",field:"STEM and Development",country:"Germany",eligibility:"African graduates with excellent academic record",link:"https://daad.de",flag:"🇩🇪"},
  {id:4,title:"MasterCard Foundation Scholars",provider:"MasterCard Foundation",amount:"Full Funding",deadline:"2025-09-30",level:"Undergraduate",field:"All Fields",country:"Various",eligibility:"Economically disadvantaged African students with leadership skills",link:"https://mastercardfdn.org",flag:"🌍"},
  {id:5,title:"Rhodes Scholarship",provider:"Rhodes Trust",amount:"Full Funding",deadline:"2025-08-01",level:"Masters/PhD",field:"All Fields",country:"United Kingdom",eligibility:"Outstanding scholars with leadership and service commitment",link:"https://rhodeshouse.ox.ac.uk",flag:"🇬🇧"},
  {id:6,title:"Fulbright Foreign Student Program",provider:"U.S. Department of State",amount:"Full Funding",deadline:"2025-10-15",level:"Masters/PhD",field:"All Fields",country:"United States",eligibility:"Nigerian graduates with strong academic and leadership record",link:"https://fulbrightonline.org",flag:"🇺🇸"},
  {id:7,title:"Swedish Institute Scholarship",provider:"Swedish Institute",amount:"Full Funding",deadline:"2026-02-10",level:"Masters",field:"All Fields",country:"Sweden",eligibility:"Citizens of select countries including Nigeria",link:"https://si.se",flag:"🇸🇪"},
  {id:8,title:"African Development Bank Grant",provider:"AfDB",amount:"Up to $10,000",deadline:"2025-07-20",level:"PhD",field:"Economics, Agriculture, Engineering",country:"Africa",eligibility:"African PhD students in development-related fields",link:"https://afdb.org",flag:"🌍"},
];

const IELTS_TIPS=[
  {skill:"Listening",icon:"🎧",target:"7.5+",color:C.blue,tip:"Listen to BBC World Service daily. Practice with past IELTS papers. Focus on British, Australian, and American accents. Take notes while listening — never just passively hear."},
  {skill:"Reading",icon:"📖",target:"7.0+",color:C.blueMid,tip:"Skim headings first then scan for keywords. Master True/False/Not Given — most Nigerians lose marks here. Time yourself at exactly 20 minutes per passage."},
  {skill:"Writing",icon:"✍️",target:"6.5+",color:C.green,tip:"Task 2 is worth double marks. Every essay needs: introduction, 2 body paragraphs with examples, conclusion. Use linking words. Never use slang or informal language."},
  {skill:"Speaking",icon:"🎤",target:"7.0+",color:C.orange,tip:"Think in English — do not translate. Expand every answer with reasons and examples. Record yourself weekly and listen back. Practice with a timer every day."},
];

const VISA_GUIDES=[
  {country:"United Kingdom",visa:"Student Visa (Tier 4)",fee:"~£490",processing:"3 weeks",flag:"🇬🇧",
   requirements:["CAS letter from your university","Financial proof (£1,334/month for London)","IELTS 5.5+ usually required","Valid international passport","TB test for Nigerian applicants"],
   rejections:["Insufficient funds in account","Weak ties to Nigeria","Incomplete documents","Poor interview answers"],
   tips:["Apply at least 10 weeks before course start","Book biometrics early — slots fill fast","Get documents notarized","Write a strong statement of purpose"]},
  {country:"United States",visa:"F-1 Student Visa",fee:"$160 + SEVIS $350",processing:"2–8 weeks",flag:"🇺🇸",
   requirements:["I-20 letter from your school","Proof of financial support","Evidence of ties to Nigeria","English proficiency scores","Completed DS-160 form"],
   rejections:["Cannot prove intent to return","Insufficient financial proof","Vague study purpose","Previous visa violations"],
   tips:["Practice interview answers confidently","Show strong Nigeria ties","Organize documents neatly","Dress professionally for interview"]},
  {country:"Canada",visa:"Study Permit",fee:"CAD $150",processing:"4–12 weeks",flag:"🇨🇦",
   requirements:["Acceptance letter from DLI school","Proof of funds (CAD $10,000/yr)","Statement of Purpose","Biometrics enrollment","Medical exam may be required"],
   rejections:["Weak study plan","Insufficient funds","Previous refusals","Unclear home ties"],
   tips:["Apply online — faster than paper","Submit biometrics immediately","Be detailed in your study plan","Show 6 months bank statement history"]},
  {country:"Germany",visa:"National Visa (Type D)",fee:"€75",processing:"4–6 weeks",flag:"🇩🇪",
   requirements:["University admission letter","Blocked account with €11,208","Valid health insurance","Language proof (German or English)","Certified translated transcripts"],
   rejections:["Blocked account not fully funded","Missing health insurance","Wrong visa category","Documents not translated"],
   tips:["Open blocked account with Deutsche Bank or Fintiba early","All documents must be certified translated","Book embassy appointment months ahead","Learning basic German impresses the officer"]},
];

const COURSES=[
  {title:"Python for Everybody",platform:"Coursera",provider:"University of Michigan",type:"Free Audit",duration:"8 months",level:"Beginner",field:"Technology",rating:"4.8",badge:"Most Popular"},
  {title:"Financial Markets",platform:"Coursera",provider:"Yale University",type:"Free Audit",duration:"7 weeks",level:"Beginner",field:"Finance",rating:"4.8",badge:"Yale"},
  {title:"Machine Learning Specialization",platform:"Coursera",provider:"Stanford University",type:"Free Audit",duration:"3 months",level:"Intermediate",field:"Technology",rating:"4.9",badge:"AI & ML"},
  {title:"The Science of Well-Being",platform:"Coursera",provider:"Yale University",type:"100% Free",duration:"10 weeks",level:"Beginner",field:"Psychology",rating:"4.9",badge:"Completely Free"},
  {title:"Google Data Analytics",platform:"Coursera",provider:"Google",type:"Certificate",duration:"6 months",level:"Beginner",field:"Data",rating:"4.8",badge:"Google Cert"},
  {title:"Academic English Writing",platform:"Coursera",provider:"UC Irvine",type:"Free Audit",duration:"5 months",level:"Beginner",field:"Writing",rating:"4.7",badge:"Essential"},
  {title:"Entrepreneurship & Innovation",platform:"Coursera",provider:"University of Maryland",type:"Free Audit",duration:"4 months",level:"Intermediate",field:"Business",rating:"4.6",badge:"Business"},
  {title:"Introduction to Philosophy",platform:"edX",provider:"University of Edinburgh",type:"Free Audit",duration:"6 weeks",level:"Beginner",field:"Humanities",rating:"4.6",badge:"edX"},
];

const FINANCE_TIPS=[
  {title:"Open a Domiciliary Account",icon:"🏦",cat:"Banking",desc:"Before you travel, open a dom account at GTBank, Zenith, or First Bank. This lets you receive foreign currency and make international transfers without hassle."},
  {title:"Use Wise for Transfers",icon:"💸",cat:"Transfer",desc:"Wise gives near-interbank exchange rates with very low fees. Much cheaper than Western Union or bank SWIFT when sending money home to Nigeria."},
  {title:"Get an ISIC Student Card",icon:"🎓",cat:"Savings",desc:"The International Student Identity Card unlocks thousands of discounts worldwide on transport, software, food, and museums. Get it before you travel."},
  {title:"Use the 50/30/20 Rule",icon:"📊",cat:"Budgeting",desc:"50% needs (rent, food, transport), 30% wants (fun, shopping), 20% savings. Follow this strictly in your first year abroad — it protects you from running out of money."},
  {title:"Build a 3-Month Emergency Fund",icon:"🐷",cat:"Savings",desc:"Before travelling, save 3 months of expenses in Piggyvest or Cowrywise and lock it. This protects you if your stipend is delayed or an emergency arises."},
  {title:"Track Every Expense",icon:"📱",cat:"Budgeting",desc:"Use Spendee or Google Sheets to log every spend. Many Nigerian students abroad overspend in the first 3 months. Seeing your outflow gives you control."},
];

function Badge({children,color=C.blue,bg=C.blueLight}){
  return <span style={{background:bg,color,borderRadius:5,padding:"3px 10px",fontSize:"0.7rem",fontWeight:700,whiteSpace:"nowrap"}}>{children}</span>;
}

function Card({children,style={}}){
  const [hov,setHov]=useState(false);
  return(
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:C.white,border:`1px solid ${hov?C.borderBlue:C.border}`,borderRadius:14,padding:20,
        boxShadow:hov?C.shadowBlue:C.shadow,transition:"all 0.2s",...style}}>
      {children}
    </div>
  );
}

function SectionTitle({icon,title,subtitle}){
  return(
    <div style={{marginBottom:24}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
        <div style={{width:36,height:36,background:C.blueLight,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem"}}>{icon}</div>
        <h2 style={{margin:0,fontSize:"clamp(1.2rem,3vw,1.6rem)",fontWeight:800,color:C.text}}>{title}</h2>
      </div>
      {subtitle&&<p style={{margin:"0 0 0 46px",color:C.textMid,fontSize:"0.85rem"}}>{subtitle}</p>}
    </div>
  );
}

function FilterBtn({label,active,onClick}){
  return(
    <button onClick={onClick} style={{background:active?C.blue:C.white,color:active?C.white:C.textMid,
      border:`1.5px solid ${active?C.blue:C.border}`,borderRadius:8,padding:"8px 16px",
      fontSize:"0.8rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",
      transition:"all 0.18s",whiteSpace:"nowrap"}}>
      {label}
    </button>
  );
}

function AdSlot(){
  return(
    <div style={{margin:"24px 0",background:C.bg,border:`1px dashed ${C.border}`,borderRadius:10,
      padding:20,textAlign:"center",color:C.textLight,fontSize:"0.75rem"}}>
      📢 Advertisement — Google AdSense displays here after approval
    </div>
  );
}

function AIAdvisor({section}){
  const [q,setQ]=useState("");
  const [loading,setLoading]=useState(false);
  const [res,setRes]=useState("");
  const SYSTEMS={
    scholarships:"You are ScholarPath AI, a warm scholarship advisor for Nigerian and African students. Give personalized, specific, actionable advice. Suggest 3-4 real scholarship types that match their profile. Be encouraging.",
    ielts:"You are an IELTS and TOEFL expert for Nigerian students. Give specific practical study strategies. Be encouraging and realistic about timelines and scores.",
    visa:"You are a student visa advisor for Nigerians. Give clear guidance for their destination. Always remind them to verify with the official embassy website.",
    courses:"You are an online learning advisor for African students. Recommend specific free courses based on their goals. Focus on career and scholarship application outcomes.",
    finance:"You are a personal finance advisor for Nigerian students abroad. Give practical, Nigeria-specific money management advice. Be direct and specific.",
  };
  const ask=async()=>{
    if(!q.trim()||loading)return;
    setLoading(true);setRes("");
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,
          system:SYSTEMS[section]||SYSTEMS.scholarships,
          messages:[{role:"user",content:q}]}),
      });
      const data=await r.json();
      setRes(data.content?.map(b=>b.text||"").join("")||"No response received.");
    }catch{setRes("AI advisor is temporarily unavailable. Please try again shortly.");}
    setLoading(false);
  };
  return(
    <div style={{background:C.blueLight,border:`1.5px solid ${C.borderBlue}`,borderRadius:14,padding:20,marginBottom:24}}>
      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12}}>
        <span style={{fontSize:"1.2rem"}}>🤖</span>
        <div>
          <div style={{fontWeight:800,color:C.blue,fontSize:"0.85rem"}}>AI Advisor</div>
          <div style={{fontSize:"0.72rem",color:C.textMid}}>Describe your situation and get personalized guidance</div>
        </div>
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <textarea value={q} onChange={e=>setQ(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&e.ctrlKey&&ask()}
          placeholder="e.g. I am a Nigerian with BSc Chemistry, 4.2 GPA, looking for Masters funding in Europe..."
          style={{flex:"1 1 220px",minWidth:0,background:C.white,border:`1.5px solid ${C.borderBlue}`,
            borderRadius:10,padding:"10px 14px",color:C.text,fontSize:"0.83rem",
            resize:"none",height:68,fontFamily:"inherit",outline:"none"}}/>
        <button onClick={ask} disabled={loading||!q.trim()}
          style={{background:loading?C.textLight:C.blue,border:"none",borderRadius:10,
            padding:"10px 20px",color:C.white,fontWeight:800,fontSize:"0.83rem",
            cursor:loading||!q.trim()?"not-allowed":"pointer",fontFamily:"inherit",
            alignSelf:"flex-end",whiteSpace:"nowrap"}}>
          {loading?"Thinking...":"Ask AI"}
        </button>
      </div>
      {res&&(
        <div style={{marginTop:14,background:C.white,borderRadius:10,padding:"14px 16px",
          borderLeft:`4px solid ${C.blue}`,fontSize:"0.82rem",color:C.textMid,lineHeight:1.7}}>
          {res.split("\n").filter(l=>l.trim()).map((line,i)=>(
            <p key={i} style={{margin:"4px 0",color:line.startsWith("**")||line.startsWith("#")?C.blue:C.textMid,
              fontWeight:line.startsWith("**")?700:400}}>
              {line.replace(/\*\*/g,"").replace(/^#+\s*/,"")}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function ScholarshipsSection(){
  const [search,setSearch]=useState("");
  const [level,setLevel]=useState("All");
  const [saved,setSaved]=useState([]);
  const daysLeft=d=>Math.ceil((new Date(d)-new Date())/86400000);
  const filtered=SCHOLARSHIPS.filter(s=>{
    const q=search.toLowerCase();
    return(!q||s.title.toLowerCase().includes(q)||s.country.toLowerCase().includes(q)||s.provider.toLowerCase().includes(q))
      &&(level==="All"||s.level.includes(level));
  });
  return(
    <div>
      <SectionTitle icon="🎓" title="Scholarships & Grants" subtitle="Fully funded and partial scholarships for Nigerian and African scholars. Updated daily by AI."/>
      <AIAdvisor section="scholarships"/>
      <div style={{position:"relative",marginBottom:14}}>
        <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:C.textLight}}>🔍</span>
        <input value={search} onChange={e=>setSearch(e.target.value)}
          placeholder="Search scholarships, countries, providers..."
          style={{width:"100%",background:C.white,border:`1.5px solid ${C.border}`,borderRadius:10,
            padding:"12px 14px 12px 40px",fontSize:"0.88rem",color:C.text,fontFamily:"inherit",
            outline:"none",boxSizing:"border-box"}}
          onFocus={e=>e.target.style.borderColor=C.blue}
          onBlur={e=>e.target.style.borderColor=C.border}/>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:20,flexWrap:"wrap"}}>
        {["All","Undergraduate","Masters","PhD"].map(l=>(
          <FilterBtn key={l} label={l} active={level===l} onClick={()=>setLevel(l)}/>
        ))}
      </div>
      <div style={{marginBottom:14,fontSize:"0.78rem",color:C.textLight}}>
        Showing <strong style={{color:C.text}}>{filtered.length}</strong> scholarships
        {saved.length>0&&<span> · <strong style={{color:C.blue}}>{saved.length} saved ★</strong></span>}
      </div>
      <div style={{display:"grid",gap:14}}>
        {filtered.map(s=>{
          const days=daysLeft(s.deadline);
          const isSaved=saved.includes(s.id);
          return(
            <Card key={s.id}>
              <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,flexWrap:"wrap"}}>
                    <span style={{fontSize:"1.2rem"}}>{s.flag}</span>
                    <span style={{fontSize:"0.68rem",color:C.blue,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.06em"}}>{s.provider}</span>
                  </div>
                  <h3 style={{margin:"0 0 10px",fontSize:"0.95rem",fontWeight:800,color:C.text,lineHeight:1.3}}>{s.title}</h3>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
                    <Badge>{s.level}</Badge>
                    <Badge color={C.green} bg={C.greenBg}>{s.amount}</Badge>
                    <Badge color={C.orange} bg={C.orangeBg}>{s.country}</Badge>
                  </div>
                  <p style={{margin:0,fontSize:"0.78rem",color:C.textMid,lineHeight:1.55}}>
                    <strong style={{color:C.textMid}}>Who can apply: </strong>{s.eligibility}
                  </p>
                </div>
                <button onClick={()=>setSaved(p=>isSaved?p.filter(x=>x!==s.id):[...p,s.id])}
                  style={{background:isSaved?C.blueLight:C.bg,border:`1.5px solid ${isSaved?C.blue:C.border}`,
                    borderRadius:8,padding:"6px 10px",cursor:"pointer",fontSize:"1.1rem",flexShrink:0,height:38}}>
                  {isSaved?"★":"☆"}
                </button>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:14,
                paddingTop:14,borderTop:`1px solid ${C.border}`,flexWrap:"wrap",gap:10}}>
                <div>
                  <div style={{fontSize:"0.72rem",color:C.textLight}}>Deadline: {new Date(s.deadline).toDateString()}</div>
                  <div style={{fontSize:"0.75rem",fontWeight:700,marginTop:2,
                    color:days<0?C.red:days<=30?C.orange:C.green}}>
                    {days<0?"Expired":days<=30?`⚡ ${days} days left!`:`✓ ${days} days left`}
                  </div>
                </div>
                <a href={s.link} target="_blank" rel="noopener noreferrer"
                  style={{background:C.blue,color:C.white,borderRadius:9,padding:"9px 20px",
                    fontWeight:700,fontSize:"0.8rem",textDecoration:"none"}}
                  onMouseEnter={e=>e.target.style.background=C.blueDark}
                  onMouseLeave={e=>e.target.style.background=C.blue}>
                  Apply Now →
                </a>
              </div>
            </Card>
          );
        })}
      </div>
      <AdSlot/>
    </div>
  );
}

function IELTSSection(){
  const [tab,setTab]=useState("Tips");
  const [quiz,setQuiz]=useState({});
  const questions=[
    {id:1,q:"Which IELTS Writing task is worth more marks?",opts:["Task 1","Task 2","Both equal","Depends on examiner"],ans:"Task 2"},
    {id:2,q:"What minimum band do most UK universities require?",opts:["5.5","6.0","6.5","7.0"],ans:"6.5"},
    {id:3,q:"How long is the IELTS Speaking test?",opts:["5 minutes","11–14 minutes","20 minutes","30 minutes"],ans:"11–14 minutes"},
    {id:4,q:"How many total questions in IELTS Listening?",opts:["30","40","50","60"],ans:"40"},
    {id:5,q:"Which section comes FIRST in the IELTS test?",opts:["Reading","Writing","Listening","Speaking"],ans:"Listening"},
  ];
  const correctCount=Object.entries(quiz).filter(([id,ans])=>questions.find(q=>q.id===parseInt(id))?.ans===ans).length;
  return(
    <div>
      <SectionTitle icon="📝" title="IELTS & TOEFL Prep" subtitle="Everything you need to hit your target band score and unlock your scholarship application."/>
      <AIAdvisor section="ielts"/>
      <Card style={{marginBottom:20,borderLeft:`4px solid ${C.blue}`}}>
        <div style={{fontWeight:800,color:C.blue,fontSize:"0.82rem",marginBottom:12}}>🎯 IELTS Band Score Guide for Scholarships</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10}}>
          {[["6.0","Basic university entry","#e0f2fe","#0284c7"],["6.5","Most UK & Australian unis","#dbeafe",C.blue],
            ["7.0","Top unis, Chevening, Fulbright","#bfdbfe",C.blueDark],["7.5+","Oxbridge, Rhodes, Ivy League","#1d4ed8","#fff"]].map(([band,label,bg,color])=>(
            <div key={band} style={{background:bg,borderRadius:10,padding:"14px 12px",textAlign:"center"}}>
              <div style={{fontSize:"1.8rem",fontWeight:900,color,lineHeight:1}}>{band}</div>
              <div style={{fontSize:"0.68rem",color:color==="#fff"?"rgba(255,255,255,0.85)":C.textMid,marginTop:6,lineHeight:1.4}}>{label}</div>
            </div>
          ))}
        </div>
      </Card>
      <div style={{display:"flex",gap:8,marginBottom:20,flexWrap:"wrap"}}>
        {["Tips","TOEFL vs IELTS","Practice Quiz","Free Resources"].map(t=>(
          <FilterBtn key={t} label={t} active={tab===t} onClick={()=>setTab(t)}/>
        ))}
      </div>
      {tab==="Tips"&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:14}}>
          {IELTS_TIPS.map(tip=>(
            <Card key={tip.skill} style={{borderTop:`4px solid ${tip.color}`}}>
              <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:10}}>
                <div style={{width:40,height:40,background:tip.color+"15",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem"}}>{tip.icon}</div>
                <div>
                  <div style={{fontWeight:800,color:C.text}}>{tip.skill}</div>
                  <Badge color={tip.color} bg={tip.color+"15"}>Target: {tip.target}</Badge>
                </div>
              </div>
              <p style={{margin:0,fontSize:"0.8rem",color:C.textMid,lineHeight:1.65}}>{tip.tip}</p>
            </Card>
          ))}
        </div>
      )}
      {tab==="TOEFL vs IELTS"&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:14}}>
          {[{name:"IELTS Academic",color:C.blue,items:[["Best for","UK, Australia, Canada, EU scholarships"],["Format","Paper or computer-based"],["Scale","0 to 9 band score"],["Tip","Preferred by Chevening, Commonwealth, most EU scholarships"]]},
            {name:"TOEFL iBT",color:C.orange,items:[["Best for","US universities and scholarships"],["Format","100% computer-based"],["Scale","0 to 120 total score"],["Tip","Preferred by Fulbright and US universities"]]}
          ].map(t=>(
            <Card key={t.name} style={{borderTop:`4px solid ${t.color}`}}>
              <div style={{fontWeight:900,color:t.color,fontSize:"1rem",marginBottom:12}}>{t.name}</div>
              {t.items.map(([label,val])=>(
                <div key={label} style={{display:"flex",gap:8,marginBottom:8,alignItems:"flex-start"}}>
                  <span style={{fontSize:"0.68rem",fontWeight:700,color:C.textLight,minWidth:56,paddingTop:2}}>{label.toUpperCase()}</span>
                  <span style={{fontSize:"0.8rem",color:C.textMid,lineHeight:1.4}}>{val}</span>
                </div>
              ))}
            </Card>
          ))}
        </div>
      )}
      {tab==="Practice Quiz"&&(
        <div>
          {Object.keys(quiz).length===questions.length&&(
            <div style={{background:correctCount>=4?C.greenBg:C.blueLight,border:`1.5px solid ${correctCount>=4?C.greenBorder:C.borderBlue}`,borderRadius:12,padding:16,marginBottom:16,textAlign:"center"}}>
              <div style={{fontSize:"1.4rem",fontWeight:900,color:correctCount>=4?C.green:C.blue}}>{correctCount}/{questions.length} Correct</div>
              <div style={{fontSize:"0.82rem",color:C.textMid,marginTop:4}}>{correctCount===questions.length?"Perfect! You are IELTS ready! 🎉":correctCount>=3?"Good effort! Keep studying 💪":"Keep practicing — you will get there! 📚"}</div>
              <button onClick={()=>setQuiz({})} style={{marginTop:10,background:C.blue,border:"none",borderRadius:8,padding:"8px 20px",color:C.white,fontWeight:700,fontSize:"0.8rem",cursor:"pointer",fontFamily:"inherit"}}>Try Again</button>
            </div>
          )}
          <div style={{display:"grid",gap:14}}>
            {questions.map(q=>(
              <Card key={q.id}>
                <div style={{fontWeight:700,color:C.text,marginBottom:12,fontSize:"0.88rem"}}>Q{q.id}. {q.q}</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:8}}>
                  {q.opts.map(opt=>{
                    const selected=quiz[q.id]===opt;
                    const answered=!!quiz[q.id];
                    const correct=opt===q.ans;
                    return(
                      <button key={opt} onClick={()=>!answered&&setQuiz(p=>({...p,[q.id]:opt}))}
                        style={{background:answered?(correct?C.greenBg:selected?C.redBg:C.bg):C.bg,
                          border:`1.5px solid ${answered?(correct?C.green:selected?C.red:C.border):C.border}`,
                          borderRadius:8,padding:"10px 12px",
                          color:answered?(correct?C.green:selected?C.red:C.textMid):C.textMid,
                          fontSize:"0.78rem",cursor:answered?"default":"pointer",fontFamily:"inherit",
                          fontWeight:answered&&(correct||selected)?700:400,transition:"all 0.15s"}}>
                        {opt} {answered&&correct?"✓":answered&&selected&&!correct?"✗":""}
                      </button>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
      {tab==="Free Resources"&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
          {[["🏛️","IELTS.org Official","Free practice tests from the official IELTS body","https://ielts.org"],
            ["🇬🇧","British Council IELTS","Practice tests and free preparation tips","https://britishcouncil.org"],
            ["🎥","IELTS Liz","Detailed tips and free lessons for each skill","https://ieltsliz.com"],
            ["📺","E2 IELTS YouTube","Free video lessons for all four IELTS skills","https://youtube.com"],
            ["✏️","Magoosh IELTS Blog","In-depth guides and practice questions","https://magoosh.com"],
            ["📄","Cambridge Practice Tests","Full IELTS practice test resources","https://cambridgeenglish.org"],
          ].map(([icon,name,desc,link])=>(
            <a key={name} href={link} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
              <Card style={{cursor:"pointer",height:"100%"}}>
                <div style={{fontSize:"1.4rem",marginBottom:8}}>{icon}</div>
                <div style={{fontWeight:800,color:C.blue,fontSize:"0.85rem",marginBottom:4}}>{name}</div>
                <div style={{fontSize:"0.75rem",color:C.textMid,lineHeight:1.5}}>{desc}</div>
              </Card>
            </a>
          ))}
        </div>
      )}
      <AdSlot/>
    </div>
  );
}

function VisaSection(){
  const [active,setActive]=useState(0);
  const v=VISA_GUIDES[active];
  return(
    <div>
      <SectionTitle icon="🛂" title="Student Visa Guides" subtitle="Step-by-step visa guides for Nigerian students. Always verify with the official embassy website."/>
      <AIAdvisor section="visa"/>
      <div style={{display:"flex",gap:8,marginBottom:22,flexWrap:"wrap"}}>
        {VISA_GUIDES.map((vg,i)=>(
          <button key={vg.country} onClick={()=>setActive(i)}
            style={{background:active===i?C.blue:C.white,color:active===i?C.white:C.textMid,
              border:`1.5px solid ${active===i?C.blue:C.border}`,borderRadius:10,
              padding:"9px 16px",cursor:"pointer",fontWeight:600,fontSize:"0.8rem",fontFamily:"inherit",
              display:"flex",alignItems:"center",gap:6,transition:"all 0.18s"}}>
            <span>{vg.flag}</span>{vg.country.split(" ")[0]}
          </button>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:14}}>
        <Card style={{borderTop:`4px solid ${C.blue}`}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
            <span style={{fontSize:"2rem"}}>{v.flag}</span>
            <div>
              <div style={{fontWeight:900,color:C.text,fontSize:"0.95rem"}}>{v.visa}</div>
              <div style={{fontSize:"0.72rem",color:C.textLight}}>{v.country}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:10,marginBottom:14,flexWrap:"wrap"}}>
            {[["APPLICATION FEE",v.fee],["PROCESSING TIME",v.processing]].map(([label,val])=>(
              <div key={label} style={{background:C.blueLight,borderRadius:8,padding:"8px 12px",flex:1,minWidth:100}}>
                <div style={{fontSize:"0.65rem",color:C.textLight,fontWeight:700}}>{label}</div>
                <div style={{fontSize:"0.9rem",fontWeight:900,color:C.blue,marginTop:2}}>{val}</div>
              </div>
            ))}
          </div>
          <div style={{fontWeight:800,color:C.text,fontSize:"0.8rem",marginBottom:8}}>✅ Key Requirements</div>
          {v.requirements.map((r,i)=>(
            <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
              <span style={{color:C.green,flexShrink:0,fontWeight:700}}>✓</span>
              <span style={{fontSize:"0.78rem",color:C.textMid,lineHeight:1.4}}>{r}</span>
            </div>
          ))}
        </Card>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Card style={{borderTop:`4px solid ${C.red}`}}>
            <div style={{fontWeight:800,color:C.red,fontSize:"0.8rem",marginBottom:10}}>⚠️ Common Rejection Reasons</div>
            {v.rejections.map((r,i)=>(
              <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                <span style={{color:C.red,flexShrink:0}}>✗</span>
                <span style={{fontSize:"0.78rem",color:C.textMid}}>{r}</span>
              </div>
            ))}
          </Card>
          <Card style={{borderTop:`4px solid ${C.green}`}}>
            <div style={{fontWeight:800,color:C.green,fontSize:"0.8rem",marginBottom:10}}>💡 Pro Tips for Nigerians</div>
            {v.tips.map((t,i)=>(
              <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                <span style={{color:C.blue,flexShrink:0,fontWeight:700}}>→</span>
                <span style={{fontSize:"0.78rem",color:C.textMid}}>{t}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
      <Card style={{marginTop:16}}>
        <div style={{fontWeight:800,color:C.text,fontSize:"0.82rem",marginBottom:16}}>📅 Recommended Application Timeline</div>
        <div style={{overflowX:"auto",paddingBottom:8}}>
          <div style={{display:"flex",minWidth:420}}>
            {[["🎓","Month 1","Get admission"],["📁","Month 2","Gather docs"],["📝","Month 3","Book IELTS"],["📮","Month 4","Submit visa"],["🤝","Month 5","Interview"],["✈️","Month 6","Travel!"]].map(([icon,month,label],i,arr)=>(
              <div key={month} style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center"}}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:C.blue,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.85rem",flexShrink:0}}>{icon}</div>
                  {i<arr.length-1&&<div style={{flex:1,height:2,background:`linear-gradient(to right,${C.blue},${C.borderBlue})`}}/>}
                </div>
                <div style={{marginTop:8}}>
                  <div style={{fontSize:"0.65rem",color:C.blue,fontWeight:800}}>{month}</div>
                  <div style={{fontSize:"0.68rem",color:C.textMid,lineHeight:1.3}}>{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
      <AdSlot/>
    </div>
  );
}

function CoursesSection(){
  const [field,setField]=useState("All");
  const fields=["All","Technology","Finance","Data","Business","Writing","Psychology","Humanities"];
  const filtered=field==="All"?COURSES:COURSES.filter(c=>c.field===field);
  return(
    <div>
      <SectionTitle icon="📚" title="Free Online Courses" subtitle="Top-rated free courses from Coursera and edX. Boost your CV before your scholarship application."/>
      <AIAdvisor section="courses"/>
      <div style={{display:"flex",gap:8,marginBottom:20,flexWrap:"wrap"}}>
        {fields.map(f=><FilterBtn key={f} label={f} active={field===f} onClick={()=>setField(f)}/>)}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:14}}>
        {filtered.map(c=>(
          <Card key={c.title} style={{display:"flex",flexDirection:"column"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <Badge>{c.badge}</Badge>
              <span style={{fontSize:"0.75rem",color:C.orange,fontWeight:800}}>★ {c.rating}</span>
            </div>
            <h3 style={{margin:"0 0 4px",fontSize:"0.9rem",fontWeight:800,color:C.text,lineHeight:1.3}}>{c.title}</h3>
            <div style={{fontSize:"0.72rem",color:C.textLight,marginBottom:10}}>{c.provider} · {c.platform}</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14,flex:1}}>
              <Badge color={C.green} bg={C.greenBg}>{c.type}</Badge>
              <Badge>{c.level}</Badge>
              <span style={{fontSize:"0.7rem",color:C.textLight,display:"flex",alignItems:"center"}}>⏱ {c.duration}</span>
            </div>
            <a href="https://coursera.org" target="_blank" rel="noopener noreferrer"
              style={{display:"block",textAlign:"center",background:C.blueLight,color:C.blue,borderRadius:8,padding:"9px",fontWeight:800,fontSize:"0.8rem",textDecoration:"none"}}
              onMouseEnter={e=>{e.target.style.background=C.blue;e.target.style.color=C.white;}}
              onMouseLeave={e=>{e.target.style.background=C.blueLight;e.target.style.color=C.blue;}}>
              Enroll Free →
            </a>
          </Card>
        ))}
      </div>
      <Card style={{marginTop:20,background:C.blueLight,border:`1.5px solid ${C.borderBlue}`}}>
        <div style={{fontWeight:800,color:C.blue,fontSize:"0.82rem",marginBottom:14}}>🏆 Certificates That Strengthen Your Scholarship Application</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:10}}>
          {[["📊","Google Project Management","Valued across all scholarship fields"],["🔬","IBM Data Science","Strong for STEM scholarships"],["📱","Meta Social Media Marketing","Communications scholarships"],["🎨","Google UX Design","Technology and design scholarships"]].map(([icon,cert,use])=>(
            <div key={cert} style={{background:C.white,borderRadius:10,padding:"12px 14px"}}>
              <div style={{fontSize:"1.2rem",marginBottom:6}}>{icon}</div>
              <div style={{fontWeight:800,color:C.text,fontSize:"0.8rem",marginBottom:4}}>{cert}</div>
              <div style={{fontSize:"0.7rem",color:C.textMid}}>{use}</div>
            </div>
          ))}
        </div>
      </Card>
      <AdSlot/>
    </div>
  );
}

function FinanceSection(){
  const [calc,setCalc]=useState({income:"",rent:"",food:"",transport:"",misc:""});
  const income=parseFloat(calc.income)||0;
  const expenses=["rent","food","transport","misc"].reduce((a,k)=>a+(parseFloat(calc[k])||0),0);
  const balance=income-expenses;
  return(
    <div>
      <SectionTitle icon="💰" title="Student Finance Hub" subtitle="Smart money management tips for Nigerian students at home and studying abroad."/>
      <AIAdvisor section="finance"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:14,marginBottom:24}}>
        {FINANCE_TIPS.map(tip=>(
          <Card key={tip.title} style={{borderLeft:`4px solid ${C.blue}`}}>
            <div style={{display:"flex",gap:10,marginBottom:10}}>
              <div style={{width:40,height:40,background:C.blueLight,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",flexShrink:0}}>{tip.icon}</div>
              <div>
                <div style={{fontWeight:800,color:C.text,fontSize:"0.85rem",lineHeight:1.3}}>{tip.title}</div>
                <Badge>{tip.cat}</Badge>
              </div>
            </div>
            <p style={{margin:0,fontSize:"0.78rem",color:C.textMid,lineHeight:1.65}}>{tip.desc}</p>
          </Card>
        ))}
      </div>
      <Card style={{border:`1.5px solid ${C.borderBlue}`,background:C.blueLight}}>
        <div style={{fontWeight:800,color:C.blue,fontSize:"0.85rem",marginBottom:16}}>🧮 Monthly Budget Calculator</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10,marginBottom:16}}>
          {[["income","Monthly Income","💵"],["rent","Rent","🏠"],["food","Food","🍽️"],["transport","Transport","🚌"],["misc","Other Expenses","🛍️"]].map(([key,label,icon])=>(
            <div key={key}>
              <label style={{display:"block",fontSize:"0.7rem",color:C.textMid,fontWeight:700,marginBottom:5}}>{icon} {label}</label>
              <input type="number" value={calc[key]} onChange={e=>setCalc(p=>({...p,[key]:e.target.value}))} placeholder="0.00"
                style={{width:"100%",background:C.white,border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 10px",fontSize:"0.85rem",fontFamily:"inherit",outline:"none",boxSizing:"border-box",color:C.text}}
                onFocus={e=>e.target.style.borderColor=C.blue}
                onBlur={e=>e.target.style.borderColor=C.border}/>
            </div>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:12}}>
          {[["Income",income,C.green,C.greenBg],["Expenses",expenses,C.red,C.redBg],["Balance",balance,balance>=0?C.green:C.red,balance>=0?C.greenBg:C.redBg]].map(([l,v,c,bg])=>(
            <div key={l} style={{background:bg,border:`1px solid ${c}33`,borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
              <div style={{fontSize:"0.65rem",color:C.textLight,fontWeight:700,marginBottom:4}}>{l.toUpperCase()}</div>
              <div style={{fontSize:"1.2rem",fontWeight:900,color:c}}>{v.toFixed(2)}</div>
            </div>
          ))}
        </div>
        {income>0&&balance<0&&<div style={{background:C.redBg,border:"1px solid #fecaca",borderRadius:8,padding:"10px 14px",fontSize:"0.78rem",color:C.red}}>⚠️ You are spending more than you earn. Review your miscellaneous and food budgets first.</div>}
        {income>0&&balance>=0&&<div style={{background:C.greenBg,border:`1px solid ${C.greenBorder}`,borderRadius:8,padding:"10px 14px",fontSize:"0.78rem",color:C.green}}>✓ Great! Try to save at least {Math.round((balance/income)*100)}% of your income this month.</div>}
      </Card>
      <Card style={{marginTop:16}}>
        <div style={{fontWeight:800,color:C.text,fontSize:"0.82rem",marginBottom:14}}>💱 Best Ways to Send Money Home from Abroad</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:10}}>
          {[["Wise","Best exchange rate, lowest fees","⭐⭐⭐⭐⭐",C.green],["Remitly","Fast delivery to Nigeria","⭐⭐⭐⭐",C.blue],["WorldRemit","Good for large amounts","⭐⭐⭐⭐",C.blue],["Bank SWIFT","Slow and most expensive","⭐⭐",C.red]].map(([name,note,stars,c])=>(
            <div key={name} style={{background:C.bg,borderRadius:10,padding:"12px 14px",borderLeft:`3px solid ${c}`}}>
              <div style={{fontWeight:800,color:C.text,fontSize:"0.82rem",marginBottom:4}}>{name}</div>
              <div style={{fontSize:"0.7rem",color:C.textMid,marginBottom:6}}>{note}</div>
              <div style={{fontSize:"0.72rem",color:c}}>{stars}</div>
            </div>
          ))}
        </div>
      </Card>
      <AdSlot/>
    </div>
  );
}

const NAV=[
  {id:"scholarships",label:"Scholarships",icon:"🎓"},
  {id:"ielts",label:"IELTS/TOEFL",icon:"📝"},
  {id:"visa",label:"Visa Guides",icon:"🛂"},
  {id:"courses",label:"Courses",icon:"📚"},
  {id:"finance",label:"Finance",icon:"💰"},
];

export default function ScholarPath(){
  const [section,setSection]=useState("scholarships");
  const SECTIONS={scholarships:<ScholarshipsSection/>,ielts:<IELTSSection/>,visa:<VisaSection/>,courses:<CoursesSection/>,finance:<FinanceSection/>};
  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'DM Sans','Segoe UI',sans-serif",color:C.text}}>
      <header style={{background:C.white,borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:100,boxShadow:"0 1px 8px rgba(0,0,0,0.06)"}}>
        <div style={{maxWidth:1000,margin:"0 auto",padding:"0 16px",display:"flex",alignItems:"center",justifyContent:"space-between",height:58}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:34,height:34,background:C.blue,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"}}>🎓</div>
            <div>
              <div style={{fontWeight:900,fontSize:"1rem",color:C.blue,lineHeight:1.1}}>ScholarPath</div>
              <div style={{fontSize:"0.6rem",color:C.textLight,lineHeight:1}}>Nigeria and Africa</div>
            </div>
          </div>
          <nav style={{display:"flex",gap:4}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setSection(n.id)}
                style={{background:section===n.id?C.blueLight:"transparent",border:`1px solid ${section===n.id?C.borderBlue:"transparent"}`,borderRadius:8,padding:"7px 10px",color:section===n.id?C.blue:C.textMid,fontSize:"0.75rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:5,transition:"all 0.15s"}}>
                <span>{n.icon}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>
      <div style={{background:`linear-gradient(135deg,${C.blue} 0%,${C.blueDark} 100%)`,padding:"40px 16px 36px",textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:6,background:"rgba(255,255,255,0.15)",borderRadius:20,padding:"5px 14px",marginBottom:16}}>
          <span style={{fontSize:"0.75rem"}}>🌍</span>
          <span style={{fontSize:"0.7rem",color:"rgba(255,255,255,0.9)",fontWeight:700,letterSpacing:"0.08em"}}>THE SCHOLAR COMPANION FOR NIGERIA AND AFRICA</span>
        </div>
        <h1 style={{fontSize:"clamp(1.6rem,5vw,2.6rem)",fontWeight:900,color:C.white,margin:"0 0 10px",letterSpacing:"-0.02em",lineHeight:1.2}}>
          Your Complete<br/>Study Abroad Journey
        </h1>
        <p style={{color:"rgba(255,255,255,0.8)",fontSize:"clamp(0.82rem,2vw,0.95rem)",maxWidth:480,margin:"0 auto 24px",lineHeight:1.6}}>
          Scholarships · IELTS Prep · Visa Guides · Free Courses · Student Finance. All in one place, powered by AI.
        </p>
        <div style={{display:"flex",justifyContent:"center",gap:28,flexWrap:"wrap"}}>
          {[["🎓","8+","Scholarships"],["🌍","4","Countries"],["📚","8","Free Courses"],["🤖","AI","Powered"]].map(([icon,val,label])=>(
            <div key={label} style={{textAlign:"center"}}>
              <div style={{fontSize:"1.2rem",fontWeight:900,color:C.white}}>{icon} {val}</div>
              <div style={{fontSize:"0.65rem",color:"rgba(255,255,255,0.7)",marginTop:2}}>{label}</div>
            </div>
          ))}
        </div>
      </div>
      <main style={{maxWidth:1000,margin:"0 auto",padding:"28px 16px 100px"}}>
        {SECTIONS[section]}
      </main>
      <nav style={{position:"fixed",bottom:0,left:0,right:0,zIndex:100,background:C.white,borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"space-around",padding:"6px 0 max(6px,env(safe-area-inset-bottom))",boxShadow:"0 -2px 12px rgba(0,0,0,0.07)"}}>
        {NAV.map(n=>(
          <button key={n.id} onClick={()=>setSection(n.id)}
            style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"4px 6px",flex:1,maxWidth:72,color:section===n.id?C.blue:C.textLight,transition:"all 0.15s"}}>
            <span style={{fontSize:section===n.id?"1.3rem":"1.1rem",transition:"font-size 0.15s"}}>{n.icon}</span>
            <span style={{fontSize:"0.55rem",fontWeight:section===n.id?800:500}}>{n.label.split("/")[0].split(" ")[0]}</span>
            {section===n.id&&<div style={{width:20,height:2,background:C.blue,borderRadius:2}}/>}
          </button>
        ))}
      </nav>
      <style>{`*{box-sizing:border-box}input::placeholder,textarea::placeholder{color:#94a3b8}input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-track{background:#f1f5f9}::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:4px}`}</style>
    </div>
  );
}
