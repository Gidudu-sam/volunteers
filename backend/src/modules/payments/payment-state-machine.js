const transitions = {
  pending: ["verifying", "completed", "failed", "expired"],
  verifying: ["completed", "failed"],
  completed: ["refunded"],
  failed: [],
  expired: [],
  refunded: []
};

function assertValidTransition(currentStatus, nextStatus) {
  if (currentStatus === nextStatus) {
    return;
  }

  const allowed = transitions[currentStatus] ?? [];

  if (!allowed.includes(nextStatus)) {
    throw new Error(`Invalid payment state transition: ${currentStatus} -> ${nextStatus}`);
  }
}

module.exports = { assertValidTransition };
