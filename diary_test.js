import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const transport = new StreamableHTTPClientTransport(
  new URL('http://localhost:3100/mcp')
);

const client = new Client(
  { name: 'kiri-client', version: '1.0.0' },
  { capabilities: {} }
);

try {
  await client.connect(transport);
  
  const result = await client.callTool('mempalace_diary_write', {
    agent_name: 'kiri',
    entry: 'Validation successful: Dashboard (localhost:3001) and MemPalace MCP (localhost:3100) operational on ' + new Date().toISOString(),
    topic: 'system-validation'
  });
  
  console.log('Diary entry created:', JSON.stringify(result, null, 2));
} catch (e) {
  console.error('Error:', e.message);
} finally {
  await transport.close();
}
