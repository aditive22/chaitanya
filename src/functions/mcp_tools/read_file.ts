import { GSContext, GSStatus, PlainObject } from '@godspeedsystems/core';
import * as fs from 'fs/promises';
import * as path from 'path';

export default async function readFile(ctx: GSContext, args: PlainObject) {
  const files = ctx.inputs?.data?.body?.args?.file;

  if (!Array.isArray(files) || files.length === 0) {
    return new GSStatus(false, 400, 'Invalid or empty file array provided.');
  }

  const results: { path: string; content: string; lines: number }[] = [];
  const errors: string[] = [];

  for (const file of files) {
    const filePath = file.path;
    if (!filePath || typeof filePath !== 'string') {
      errors.push(`Invalid file path provided for one of the files.`);
      continue;
    }

    try {
      const absolutePath = path.resolve(process.cwd(), filePath);
      const content = await fs.readFile(absolutePath, 'utf-8');
      const lines = content.split('\n').length;
      results.push({ path: filePath, content, lines });
    } catch (error: any) {
      errors.push(`Failed to read file ${filePath}: ${error.message}`);
    }
  }

  if (errors.length > 0) {
    return new GSStatus(false, 500, 'Errors occurred while reading files', { errors, results });
  }

  return new GSStatus(true, 200, 'Files read successfully', { files: results });
}