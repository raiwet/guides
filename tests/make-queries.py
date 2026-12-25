"""Asks real SQLite the questions in QUERIES, about the Databases Guide's sample tables, and saves its answers.
The guide's own small engine (docs/databases/assets/js/query.js) has to give the same ones. Run from tests/:
    node -e "$(cat ../docs/databases/assets/js/samples.js); console.log(JSON.stringify(Samples))" | python3 make-queries.py
"""
import json, sqlite3, sys

QUERIES = {'drill': """
SELECT * FROM holes
SELECT hole, depth FROM holes WHERE depth > 140 ORDER BY depth DESC
SELECT DISTINCT rock FROM rocks ORDER BY rock
SELECT sample, gold FROM assays WHERE gold >= 1 AND hole <> 'ML-02' ORDER BY gold DESC LIMIT 3
SELECT sample, gold FROM assays ORDER BY gold LIMIT 5 OFFSET 2
SELECT COUNT(*), COUNT(gold), AVG(gold), SUM(gold), MIN(gold), MAX(gold) FROM assays
SELECT COUNT(DISTINCT hole) FROM assays
SELECT hole, COUNT(*) AS samples, ROUND(AVG(gold), 2) AS mean FROM assays GROUP BY hole ORDER BY hole
SELECT hole, MAX(gold) AS best FROM assays GROUP BY hole HAVING best > 3 ORDER BY best DESC
SELECT hole, MAX(gold) FROM assays GROUP BY hole HAVING COUNT(gold) > 4
SELECT hole, SUM(gold * (to_m - from_m)) / SUM(to_m - from_m) AS mean FROM assays WHERE gold IS NOT NULL GROUP BY hole ORDER BY mean DESC
SELECT sample FROM assays WHERE gold IS NULL
SELECT sample FROM assays WHERE NOT (gold > 1)
SELECT sample FROM assays WHERE gold > 1 OR batch IS NULL ORDER BY sample DESC
SELECT sample FROM assays WHERE gold BETWEEN 1 AND 5
SELECT sample FROM assays WHERE gold NOT BETWEEN 0.05 AND 5
SELECT hole FROM holes WHERE hole LIKE 'ml-0_' AND hole NOT LIKE '%3'
SELECT hole FROM holes WHERE hole IN ('ML-01', 'ML-06', 'nope')
SELECT hole FROM holes WHERE hole NOT IN (SELECT hole FROM assays)
SELECT sample FROM assays WHERE batch NOT IN ('B1', NULL)
SELECT h.hole, h.year, a.sample, a.gold FROM holes h JOIN assays a ON a.hole = h.hole WHERE a.gold > 4
SELECT h.hole, COUNT(a.sample) AS samples FROM holes AS h LEFT JOIN assays AS a ON a.hole = h.hole GROUP BY h.hole ORDER BY samples DESC, h.hole
SELECT h.hole FROM holes h LEFT JOIN surveys s ON s.hole = h.hole WHERE s.hole IS NULL
SELECT a.sample, r.rock, a.gold FROM assays a JOIN rocks r ON r.hole = a.hole AND a.from_m >= r.from_m AND a.to_m <= r.to_m ORDER BY a.sample
SELECT r.rock, COUNT(*) AS n, ROUND(AVG(a.gold), 3) AS mean FROM assays a JOIN rocks r ON r.hole = a.hole AND a.from_m < r.to_m AND a.to_m > r.from_m GROUP BY r.rock ORDER BY mean DESC
SELECT a.sample FROM assays a LEFT JOIN checks c ON c.batch = a.batch AND c.kind = 'standard' WHERE c.gold > 2.3
SELECT COUNT(*) FROM holes JOIN assays ON assays.hole = holes.hole JOIN surveys ON surveys.hole = holes.hole
SELECT COUNT(*) FROM holes, surveys
SELECT holes.*, surveys.dip FROM holes INNER JOIN surveys ON surveys.hole = holes.hole WHERE surveys.depth = 0 AND holes.year = 2026
SELECT sample, gold FROM assays WHERE gold > (SELECT AVG(gold) FROM assays) ORDER BY gold
SELECT sample, hole, gold FROM assays a WHERE gold = (SELECT MAX(gold) FROM assays b WHERE b.hole = a.hole)
SELECT hole FROM holes h WHERE EXISTS (SELECT 1 FROM rocks r WHERE r.hole = h.hole AND r.rock = 'QV')
SELECT hole FROM holes h WHERE NOT EXISTS (SELECT * FROM rocks r WHERE r.hole = h.hole)
SELECT sample, CASE WHEN gold >= 5 THEN 'high' WHEN gold >= 1 THEN 'middle' WHEN gold IS NULL THEN 'none' ELSE 'low' END AS class FROM assays
SELECT CASE WHEN gold >= 1 THEN 'yes' ELSE 'no' END AS good, COUNT(*) FROM assays GROUP BY good ORDER BY good
SELECT CASE kind WHEN 'blank' THEN 0 ELSE 1 END AS k, SUM(gold) FROM checks GROUP BY 1
SELECT COALESCE(batch, 'not sent') AS batch, COUNT(*) FROM assays GROUP BY batch ORDER BY COUNT(*) DESC, 1
SELECT UPPER(kind), LOWER(name), LENGTH(name), SUBSTR(name, 1, 2), batch || '-' || name FROM checks
SELECT REPLACE(hole, 'ML-', ''), TRIM('  a  '), ABS(dip), NULLIF(year, 2025) FROM holes
SELECT hole, depth * 3.28084 AS feet, -dip, depth % 50, 2 + 3 * 4, (2 + 3) * 4 FROM holes
SELECT hole FROM rocks WHERE rock = 'QV' UNION SELECT hole FROM holes WHERE year = 2026 ORDER BY hole
SELECT 'rock' AS what, COUNT(*) FROM rocks UNION ALL SELECT 'assay', COUNT(*) FROM assays
WITH best AS (SELECT hole, MAX(gold) AS gold FROM assays GROUP BY hole) SELECT h.year, AVG(b.gold) FROM holes h JOIN best b ON b.hole = h.hole GROUP BY h.year
SELECT mean FROM (SELECT hole, AVG(gold) AS mean FROM assays GROUP BY hole) AS m WHERE mean > 1 ORDER BY mean
SELECT a.sample, b.sample FROM assays a JOIN assays b ON b.hole = a.hole AND b.from_m = a.to_m WHERE a.gold > 1 AND b.gold > 1
SELECT hole, from_m, to_m FROM assays WHERE to_m > (SELECT depth FROM holes WHERE holes.hole = assays.hole)
SELECT COUNT(*), SUM(gold) FROM assays WHERE hole = 'none'
SELECT hole, COUNT(*) FROM assays WHERE hole = 'none' GROUP BY hole
SELECT NULL IS NULL, NOT NULL, 1 OR NULL, 0 AND NULL, 'a' < 'b', 5 < 'a', 3 <> 3
SELECT year, COUNT(*) AS n FROM holes GROUP BY year HAVING COUNT(*) = 3 AND year > 2025
""", 'business': """
SELECT c.client, COUNT(j.id) AS jobs FROM clients c LEFT JOIN jobs j ON j.client_id = c.id GROUP BY c.id, c.client ORDER BY jobs DESC, c.client
SELECT c.client, SUM(i.days * j.day_rate) AS billed FROM clients c JOIN jobs j ON j.client_id = c.id JOIN invoices i ON i.job_id = j.id GROUP BY c.client ORDER BY billed DESC
SELECT i.invoice, c.client, i.days * j.day_rate AS owed FROM invoices i JOIN jobs j ON j.id = i.job_id JOIN clients c ON c.id = j.client_id WHERE i.paid IS NULL ORDER BY owed DESC
SELECT invoice, JULIANDAY(paid) - JULIANDAY(sent) AS days_to_pay FROM invoices WHERE paid IS NOT NULL ORDER BY days_to_pay DESC, invoice
SELECT SUBSTR(sent, 1, 7) AS month, SUM(days) FROM invoices GROUP BY month ORDER BY month
SELECT job FROM jobs WHERE started >= '2026-05-01' AND started < '2026-08-01'
SELECT job, day_rate FROM jobs ORDER BY day_rate DESC, job
SELECT client FROM clients WHERE town IS NULL OR town LIKE 'S%'
SELECT client, town FROM clients WHERE town <> 'Regina'
SELECT j.job, c.client FROM jobs j LEFT JOIN clients c ON c.id = j.client_id
"""}

samples, made = json.load(sys.stdin), []
for name, queries in QUERIES.items():
    db = sqlite3.connect(':memory:')
    for table, data in samples[name]['tables'].items():
        db.execute(f"CREATE TABLE {table} ({', '.join(data['heads'])})")
        db.executemany(f"INSERT INTO {table} VALUES ({', '.join('?' * len(data['heads']))})", data['rows'])
    for query in queries.strip().split('\n'):
        made.append({'data': name, 'query': query, 'rows': [list(row) for row in db.execute(query)]})
with open('files/queries.json', 'w') as out:
    json.dump({'sqlite': sqlite3.sqlite_version, 'answers': made}, out, ensure_ascii=False, indent='\t')
print(len(made), 'answers from SQLite', sqlite3.sqlite_version)
