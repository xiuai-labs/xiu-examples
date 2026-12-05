export function evaluateBalance(payload, thresholdUsd) {
  const balance = Number(payload?.balance_usd ?? payload?.data?.balance_usd ?? payload?.balance ?? NaN);
  if (!Number.isFinite(balance)) {
    return { ok: false, reason: "missing_numeric_balance" };
  }
  return {
    ok: balance >= thresholdUsd,
    balanceUsd: balance,
    thresholdUsd,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const token = process.env.XIUAI_ACCOUNT_API_KEY;
  const baseUrl = (process.env.XIUAI_ACCOUNT_API_BASE || "https://api.xiu.ai").replace(/\/$/, "");
  const minBalanceUsd = Number(process.env.XIUAI_MIN_BALANCE_USD || "50");

  if (!token) {
    console.error("Set XIUAI_ACCOUNT_API_KEY (read-only Account API key) before running.");
    process.exit(1);
  }
  const res = await fetch(`${baseUrl}/v1/account/balance`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    console.error(`Account API returned HTTP ${res.status}`);
    process.exit(2);
  }
  const data = await res.json();
  const verdict = evaluateBalance(data, minBalanceUsd);
  console.log(JSON.stringify(verdict, null, 2));
  if (!verdict.ok) {
    process.exit(3);
  }
}
