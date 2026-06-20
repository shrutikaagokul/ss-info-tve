async function test() {
  const ids = [
    'XNY4rYdqRKM',
    'KiljUuXZyjg',
    'aexi6BQQQJ8',
    'DE3E2Qx98NI',
    'iisvrCKQCwQ',
    'RxcF4r_dyvI',
    '_EkU7IxeJlI',
    'JbHBeN97moE',
    'I-2-Yc-SU4Y',
    'MeVqUz4ZcVA',
    '2a61lbfPnIc'
  ];

  for (const id of ids) {
    try {
      const url = `https://www.youtube.com/watch?v=${id}`;
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });
      const html = await res.text();
      const titleMatch = html.match(/<title>(.*?)<\/title>/);
      console.log(`ID: ${id}`);
      if (titleMatch) {
        console.log(`  HTML Title: ${titleMatch[1]}`);
      } else {
        console.log(`  HTML Title: NOT FOUND`);
      }
      
      const metaTitleMatch = html.match(/<meta name="title" content="(.*?)">/) || html.match(/<meta property="og:title" content="(.*?)">/);
      if (metaTitleMatch) {
        console.log(`  Meta Title: ${metaTitleMatch[1]}`);
      }
    } catch (e) {
      console.error(`Error for ${id}:`, e);
    }
  }
}

test();
