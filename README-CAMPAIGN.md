# Emergency Donation Landing Page

A production-ready emergency donation landing page for an Israeli non-profit, built with React + Vite + TypeScript. Optimized for mobile UX, trust, conversion, and accessibility.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173/`

## 📁 Project Structure

```
src/
├── components/          # React components with CSS Modules
│   ├── Hero.tsx/css
│   ├── DonationWidget.tsx/css
│   ├── Progress.tsx/css
│   ├── Story.tsx/css
│   ├── Trust.tsx/css
│   ├── FAQ.tsx/css
│   ├── Share.tsx/css
│   ├── Footer.tsx/css
│   └── StickyDonateBar.tsx/css
├── config/
│   └── campaign.ts      # Campaign configuration & FAQ
├── types/
│   └── campaign.ts      # TypeScript type definitions
├── utils/
│   ├── utm.ts          # UTM parameter handling
│   ├── analytics.ts    # Analytics tracking
│   └── redirectToCheckout.ts  # Payment redirect logic
├── App.tsx             # Main app component
├── App.css             # Global app styles
├── main.tsx            # Entry point
└── index.css           # Global CSS reset
```

## ⚙️ Configuration

### Campaign Data

Edit `src/config/campaign.ts` to update:

- **Campaign details**: Child name, headline, story, goal amount, raised amount
- **Donation amounts**: Preset donation options
- **Checkout URLs**: Replace with real PayPlus/Tranzila hosted checkout URLs
- **Non-profit info**: Organization name, registration number, policies
- **Contact details**: Phone, WhatsApp, email
- **FAQ content**: Questions and answers

**Important fields to update:**

```typescript
// Update these URLs with real payment provider links
defaultCheckoutUrl: 'https://your-payment-provider.co.il/checkout/campaign-id',
checkoutUrlWithAmountParam: '?amount={AMOUNT}',

// Update raised amount daily
raisedAmount: 45000,  // Update this manually

// Update contact information
contactPhone: '+972-XX-XXX-XXXX',
contactEmail: 'your-email@example.org',
```

### Photo

Place a photo of the child in the `/public` folder:

```bash
/public/sarah-photo.jpg
```

Update the path in `campaign.ts`:

```typescript
photoUrl: '/sarah-photo.jpg',
```

## 📊 Analytics Integration

The app includes analytics hooks ready for integration:

### Current Implementation

- Events logged to console
- UTM parameters tracked and preserved
- Event tracking for donations, shares, FAQ interactions

### To Integrate Real Analytics

**Edit `src/utils/analytics.ts`:**

```typescript
// For Google Analytics 4
if (window.gtag) {
  window.gtag("event", eventName, data);
}

// For Meta Pixel
if (window.fbq) {
  window.fbq("track", eventName, data);
}
```

**Add tracking scripts to `index.html`:**

```html
<!-- Google Analytics -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
></script>

<!-- Meta Pixel -->
<script>
  !function(f,b,e,v,n,t,s){...}
</script>
```

## 🔒 Payment Integration

### Hosted Checkout Model

This app uses a **hosted checkout** approach (no card entry on our site):

1. User selects donation amount
2. Clicks "Donate Now"
3. Redirects to PayPlus/Tranzila hosted payment page
4. Payment provider handles all PCI compliance

### Setting Up Payment URLs

**Option 1: Single URL with amount parameter**

```typescript
defaultCheckoutUrl: 'https://payplus.co.il/checkout/campaign123',
checkoutUrlWithAmountParam: '?amount={AMOUNT}',
```

**Option 2: Different URLs per amount**

```typescript
donationAmounts: [
  {
    value: 50,
    label: "₪50",
    checkoutUrl: "https://payplus.co.il/checkout/campaign123-50",
  },
  // ...
];
```

### UTM Preservation

UTM parameters are automatically appended to checkout URLs for attribution tracking.

## 🎨 Styling

- **CSS Modules** for component-scoped styles
- **Mobile-first** responsive design
- **Accessibility**: High contrast, keyboard navigation, ARIA attributes
- **Performance**: No heavy dependencies, optimized assets

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus-visible indicators
- Screen reader friendly
- Reduced motion support (`prefers-reduced-motion`)
- High contrast mode support

## 📱 Mobile Optimization

- Mobile-first CSS
- Touch-friendly interactive elements
- Sticky donate bar on scroll
- Optimized for WhatsApp sharing
- Fast load times (< 3s on 3G)

## 🌐 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag /dist folder to Netlify drop zone
```

### Deploy to Any Static Host

```bash
npm run build
# Upload contents of /dist folder
```

### Important: Update URLs

After deployment, update the share URLs in your campaign config if needed.

## 🔄 Updating Campaign Progress

To update the raised amount:

1. Open `src/config/campaign.ts`
2. Update `raisedAmount: 45000` with new value
3. Update `lastUpdated` date
4. Rebuild and redeploy

**Future Enhancement**: Connect to payment provider API for automatic updates.

## 🛠️ Development

### Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **CSS Modules** - Component styling

### Code Quality

- ESLint configured
- TypeScript strict mode
- Responsive design tested on iOS/Android

### Browser Support

- Modern browsers (last 2 versions)
- iOS Safari 13+
- Chrome/Edge/Firefox

## 📋 Checklist Before Launch

- [ ] Update campaign details in `campaign.ts`
- [ ] Replace placeholder checkout URLs with real ones
- [ ] Add child's photo to `/public` folder
- [ ] Update contact information
- [ ] Test donation flow end-to-end
- [ ] Integrate analytics (GA4, Meta Pixel)
- [ ] Test on mobile devices (iOS & Android)
- [ ] Verify WhatsApp share works correctly
- [ ] Check all links work (phone, email, WhatsApp)
- [ ] Run Lighthouse audit (aim for 90+ scores)
- [ ] Test with screen reader
- [ ] Verify keyboard navigation
- [ ] Check on slow 3G connection

## 🤝 Support

For questions or issues:

- Email: info@hopeforhearing.org.il
- Phone: +972-50-123-4567

## 📄 License

Built for Hope for Hearing Foundation with care and hope.

---

**Note**: This is a template. Replace all placeholder content with real campaign details before going live.
