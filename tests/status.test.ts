import test from "node:test";
import assert from "node:assert/strict";
import { clearStatus, showStatus, STATUS_ID } from "../extensions/pi-awake/status.js";

function createContext() {
	let lastStatus: string | undefined;

	return {
		ctx: {
			ui: {
				theme: {
					fg: (_tone: string, text: string) => text,
				},
				setStatus: (id: string, value: string | undefined) => {
					assert.equal(id, STATUS_ID);
					lastStatus = value;
				},
			},
		} as any,
		getStatus: () => lastStatus,
	};
}

test("showStatus renders the icon and label", () => {
	const { ctx, getStatus } = createContext();

	showStatus(ctx, "success", "awake");

	assert.equal(getStatus(), "⛔︎ awake");
});

test("clearStatus removes the footer status", () => {
	const { ctx, getStatus } = createContext();

	showStatus(ctx, "warning", "stopped");
	clearStatus(ctx);

	assert.equal(getStatus(), undefined);
});
