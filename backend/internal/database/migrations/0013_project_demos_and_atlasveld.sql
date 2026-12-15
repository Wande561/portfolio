UPDATE projects
SET slug = 'atlasveld'
WHERE slug = 'serviceconnect';

UPDATE projects
SET title = 'ATLASVELD',
    live_url = 'https://atlasveld.co.za'
WHERE slug = 'atlasveld';

UPDATE projects
SET live_url = 'https://engage-lac-one.vercel.app'
WHERE slug = 'engage';

UPDATE projects
SET live_url = 'https://my-list-wande561.vercel.app'
WHERE slug = 'my-list';
