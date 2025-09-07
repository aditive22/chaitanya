import { GSContext, GSStatus, PlainObject } from '@godspeedsystems/core';

export default async function testReadFile(ctx: GSContext, args: PlainObject) {
  const { inputs: { data: { body } } } = ctx;
  const filePath = body.filePath || "readme.md";

  try {
    const result = await ctx.mcp['tool.read_file']({ args: { file: [{ path: filePath }] } });
    console.log('Read File Tool Result:', JSON.stringify(result, null, 2));

    if (result.success) {
      return new GSStatus(true, 200, 'File read test successful', result.data);
    } else {
      return new GSStatus(false, result.code || 500, result.message || 'File read test failed', result.data);
    }
  } catch (error: any) {
    console.error('Error calling read_file tool:', error);
    return new GSStatus(false, 500, `Error calling read_file tool: ${error.message}`);
  }
}