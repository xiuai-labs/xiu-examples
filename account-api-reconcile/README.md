# Read-Only Account API Balance & Budget Alert

Minimal zero-dependency Node.js 20+ script for finance or DevOps cron jobs using a read-only XiuAI Account API key (`oapi_...`, cannot invoke models).

```bash
export XIUAI_ACCOUNT_API_KEY="__YOUR_XIUAI_ACCOUNT_API_KEY__"
export XIUAI_MIN_BALANCE_USD="100"
node check-balance.mjs
```

Exit code `0` means balance is at or above threshold; exit code `3` indicates low balance so CI/cron can alert Slack, PagerDuty, or email.  
Full Account API reference: https://docs.xiu.ai/en/open-api/
