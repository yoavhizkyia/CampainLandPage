# Syncing Raised Amount - Implementation Guide

## Current Method: Manual Update ✏️

**Location**: `src/config/campaign.ts`

```typescript
raisedAmount: 45000,  // ← Edit this number
lastUpdated: '18 בדצמבר 2025',  // ← Update date
```

**Steps**:

1. Check your payment provider dashboard
2. Calculate total donations
3. Update `raisedAmount` in config
4. Update `lastUpdated` date
5. Rebuild and deploy: `npm run build && vercel`

**Pros**: Simple, no API keys needed, full control
**Cons**: Manual work, can forget to update

---

## Automated Methods

### Option 1: Payment Provider API 🔄 (Recommended)

Most Israeli payment providers offer APIs to query transaction totals.

#### PayPlus Integration

```typescript
// src/utils/fetchDonationTotal.ts
export async function fetchDonationTotal(): Promise<DonationStats | null> {
  try {
    const response = await fetch(
      "https://restapidev.payplus.co.il/api/v1.0/PaymentPages/stats",
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_PAYPLUS_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    return {
      totalRaised: data.total_amount,
      donationCount: data.transaction_count,
      lastUpdated: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Failed to fetch from PayPlus:", error);
    return null;
  }
}
```

**Setup Steps**:

1. Get API credentials from PayPlus dashboard
2. Add to `.env.local`:
   ```
   VITE_PAYPLUS_API_KEY=your_api_key_here
   ```
3. Enable CORS or use backend proxy
4. The hook will auto-fetch every 5 minutes

#### Tranzila Integration

```typescript
export async function fetchDonationTotal(): Promise<DonationStats | null> {
  try {
    const response = await fetch(
      "https://direct.tranzila.com/your_terminal/api/totals",
      {
        method: "POST",
        body: new URLSearchParams({
          supplier: "your_terminal_name",
          currency: "1", // ILS
          TranzilaPW: import.meta.env.VITE_TRANZILA_PASSWORD,
        }),
      }
    );

    const data = await response.json();

    return {
      totalRaised: parseFloat(data.sum),
      donationCount: parseInt(data.count),
      lastUpdated: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Failed to fetch from Tranzila:", error);
    return null;
  }
}
```

---

### Option 2: Backend Proxy API 🖥️ (Most Secure)

Create a simple backend that queries your payment provider and exposes a public endpoint.

#### Backend Setup (Node.js Example)

```javascript
// backend/api/donation-stats.js
import fetch from "node-fetch";

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");

  try {
    // Query your payment provider
    const response = await fetch("PAYMENT_PROVIDER_API_URL", {
      headers: {
        Authorization: `Bearer ${process.env.PAYPLUS_API_KEY}`,
      },
    });

    const data = await response.json();

    // Return sanitized data
    res.json({
      totalRaised: data.total_amount,
      donationCount: data.transaction_count,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch stats" });
  }
}
```

#### Frontend Integration

```typescript
// src/utils/fetchDonationTotal.ts
export async function fetchDonationTotal(): Promise<DonationStats | null> {
  const response = await fetch(
    "https://your-backend.vercel.app/api/donation-stats"
  );
  const data = await response.json();
  return data;
}
```

**Pros**:

- Secure (API keys not exposed)
- Can add custom logic
- Cache results

---

### Option 3: Google Sheets Integration 📊 (Simple Alternative)

If you don't have API access, manually update a Google Sheet and fetch from there.

```typescript
export async function fetchDonationTotal(): Promise<DonationStats | null> {
  // Make sheet public or use Google Sheets API
  const SHEET_ID = "your_google_sheet_id";
  const response = await fetch(
    `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=Stats`
  );

  const text = await response.text();
  // Parse Google's JSONP response
  const json = JSON.parse(text.substring(47, text.length - 2));

  return {
    totalRaised: json.table.rows[0].c[0].v,
    donationCount: json.table.rows[0].c[1].v,
    lastUpdated: json.table.rows[0].c[2].v,
  };
}
```

---

### Option 4: Webhook Updates 🔔

Set up payment provider webhooks to update a database when donations come in.

```javascript
// backend/api/donation-webhook.js
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  // Verify webhook signature
  const signature = req.headers["x-payplus-signature"];
  // ... verify signature ...

  // Update database
  const { amount } = req.body;
  await updateDonationTotal(amount);

  res.json({ received: true });
}
```

---

## Implementation Steps

### Quick Setup (Using the hook I created):

1. **Choose your method** and implement `fetchDonationTotal()` in `src/utils/fetchDonationTotal.ts`

2. **Update Progress component** to use live data:

```typescript
// src/components/Progress.tsx
import { useDonationStats } from "../hooks/useDonationStats";

export const Progress: React.FC<ProgressProps> = ({ campaign }) => {
  const { raisedAmount, isLive } = useDonationStats(campaign.raisedAmount);

  const percentage = Math.min(
    Math.round((raisedAmount / campaign.goalAmount) * 100),
    100
  );

  // ... rest of component uses 'raisedAmount' variable
};
```

3. **Add loading state** (optional):

```typescript
const { raisedAmount, isLoading, isLive } = useDonationStats(
  campaign.raisedAmount
);

{
  isLive && <span className={styles.liveBadge}>🔴 חי</span>;
}
```

---

## Recommended Approach

**For Production**:

1. ✅ Create a simple backend API (Vercel/Netlify Functions)
2. ✅ Backend queries payment provider API with secure credentials
3. ✅ Cache results for 5-10 minutes
4. ✅ Frontend fetches from your backend
5. ✅ Falls back to config value if API fails

**For Testing/MVP**:

1. ✅ Keep manual updates
2. ✅ Update once per day
3. ✅ Simple and reliable

---

## Security Notes ⚠️

- **NEVER** expose payment API keys in frontend code
- **ALWAYS** use backend proxy for sensitive APIs
- **VALIDATE** webhook signatures
- **RATE LIMIT** your backend endpoints
- **CACHE** results to reduce API calls

---

## Testing

```bash
# Test the fetch function
npm run dev

# Open browser console
# The hook will try to fetch and fallback to config value
```

---

## Which Method Should You Use?

| Method        | Difficulty    | Security      | Best For             |
| ------------- | ------------- | ------------- | -------------------- |
| Manual Update | ⭐ Easy       | ✅ Secure     | Small campaigns, MVP |
| Backend API   | ⭐⭐⭐ Medium | ✅ Secure     | Production apps      |
| Google Sheets | ⭐⭐ Medium   | ⚠️ OK         | No backend available |
| Direct API    | ⭐⭐ Medium   | ❌ Not Secure | Testing only         |

**My Recommendation**: Start with manual updates, then upgrade to backend API once you have consistent traffic.

---

Need help implementing any of these? Let me know which payment provider you're using!
