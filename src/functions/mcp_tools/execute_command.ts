import { GSContext, GSStatus, PlainObject } from '@godspeedsystems/core';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as path from 'path';

const execPromise = promisify(exec);

export default async function executeCommand(ctx: GSContext, args: PlainObject) {
  const command = ctx.inputs?.data?.body?.args?.command;
  const cwd = ctx.inputs?.data?.body?.args?.cwd;

  if (!command || typeof command !== 'string') {
    return new GSStatus(false, 400, 'Command is required and must be a string.');
  }

  const options: { cwd?: string } = {};
  if (cwd && typeof cwd === 'string') {
    options.cwd = path.resolve(process.cwd(), cwd);
  }

  try {
    const { stdout, stderr } = await execPromise(command, options);
    if (stderr) {
      return new GSStatus(false, 500, 'Command executed with errors', { stdout, stderr });
    }
    return new GSStatus(true, 200, 'Command executed successfully', { stdout, stderr });
  } catch (error: any) {
    return new GSStatus(false, 500, `Failed to execute command: ${error.message}`);
  }
}