const axios = require('axios');
require('dotenv').config();

const token = process.env.FIGMA_TOKEN;
const fileKey = process.env.FIGMA_FILE_KEY;

if (!token || !fileKey) {
  console.error(
    'Missing FIGMA_TOKEN or FIGMA_FILE_KEY.\n' +
      'Example: node --env-file=.env fetchFigmaComponents.js'
  );
  process.exit(1);
}

const base = 'https://api.figma.com/v1';
const headers = { 'X-Figma-Token': token };

async function main() {
  // All main components in the file (published or not)
  const fileRes = await axios.get(`${base}/files/${fileKey}`, { headers });
  const { components = {}, name } = fileRes.data;
  const documentComponents = Object.entries(components).map(([node_id, meta]) => ({
    node_id,
    ...meta,
  }));

  console.log('File:', name);
  console.log('Document components (from GET /v1/files/:key):', documentComponents.length);
  console.log(JSON.stringify({ error: false, status: 200, components: documentComponents }, null, 2));

  // Published library only — often empty until you publish the team library
  const pubRes = await axios.get(`${base}/files/${fileKey}/components`, { headers });
  const published = pubRes.data?.meta?.components ?? [];
  console.log('Published library components (GET /v1/files/:key/components):', published.length);
  if (published.length) {
    console.log(JSON.stringify(published, null, 2));
  }
}

main().catch((err) => {
  const status = err.response?.status;
  const data = err.response?.data;
  console.error(status ? `HTTP ${status}` : err.message, data ?? '');
  process.exit(1);
});