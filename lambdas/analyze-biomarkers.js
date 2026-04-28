exports.handler = async (event) => {
  const sample = event.sample || event;
  const biomarkers = sample.biomarkers || {};

  console.log("Analyzing biomarkers for sample:", sample.sampleId);

  const anomalies = [];
  let riskScore = 0;

  if (biomarkers.proteinLevel !== undefined) {
    if (biomarkers.proteinLevel > 200) {
      anomalies.push("Elevated protein level: " + biomarkers.proteinLevel);
      riskScore += 30;
    }
  }

  if (biomarkers.cellCount !== undefined) {
    if (biomarkers.cellCount < 1000) {
      anomalies.push("Low cell count: " + biomarkers.cellCount);
      riskScore += 25;
    }
  }

  if (biomarkers.pH !== undefined) {
    if (biomarkers.pH < 6.8 || biomarkers.pH > 7.6) {
      anomalies.push("Abnormal pH: " + biomarkers.pH);
      riskScore += 20;
    }
  }

  if (biomarkers.geneExpressionVariance !== undefined && biomarkers.geneExpressionVariance > 0.85) {
    anomalies.push("High gene expression variance: " + biomarkers.geneExpressionVariance);
    riskScore += 40;
  }

  const hasAnomalies = anomalies.length > 0;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Biomarker analysis for sample ${sample.sampleId || "N/A"}: risk score ${riskScore}, anomalies detected: ${anomalies.length > 0 ? anomalies.join(" | ") : "none"}`
      );
      resolve();
    }, 2000);
  });

  return {
    sampleId: sample.sampleId,
    hasAnomalies,
    anomalies,
    riskScore,
    message: hasAnomalies
      ? `Anomalies detected: ${anomalies.join("; ")}`
      : "All biomarkers within normal range"
  };
};
