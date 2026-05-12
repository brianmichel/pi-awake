import type { ExtensionContext } from "@earendil-works/pi-coding-agent";
import type { StatusTone } from "./types.js";

export const STATUS_ID = "pi-awake";
const STATUS_ICON = "⛔︎";

export function showStatus(ctx: ExtensionContext, tone: StatusTone, text: string) {
	ctx.ui.setStatus(STATUS_ID, `${ctx.ui.theme.fg(tone, STATUS_ICON)} ${ctx.ui.theme.fg("dim", text)}`);
}

export function clearStatus(ctx: ExtensionContext) {
	ctx.ui.setStatus(STATUS_ID, undefined);
}
