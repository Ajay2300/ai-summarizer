import { summarizeText } from "./llm.js";

let input = "";

process.stdin.setEncoding("utf-8");

process.stdin.on("data", chunk => {
  input += chunk;
});

process.stdin.on("end", async () => {
  input = input.trim();

  if (!input) {
    console.error("❌ No input provided");
    process.exit(1);
  }

  try {
    const result = await summarizeText(input);

    console.log("\n=== SUMMARY ===");
    console.log(result.summary);

    console.log("\n=== KEY POINTS ===");
    result.keyPoints.forEach((p, i) => {
      console.log(`${i + 1}. ${p}`);
    });

    console.log("\n=== SENTIMENT ===");
    console.log(result.sentiment);

  } catch (err) {
    console.error("❌ Error:", err.message);
  }
});

// 👇 IMPORTANT: explicitly resume stdin
process.stdin.resume();