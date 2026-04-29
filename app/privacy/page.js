export const metadata = { title: 'Privacy Policy — ScholarPath' };
export default function PrivacyPage() {
  return (
    <div style={{maxWidth:700,margin:'60px auto',padding:'0 20px',fontFamily:"'DM Sans',sans-serif"}}>
      <h1 style={{color:'#1a56db',fontSize:'2rem',fontWeight:900,marginBottom:8}}>Privacy Policy</h1>
      <p style={{color:'#94a3b8',fontSize:'0.85rem',marginBottom:24}}>Last updated: January 2025</p>
      {[
        ['1. Information We Collect','ScholarPath does not require you to create an account. We do not collect personal information unless you voluntarily contact us. We may collect anonymous usage data such as pages visited to improve our service.'],
        ['2. Cookies','We use cookies to improve your experience. Google AdSense may use cookies to show relevant advertisements. You can disable cookies in your browser settings at any time.'],
        ['3. Advertising','We use Google AdSense to display advertisements. Google may use cookies to collect information about your visits. For more information, visit https://policies.google.com/privacy.'],
        ['4. Third-Party Links','ScholarPath contains links to external scholarship websites. We are not responsible for the privacy practices of those external sites.'],
        ['5. Contact','Questions about this Privacy Policy? Visit our Contact page.'],
      ].map(([title,text])=>(
        <div key={title} style={{marginBottom:24}}>
          <h2 style={{color:'#0f172a',fontSize:'1.1rem',fontWeight:800,marginBottom:10}}>{title}</h2>
          <p style={{color:'#475569',lineHeight:1.8}}>{text}</p>
        </div>
      ))}
    </div>
  );
}
