import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		// E2Eテストはシーケンシャルに実行
		pool: "threads",
		maxWorkers: 1,
		isolate: false,
		// タイムアウトを長めに設定（インタラクティブUIの起動待ち）
		testTimeout: 30000,
		hookTimeout: 15000,
	},
});
