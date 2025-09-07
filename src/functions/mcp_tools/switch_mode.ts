import { GSContext, GSStatus, PlainObject } from '@godspeedsystems/core';

export default async function switchMode(ctx: GSContext, args: PlainObject) {
  const modeSlug = ctx.inputs?.data?.body?.args?.mode_slug;
  const reason = ctx.inputs?.data?.body?.args?.reason || 'No reason provided.';

  if (!modeSlug || typeof modeSlug !== 'string') {
    return new GSStatus(false, 400, 'Mode slug is required and must be a string.');
  }

  // In a real Godspeed application, switching modes would involve
  // interacting with the Godspeed core or a specific plugin that
  // manages the operational mode of the application or agent.
  // For this example, we'll simulate the action and return a success.
  // The actual mode switch would be handled by the MCP server's client.

  console.log(`[MCP Tool] Request to switch to mode: ${modeSlug} with reason: ${reason}`);

  return new GSStatus(true, 200, `Requested to switch to mode: ${modeSlug}`);
}