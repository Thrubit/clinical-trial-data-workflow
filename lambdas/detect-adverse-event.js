exports.handler = async (event) => {
  const sample = event.sample || event;
  const biomarkerResult = event.biomarkers || {};

  console.log("Screening for adverse events in sample:", sample.sampleId);

  let severityScore = 0;
  const signals = [];

  if (biomarkerResult.riskScore !== undefined && biomarkerResult.riskScore >= 60) {
    severityScore += 50;
    signals.push("High biomarker risk score: " + biomarkerResult.riskScore);
  }

  if (sample.reportedSymptoms && sample.reportedSymptoms.length > 0) {
    severityScore += sample.reportedSymptoms.length * 10;
    signals.push("Reported symptoms: " + sample.reportedSymptoms.join(", "));
  }

  if (sample.hospitalizationFlag === true) {
    severityScore += 40;
    signals.push("Hospitalization flag set");
  }

  const isAdverseEvent = severityScore >= 50;
  const severity = severityScore >= 80 ? "CRITICAL" : severityScore >= 50 ? "MODERATE" : "LOW";

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Adverse event detection for sample ${sample.sampleId || "N/A"}: severity ${severity}, score ${severityScore}${signals.length > 0 ? `, signals: ${signals.join(" | ")}` : ""}`
      );
      resolve();
    }, 2000);
  });

  return {
    sampleId: sample.sampleId,
    isAdverseEvent,
    severity,
    severityScore,
    signals,
    message: isAdverseEvent
      ? `Adverse event detected — severity: ${severity}`
      : "No adverse event signals identified"
  };
};
