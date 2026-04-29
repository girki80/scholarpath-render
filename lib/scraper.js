import Anthropic from '@anthropic-ai/sdk';
import sql from './db.js';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SOURCES = [
  'https://opportunitydesk.org/category/scholarships/',
  'https://scholars4dev.com/category/scholarships-for-africans/',
  'https://afterschoolafrica.com/scholarships/',
];

export async function scrapeAndSave() {
  console.log('AI Scraper started...');
  let totalSaved = 0;
  for (const url of SOURCES) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const html = await res.text();
      const message = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        messages: [{
          role: 'user',
          content: `Extract scholarship listings from this HTML. Return ONLY a valid JSON array, no markdown.
Each item must have: title, provider, amount, deadline (YYYY-MM-DD or null), level, field, country, eligibility, link, flag (country emoji), tags (array).
HTML: ${html.substring(0, 15000)}`
        }]
      });
      const text = message.content[0].text;
      const clean = text.replace(/\`\`\`json|\`\`\`/g, '').trim();
      const scholarships = JSON.parse(clean);
      for (const s of scholarships) {
        try {
          await sql`
            INSERT INTO scholarships (title,provider,amount,deadline,level,field,country,eligibility,link,flag,tags,source_url)
            VALUES (${s.title||'Unknown'},${s.provider||'Unknown'},${s.amount||'See website'},
              ${s.deadline||null},${s.level||'All Levels'},${s.field||'All Fields'},
              ${s.country||'International'},${s.eligibility||'See website'},
              ${s.link||url},${s.flag||'🌍'},${s.tags||[]},${url})
            ON CONFLICT DO NOTHING`;
          totalSaved++;
        } catch (e) { console.error('Insert error:', e.message); }
      }
      console.log(`Scraped ${scholarships.length} from ${url}`);
    } catch (e) { console.error(`Failed ${url}:`, e.message); }
  }
  console.log(`Done. Saved: ${totalSaved}`);
  return totalSaved;
}
