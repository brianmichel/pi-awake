import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";
import { createSleepInhibitor } from "./platform.js";
import { clearStatus, showStatus } from "./status.js";

export default function (pi: ExtensionAPI) {
	let activeAgents = 0;
	let lastContext: ExtensionContext | null = null;
	const inhibitor = createSleepInhibitor(process.platform);

	function sync(ctx: ExtensionContext) {
		lastContext = ctx;

		if (activeAgents <= 0) {
			inhibitor.stop();
			clearStatus(ctx);
			return;
		}

		if (!inhibitor.supported) {
			inhibitor.stop();
			showStatus(ctx, "warning", "unsupported");
			return;
		}

		if (inhibitor.isRunning()) {
			showStatus(ctx, "success", "awake");
			return;
		}

		inhibitor.start({
			onStart: () => {
				if (lastContext) showStatus(lastContext, "success", "awake");
			},
			onError: () => {
				if (lastContext) showStatus(lastContext, "warning", "start failed");
			},
			onExit: (signal: NodeJS.Signals | null) => {
				const wasActive = activeAgents > 0;
				if (!lastContext) return;
				if (!wasActive || signal === "SIGTERM") {
					clearStatus(lastContext);
					return;
				}
				showStatus(lastContext, "warning", "stopped");
				sync(lastContext);
			},
		});
	}

	pi.on("session_start", async (_event, ctx) => {
		activeAgents = 0;
		sync(ctx);
	});

	pi.on("agent_start", async (_event, ctx) => {
		activeAgents += 1;
		sync(ctx);
	});

	pi.on("agent_end", async (_event, ctx) => {
		activeAgents = Math.max(0, activeAgents - 1);
		sync(ctx);
	});

	pi.on("session_shutdown", async () => {
		activeAgents = 0;
		inhibitor.stop();
	});
}
