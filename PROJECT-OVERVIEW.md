# Complete File Tree - Emergency Donation Landing Page

## Project Structure

```
vite-project/
├── public/
│   └── (place sarah-photo.jpg here)
│
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── Hero.module.css
│   │   ├── DonationWidget.tsx
│   │   ├── DonationWidget.module.css
│   │   ├── Progress.tsx
│   │   ├── Progress.module.css
│   │   ├── Story.tsx
│   │   ├── Story.module.css
│   │   ├── Trust.tsx
│   │   ├── Trust.module.css
│   │   ├── FAQ.tsx
│   │   ├── FAQ.module.css
│   │   ├── Share.tsx
│   │   ├── Share.module.css
│   │   ├── Footer.tsx
│   │   ├── Footer.module.css
│   │   ├── StickyDonateBar.tsx
│   │   └── StickyDonateBar.module.css
│   │
│   ├── config/
│   │   └── campaign.ts          # Main configuration file - EDIT THIS!
│   │
│   ├── types/
│   │   └── campaign.ts          # TypeScript type definitions
│   │
│   ├── utils/
│   │   ├── utm.ts               # UTM parameter handling
│   │   ├── analytics.ts         # Analytics event tracking
│   │   └── redirectToCheckout.ts # Payment redirect logic
│   │
│   ├── App.tsx                  # Main app component
│   ├── App.css                  # App-level styles
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global CSS reset
│
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── README.md                    # Original Vite README
└── README-CAMPAIGN.md           # Campaign-specific documentation
```

## Key Features Implemented

### ✅ Core Functionality

- [x] Hero section with trust indicators
- [x] Donation widget with preset amounts
- [x] Custom amount input with validation
- [x] Progress bar showing campaign goal
- [x] Story section with optional photo
- [x] Trust & transparency section
- [x] FAQ accordion (accessible)
- [x] Social share (WhatsApp + copy link)
- [x] Contact footer
- [x] Sticky donate bar on scroll

### ✅ Technical Requirements

- [x] React 18 + Vite + TypeScript
- [x] CSS Modules (no Tailwind)
- [x] Mobile-first responsive design
- [x] No card entry (hosted checkout redirect)
- [x] UTM parameter tracking and preservation
- [x] Analytics hooks (ready for GA4/Meta Pixel)
- [x] Fast loading (no heavy dependencies)

### ✅ Accessibility (A11y)

- [x] Semantic HTML
- [x] ARIA labels and roles
- [x] Keyboard navigation
- [x] Focus-visible indicators
- [x] Screen reader support
- [x] High contrast mode support
- [x] Reduced motion support

### ✅ UX/Conversion Features

- [x] Above-the-fold CTA
- [x] Amount selection highlights
- [x] Dynamic CTA text (shows selected amount)
- [x] Inline validation with error messages
- [x] Smooth scroll to donation form
- [x] Sticky mobile donate bar
- [x] WhatsApp-optimized sharing
- [x] UTM-preserved sharing links

### ✅ Trust & Transparency

- [x] Non-profit registration displayed
- [x] Clear fund usage policy
- [x] Excess funds policy
- [x] Surgery impossibility policy
- [x] Photo consent notice
- [x] Bank transfer information
- [x] Tax deductibility info
- [x] Contact information prominent

## Quick Start Commands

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

## Configuration Priority List

1. **Edit `src/config/campaign.ts`**

   - Update all campaign details
   - Replace checkout URLs with real ones
   - Update contact information
   - Update raised amount (daily)

2. **Add photo to `/public/sarah-photo.jpg`**

3. **Integrate analytics** (edit `src/utils/analytics.ts`)

4. **Test end-to-end donation flow**

5. **Deploy and monitor**

## Analytics Events Tracked

- `page_view` - Initial page load
- `donation_amount_selected` - User selects amount
- `donation_donate_clicked` - User clicks donate button
- `donation_checkout_redirected` - Redirect to payment
- `share` - User shares campaign (WhatsApp/copy link)
- `faq_interaction` - User opens/closes FAQ item

## Payment Flow

```
User selects amount
  ↓
Clicks "Donate Now"
  ↓
Analytics tracked
  ↓
UTM params appended
  ↓
Redirect to PayPlus/Tranzila hosted checkout
  ↓
User completes payment on provider's secure page
```

## Mobile Features

- Touch-optimized buttons (48x48px minimum)
- Sticky bottom donate bar (appears on scroll)
- WhatsApp native share
- Optimized images
- Reduced data usage
- Fast 3G performance

## Browser Compatibility

- ✅ Chrome/Edge (last 2 versions)
- ✅ Firefox (last 2 versions)
- ✅ Safari 13+
- ✅ iOS Safari 13+
- ✅ Chrome for Android

## Performance Targets

- Lighthouse Performance: > 90
- Lighthouse Accessibility: > 95
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Total Bundle Size: < 200KB

## Production Checklist

Before going live:

1. [ ] Update all placeholder content in `campaign.ts`
2. [ ] Add real payment provider URLs
3. [ ] Add child's photo
4. [ ] Test donation flow with real URLs
5. [ ] Integrate analytics (GA4, Meta Pixel)
6. [ ] Test on iOS Safari and Chrome Android
7. [ ] Test WhatsApp sharing
8. [ ] Verify all contact links work
9. [ ] Run Lighthouse audit
10. [ ] Test with screen reader
11. [ ] Check keyboard navigation
12. [ ] Verify on slow connection
13. [ ] Deploy to production
14. [ ] Monitor analytics and errors

## Support & Maintenance

- **Daily**: Update raised amount in `campaign.ts`
- **Weekly**: Check analytics for issues
- **As needed**: Update story/FAQ based on donor questions

---

Built with React + Vite + TypeScript
Optimized for trust, conversion, and accessibility
Ready for production deployment
