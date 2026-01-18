function analyze() {
  const code = document.getElementById("codeInput").value;

  let lines = code.split("\n");
  let stack = [];
  let maxDepth = 0;
  let hasLog = false;

  for (let line of lines) {
    line = line.trim();

    if (line.startsWith("for") || line.startsWith("while")) {
      stack.push("loop");

      if (line.includes("/2") || line.includes(">>") || line.includes("log")) {
        hasLog = true;
      }

      maxDepth = Math.max(maxDepth, stack.length);
    }

    if (line.includes("}")) {
      stack.pop();
    }
  }

  let complexity = calculateComplexity(maxDepth, hasLog);
  displayResult(complexity, maxDepth, hasLog);
}
function calculateComplexity(depth, hasLog) {
  if (depth === 0) return "O(1)";
  if (hasLog && depth === 1) return "O(log n)";
  if (depth === 1) return "O(n)";
  return `O(n^${depth})`;
}
function displayResult(complexity, depth, hasLog) {
  document.getElementById("complexity").innerText = complexity;

  let explanation = `Detected ${depth} nested loop(s).`;
  if (hasLog) explanation += " Loop reduces input size logarithmically.";

  document.getElementById("explanation").innerText = explanation;
}
