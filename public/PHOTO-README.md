# Photo Placeholder

This folder should contain the child's photo.

## Required File

Place your photo here as: **`sarah-photo.jpg`**

## Photo Guidelines

### Technical Requirements

- **Format**: JPG or PNG
- **Size**: Max 500KB (for fast loading)
- **Dimensions**: Recommended 800x600px or similar
- **Aspect ratio**: 4:3 or 16:9 works best

### Content Guidelines

- **Consent**: Ensure parents have given written consent
- **Privacy**: Avoid showing full face if parents prefer
- **Quality**: Clear, well-lit, appropriate photo
- **Context**: Photo that shows the child in a positive, dignified way

## Optimization Tips

### Compress Your Image

Before uploading, compress the image to reduce file size:

**Online Tools:**

- TinyPNG: https://tinypng.com/
- Squoosh: https://squoosh.app/
- ImageOptim (Mac): https://imageoptim.com/

**Target size**: Under 200KB for fast mobile loading

### Alternative Filenames

If you use a different filename, update `src/config/campaign.ts`:

```typescript
photoUrl: '/your-photo-name.jpg',
```

## No Photo Option

If you prefer not to show a photo:

In `src/config/campaign.ts`, set:

```typescript
photoUrl: undefined,  // or remove this line entirely
```

The page will work perfectly without a photo - the story section will simply show text only.

## Testing

After adding your photo:

1. Start dev server: `npm run dev`
2. Check photo displays correctly
3. Test on mobile device
4. Verify load time is fast

## Sample Photo Location

```
/public/
  └── sarah-photo.jpg  ← Place your photo here
```

---

**Privacy Notice**: Always respect the child and family's privacy. Use only photos that have been explicitly approved for public sharing, and include the consent notice on the page (already configured in the app).
