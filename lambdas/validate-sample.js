exports.handler = async (event) => {
  const sample = event.sample || event;

  console.log("Validating biological sample:", sample);

  const missingFields = [];
  if (!sample.sampleId) missingFields.push("sampleId");
  if (!sample.participantId) missingFields.push("participantId");
  if (!sample.sampleType) missingFields.push("sampleType");
  if (!sample.collectionDate) missingFields.push("collectionDate");
  if (!sample.trialId) missingFields.push("trialId");

  const isValid = missingFields.length === 0;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Validation result for sample ${sample.sampleId || "N/A"}: ${
          isValid ? "VALID" : "INVALID"
        }${!isValid ? `, missing fields: ${missingFields.join(", ")}` : ""}`
      );
      resolve();
    }, 2000);
  });

  return {
    isValid,
    missingFields,
    message: isValid
      ? "Sample passed validation"
      : `Missing or invalid fields: ${missingFields.join(", ")}`,
    originalSample: sample
  };
};
