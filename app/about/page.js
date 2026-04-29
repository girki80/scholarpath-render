export const metadata = { title: 'About — ScholarPath' };
export default function AboutPage() {
  return (
    <div style={{maxWidth:700,margin:'60px auto',padding:'0 20px',fontFamily:"'DM Sans',sans-serif"}}>
      <h1 style={{color:'#1a56db',fontSize:'2rem',fontWeight:900,marginBottom:16}}>About ScholarPath</h1>
      <p style={{color:'#475569',lineHeight:1.8,marginBottom:16}}>ScholarPath is a free scholarship discovery and study abroad companion built specifically for Nigerian and African students. We help you find scholarships, prepare for IELTS and TOEFL, navigate student visa applications, discover free online courses, and manage your finances as a student abroad.</p>
      <p style={{color:'#475569',lineHeight:1.8,marginBottom:16}}>Our platform is powered by Artificial Intelligence that automatically discovers and updates scholarship listings daily from trusted sources around the world.</p>
      <h2 style={{color:'#0f172a',fontSize:'1.2rem',fontWeight:800,marginTop:32,marginBottom:12}}>Our Mission</h2>
      <p style={{color:'#475569',lineHeight:1.8}}>To make study abroad opportunities accessible to every talented Nigerian and African student, regardless of their background or location.</p>
      <h2 style={{color:'#0f172a',fontSize:'1.2rem',fontWeight:800,marginTop:32,marginBottom:12}}>Contact</h2>
      <p style={{color:'#475569',lineHeight:1.8}}>For enquiries or corrections, visit our <a href="/contact" style={{color:'#1a56db'}}>Contact page</a>.</p>
    </div>
  );
}
