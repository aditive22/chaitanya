import { GSContext, GSStatus, PlainObject } from '@godspeedsystems/core';
import * as fs from 'fs/promises';
import * as path from 'path';

export default async function writeToFile(ctx: GSContext, args: PlainObject) {
  const filePath = ctx.inputs?.data?.body?.args?.path;
  const content = ctx.inputs?.data?.body?.args?.content;
  const lineCount = ctx.inputs?.data?.body?.args?.line_count;

  if (!filePath || typeof filePath !== 'string') {
    return new GSStatus(false, 400, 'File path is required and must be a string.');
  }
  if (content === undefined || typeof content !== 'string') {
    return new GSStatus(false, 400, 'Content is required and must be a string.');
  }
  if (lineCount === undefined || typeof lineCount !== 'number' || lineCount < 0) {
    return new GSStatus(false, 400, 'Line count is required and must be a non-negative number.');
  }

  try {
    const absolutePath = path.resolve(process.cwd(), filePath);
    await fs.mkdir(path.dirname(absolutePath), { recursive: true });
    await fs.writeFile(absolutePath, content, 'utf-8');
    return new GSStatus(true, 200, `File ${filePath} written successfully.`);
  } catch (error: any) {
    return new GSStatus(false, 500, `Failed to write to file ${filePath}: ${error.message}`);
  }
}