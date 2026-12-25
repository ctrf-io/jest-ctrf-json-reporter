// Each test file records the worker it runs in, independently of the reporter.
module.exports = (file) =>
	require("node:fs").appendFileSync(
		`${process.env.CTRF_NATIVE_OUTPUT}.workers`,
		`${JSON.stringify({ file, worker: process.env.JEST_WORKER_ID })}\n`,
	);
