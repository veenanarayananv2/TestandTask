let testResults = ["pass", "pass", "fail", "pass", "skip", "pass", "fail", "pass"]
let i = 0
let passed = 0;
let failed = 0;
let skipped = 0;
let passrate = 0


for (i = 0; i < testResults.length; i++) {
    if (testResults[i] == "pass") {
        passed += 1;

    }

    else if (testResults[i] == "fail")
        failed += 1;

    else if (testResults[i] == "skip")
        skipped += 1;
}


console.log("Passed = " + passed);
console.log("Failed = " + failed);
console.log("Skipped = " + skipped);
console.log("Passed Rate =" + (passed / testResults.length) * 100);

if (failed == 0) console.log("Verdict: Ready for release")
else if (failed <= 2) console.log("Verdict: Review before release")
else if (failed > 2) console.log("Verdict: Block the release")

