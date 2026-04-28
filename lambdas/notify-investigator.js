exports.handler = async (event) => {
  const sample = event.sample || event;
  const report = event.report || {};
  const adverseEvent = event.adverseEvent || {};

  const investigatorId = sample.investigatorId || "PI-DEFAULT";
  const channel = adverseEvent.severity === "CRITICAL" ? "PHONE + EMAIL" : "EMAIL";

  console.log(
    `Notifying investigator ${investigatorId} for sample ${sample.sampleId || "N/A"} via ${channel}`
  );

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Notification dispatched to investigator ${investigatorId}: sample ${sample.sampleId || "N/A"}, outcome: ${report.overallOutcome || "N/A"}, channel: ${channel}`
      );
      resolve();
    }, 2000);
  });

  return {
    notified: true,
    investigatorId,
    channel,
    sampleId: sample.sampleId,
    reportId: report.reportId || null,
    sentAt: new Date().toISOString(),
    message: `Investigator ${investigatorId} notified successfully via ${channel}`
  };
};
