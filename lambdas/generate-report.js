exports.handler = async (event) => {
  const sample = event.sample || event;
  const eligibility = event.eligibility || {};
  const biomarkers = event.biomarkers || {};
  const adverseEvent = event.adverseEvent || {};

  console.log("Generating clinical report for sample:", sample.sampleId);

  const reportId = `RPT-${sample.sampleId || "UNKNOWN"}-${Date.now()}`;
  const generatedAt = new Date().toISOString();

  const report = {
    reportId,
    trialId: sample.trialId,
    participantId: sample.participantId,
    sampleId: sample.sampleId,
    sampleType: sample.sampleType,
    collectionDate: sample.collectionDate,
    generatedAt,
    eligibilityStatus: eligibility.isEligible ? "ELIGIBLE" : "INELIGIBLE",
    biomarkerSummary: {
      hasAnomalies: biomarkers.hasAnomalies || false,
      anomalies: biomarkers.anomalies || [],
      riskScore: biomarkers.riskScore || 0
    },
    adverseEventStatus: adverseEvent.isAdverseEvent
      ? `ADVERSE EVENT — ${adverseEvent.severity}`
      : "NONE",
    overallOutcome: adverseEvent.isAdverseEvent ? "ESCALATE" : biomarkers.hasAnomalies ? "REVIEW" : "PASS"
  };

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Clinical report generated: ${reportId} for sample ${sample.sampleId || "N/A"} — outcome: ${report.overallOutcome}`
      );
      resolve();
    }, 2000);
  });

  return {
    success: true,
    reportId,
    overallOutcome: report.overallOutcome,
    report
  };
};
