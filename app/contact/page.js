export const metadata = { title: 'Contact — ScholarPath' };
export default function ContactPage() {
  return (
    <div style={{maxWidth:700,margin:'60px auto',padding:'0 20px',fontFamily:"'DM Sans',sans-serif"}}>
      <h1 style={{color:'#1a56db',fontSize:'2rem',fontWeight:900,marginBottom:8}}>Contact Us</h1>
      <p style={{color:'#475569',marginBottom:32}}>Have a question, found an error, or want to partner with ScholarPath?</p>
      {[
        {title:'📧 Email Us',color:'#e8f0fe',border:'#bfdbfe',hd:'#1a56db',text:'For scholarship corrections, partnerships, or general enquiries:\nhello@scholarpath.ng\nWe respond within 24–48 hours.'},
        {title:'🐛 Report an Error',color:'#f0fdf4',border:'#bbf7d0',hd:'#16a34a',text:'Found a scholarship with a wrong deadline or incorrect info? Email us the scholarship name and the correct details. We will update within 24 hours.'},
        {title:'🤝 Partnership',color:'#fff7ed',border:'#fed7aa',hd:'#ea580c',text:'Are you a university, scholarship body, or education company wanting to reach Nigerian and African students? Contact us to discuss partnership opportunities.'},
      ].map(({title,color,border,hd,text})=>(
        <div key={title} style={{background:color,border:`1px solid ${border}`,borderRadius:14,padding:24,marginBottom:16}}>
          <h2 style={{color:hd,fontSize:'1rem',fontWeight:800,marginBottom:10}}>{title}</h2>
          <p style={{color:'#475569',fontSize:'0.9rem',lineHeight:1.7,whiteSpace:'pre-line'}}>{text}</p>
        </div>
      ))}
    </div>
  );
}
