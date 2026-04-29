-- Run this entire file in your Neon SQL Editor
-- Go to neon.tech → your project → SQL Editor → paste this → click Run

CREATE TABLE IF NOT EXISTS scholarships (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  provider    TEXT,
  amount      TEXT,
  deadline    DATE,
  level       TEXT,
  field       TEXT,
  country     TEXT,
  eligibility TEXT,
  link        TEXT,
  flag        TEXT DEFAULT '🌍',
  tags        TEXT[],
  source_url  TEXT,
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_level    ON scholarships(level);
CREATE INDEX IF NOT EXISTS idx_country  ON scholarships(country);
CREATE INDEX IF NOT EXISTS idx_deadline ON scholarships(deadline);
CREATE INDEX IF NOT EXISTS idx_fts ON scholarships
  USING gin(to_tsvector('english',
    title||' '||COALESCE(provider,'')||' '||
    COALESCE(field,'')||' '||COALESCE(eligibility,'')
  ));

-- Sample data to get you started
INSERT INTO scholarships(title,provider,amount,deadline,level,field,country,eligibility,link,flag,tags) VALUES
('Chevening Scholarship 2025','UK Government','Full Funding','2025-11-05','Masters','All Fields','United Kingdom','Nigerian citizens with leadership potential and 2+ years work experience','https://chevening.org','🇬🇧',ARRAY['Full Funding','UK']),
('Commonwealth Scholarship 2025','Commonwealth Scholarship Commission','Full Funding','2025-12-15','PhD','All Fields','United Kingdom','Citizens of Commonwealth countries including Nigeria','https://cscuk.fcdo.gov.uk','🌍',ARRAY['Full Funding','PhD']),
('DAAD Scholarship for Africans','DAAD Germany','934 Euro/month + Tuition','2025-10-31','Masters','STEM','Germany','African graduates with excellent academic record','https://daad.de','🇩🇪',ARRAY['STEM','Germany']),
('MasterCard Foundation Scholars','MasterCard Foundation','Full Funding','2025-09-30','Undergraduate','All Fields','Various','Economically disadvantaged African students with leadership skills','https://mastercardfdn.org','🌍',ARRAY['Full Funding']),
('Fulbright Foreign Student Program','U.S. Department of State','Full Funding','2025-10-15','Masters/PhD','All Fields','United States','Nigerian graduates with strong academic and leadership record','https://fulbrightonline.org','🇺🇸',ARRAY['Full Funding','USA']);

SELECT 'Database ready! ' || COUNT(*) || ' scholarships loaded.' AS status FROM scholarships;
