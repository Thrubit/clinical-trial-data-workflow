exports.handler = async (event) => {
  const sample = event.sample || event;
  const participant = sample.participant || {};

  console.log("Checking participant eligibility for:", sample.participantId || participant.participantId);

  const exclusionReasons = [];

  if (participant.age !== undefined && participant.age < 18) {
    exclusionReasons.push("Participant is under the minimum age of 18");
  }

  if (participant.hasContraindication) {
    exclusionReasons.push("Participant has a listed contraindication");
  }

  if (participant.currentlyEnrolledInOtherTrial) {
    exclusionReasons.push("Participant is currently enrolled in another trial");
  }

  if (participant.consentSigned === false) {
    exclusionReasons.push("Informed consent has not been signed");
  }

  const isEligible = exclusionReasons.length === 0;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Eligibility check for participant ${sample.participantId || participant.participantId || "N/A"}: ${
          isEligible ? "ELIGIBLE" : "INELIGIBLE"
        }${!isEligible ? ` — reasons: ${exclusionReasons.join("; ")}` : ""}`
      );
      resolve();
    }, 2000);
  });

  return {
    isEligible,
    exclusionReasons,
    participantId: sample.participantId || participant.participantId,
    trialId: sample.trialId,
    message: isEligible
      ? "Participant meets all inclusion criteria"
      : `Participant excluded: ${exclusionReasons.join("; ")}`
  };
};
