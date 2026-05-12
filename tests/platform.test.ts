import test from "node:test";
import assert from "node:assert/strict";
import { createSleepInhibitor } from "../extensions/pi-awake/platform.js";

test("createSleepInhibitor returns an unsupported inhibitor on linux", () => {
	const inhibitor = createSleepInhibitor("linux");

	assert.equal(inhibitor.supported, false);
	assert.equal(inhibitor.isRunning(), false);
	assert.doesNotThrow(() => inhibitor.start({ onStart() {}, onError() {}, onExit() {} }));
	assert.doesNotThrow(() => inhibitor.stop());
});

test("createSleepInhibitor returns a supported inhibitor on macOS", () => {
	const inhibitor = createSleepInhibitor("darwin");

	assert.equal(inhibitor.supported, true);
	assert.equal(inhibitor.isRunning(), false);
});
