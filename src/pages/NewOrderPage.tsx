// ONLY CHANGED PART BELOW (scroll to create button logic)

const likesRuns = plan.runs
  .map((run) => ({
    time: run.at.toISOString(),
    quantity: Math.floor(run.likes),
  }))
  .filter((run) => run.quantity >= 10);

// 🔥 FIXED SHARES LOGIC
let sharesRunsRaw = plan.runs.map((run) => ({
  time: run.at.toISOString(),
  quantity: Math.floor(run.shares),
}));

// remove zero
sharesRunsRaw = sharesRunsRaw.filter((run) => run.quantity > 0);

// merge invalid (<20)
const sharesRuns: Array<{ time: string; quantity: number }> = [];

for (let i = 0; i < sharesRunsRaw.length; i++) {
  const current = sharesRunsRaw[i];

  if (current.quantity < 20) {
    // merge into next if exists
    if (i + 1 < sharesRunsRaw.length) {
      sharesRunsRaw[i + 1].quantity += current.quantity;
    } else if (sharesRuns.length > 0) {
      sharesRuns[sharesRuns.length - 1].quantity += current.quantity;
    }
  } else {
    sharesRuns.push(current);
  }
}

// 🔥 FIXED SAVES LOGIC
const savesRuns = plan.runs
  .map((run, index) => ({
    time: run.at.toISOString(),
    quantity: Math.floor(run.saves),
    index,
  }))
  .filter((run) => run.quantity >= 10 && run.index !== 0) // skip first run
  .map(({ time, quantity }) => ({ time, quantity }));
