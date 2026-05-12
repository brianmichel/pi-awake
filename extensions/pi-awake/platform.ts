import { spawn, type ChildProcess } from "node:child_process";

const CAFFEINATE_ARGS = ["-d", "-i", "-m", "-s"] as const;

export interface SleepInhibitor {
	readonly supported: boolean;
	isRunning(): boolean;
	start(handlers: { onStart: () => void; onError: () => void; onExit: (signal: NodeJS.Signals | null) => void }): void;
	stop(): void;
}

class DarwinSleepInhibitor implements SleepInhibitor {
	private child: ChildProcess | null = null;

	readonly supported = true;

	isRunning(): boolean {
		return this.child !== null;
	}

	start(handlers: { onStart: () => void; onError: () => void; onExit: (signal: NodeJS.Signals | null) => void }) {
		if (this.child) return;

		const child = spawn("caffeinate", [...CAFFEINATE_ARGS], { stdio: "ignore" });
		this.child = child;

		child.once("spawn", handlers.onStart);
		child.once("error", () => {
			this.child = null;
			handlers.onError();
		});
		child.once("exit", (_code, signal) => {
			this.child = null;
			handlers.onExit(signal);
		});
	}

	stop() {
		if (!this.child) return;
		this.child.removeAllListeners();
		this.child.kill("SIGTERM");
		this.child = null;
	}
}

class UnsupportedSleepInhibitor implements SleepInhibitor {
	readonly supported = false;

	isRunning(): boolean {
		return false;
	}

	start() {}

	stop() {}
}

export function createSleepInhibitor(platform: NodeJS.Platform): SleepInhibitor {
	if (platform === "darwin") return new DarwinSleepInhibitor();
	return new UnsupportedSleepInhibitor();
}
