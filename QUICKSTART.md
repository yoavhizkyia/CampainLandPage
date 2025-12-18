# Quick Start Guide

## 1️⃣ First Time Setup (5 minutes)

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173/` to see your landing page!

---

## 2️⃣ Customize Your Campaign (15 minutes)

### Step 1: Edit Campaign Configuration

Open `src/config/campaign.ts` and update:

```typescript
export const campaign: CampaignData = {
  // 👇 CHANGE THESE FIRST
  childName: "Sarah", // Child's name
  headline: "Help Sarah Hear the World",
  summary: "A young deaf child needs urgent surgery...",

  goalAmount: 180000, // Campaign goal in ILS
  raisedAmount: 45000, // Update this daily!

  // 👇 CRITICAL: Replace with real payment URLs
  defaultCheckoutUrl: "https://example-payment.co.il/checkout/sarah-campaign",
  // Get this URL from your PayPlus/Tranzila account

  // 👇 Update organization info
  nonprofitName: "Hope for Hearing Foundation",
  nonprofitRegistration: "ע״ר 580-123456",

  // 👇 Update contact details
  contactPhone: "+972-50-123-4567",
  contactWhatsApp: "+972-50-123-4567",
  contactEmail: "info@hopeforhearing.org.il",

  // ... rest of the config
};
```

### Step 2: Add Child's Photo

1. Place photo in `/public` folder as `sarah-photo.jpg`
2. Or update `photoUrl` in `campaign.ts` to match your filename

### Step 3: Update Story Content

In `campaign.ts`, update the `story` field with the real story:

```typescript
story: `Your child's story here.

Use multiple paragraphs for readability.

Include specific details about:
• The medical condition
• The surgery needed
• Timeline
• How funds will be used`,
```

### Step 4: Customize FAQ

In `campaign.ts`, find `export const faqs` and update questions/answers.

---

## 3️⃣ Test Your Campaign (10 minutes)

### Test Locally

1. **Test donation flow:**

   - Select different amounts
   - Try custom amount input
   - Click "Donate Now" (will redirect to your checkout URL)

2. **Test mobile view:**

   - Resize browser to mobile width (375px)
   - Test sticky donate bar (scroll down)
   - Test WhatsApp share button

3. **Test accessibility:**
   - Tab through page with keyboard
   - Check all buttons are reachable
   - Test FAQ accordion

### Test Checklist

- [ ] All text updated from placeholders
- [ ] Photo displays correctly
- [ ] Donation amounts work
- [ ] Custom amount validation works
- [ ] Checkout redirect works
- [ ] WhatsApp share works
- [ ] Copy link button works
- [ ] All contact links work (phone, WhatsApp, email)
- [ ] Sticky bar appears on scroll
- [ ] Mobile responsive (test on real device)

---

## 4️⃣ Add Analytics (5 minutes)

### Google Analytics 4

1. Get your GA4 Measurement ID (G-XXXXXXXXXX)

2. Add to `index.html` before closing `</head>`:

```html
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "G-XXXXXXXXXX");
</script>
```

3. Edit `src/utils/analytics.ts`:

```typescript
export function track(eventName: string, data?: Record<string, unknown>): void {
  // ... existing code ...

  // Add this:
  if (window.gtag) {
    window.gtag("event", eventName, data);
  }
}
```

### Meta Pixel (Optional)

Add Meta Pixel code to `index.html` if you're running Facebook ads.

---

## 5️⃣ Deploy to Production (10 minutes)

### Option A: Vercel (Recommended - Easiest)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts to connect your account
```

### Option B: Netlify

```bash
# Build your site
npm run build

# Drag the `dist` folder to netlify.com drop zone
```

### Option C: Any Static Host

```bash
npm run build
```

Upload contents of `dist/` folder to your hosting provider.

---

## 6️⃣ Daily Maintenance

### Update Raised Amount

1. Open `src/config/campaign.ts`
2. Update:
   ```typescript
   raisedAmount: 50000,  // New amount
   lastUpdated: 'December 19, 2025',  // Today's date
   ```
3. Rebuild and redeploy:
   ```bash
   npm run build
   vercel --prod  # or your deployment method
   ```

### Monitor Analytics

Check Google Analytics for:

- Page views
- Donation clicks
- Share events
- FAQ interactions

---

## 🆘 Troubleshooting

### "Module not found" errors

```bash
npm install
```

### Port already in use

```bash
# Change port in vite.config.ts or kill process on port 5173
```

### TypeScript errors

Make sure all placeholder content is replaced in `campaign.ts`

### Photo not showing

- Check file is in `/public` folder
- Check filename matches `photoUrl` in config
- Try clearing browser cache

### Checkout redirect not working

- Verify checkout URL in `campaign.ts` is correct
- Test URL directly in browser
- Check browser console for errors

---

## 📞 Need Help?

Check these files:

- `README-CAMPAIGN.md` - Full documentation
- `PROJECT-OVERVIEW.md` - Technical overview
- `src/config/campaign.ts` - Main configuration

---

## 🚀 You're Ready!

Your donation landing page is now:

- ✅ Mobile-optimized
- ✅ Accessible
- ✅ Fast loading
- ✅ Conversion-optimized
- ✅ Trust-building
- ✅ Analytics-ready

**Next Steps:**

1. Customize content in `campaign.ts`
2. Add real payment URLs
3. Test thoroughly
4. Deploy to production
5. Share on WhatsApp
6. Monitor and update daily

Good luck with your campaign! 🎯
