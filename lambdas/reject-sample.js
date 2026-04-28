exports.handler = async (event) => {
  const sample = event.sample || event;
  const reason = event.reason || "UNKNOWN_REASON";

  console.log(
    `Rejecting sample ${sample.sampleId || "N/A"} — reason: ${reason}`
  );

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Sample rejection recorded: sampleId=${sample.sampleId || "N/A"}, participantId=${sample.participantId || "N/A"}, reason=${reason}`
      );
      resolve();
    }, 2000);
  });

  return {
    rejected: true,
    sampleId: sample.sampleId,
    participantId: sample.participantId,
    trialId: sample.trialId,
    reason,
    rejectedAt: new Date().toISOString(),
    message: `Sample rejected: ${reason}`
  };
};
