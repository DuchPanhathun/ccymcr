# SEO Setup Guide for CCYMCR Website

This guide will help you complete the SEO setup for your CCYMCR (Cambodia Children and Young People Movement for Child Rights) website.

## 🎯 What Has Been Implemented

### 1. On-Page SEO ✅
- ✅ Meta titles and descriptions for all pages
- ✅ Open Graph tags for social media sharing
- ✅ Twitter Card metadata
- ✅ Canonical URLs
- ✅ Structured data (JSON-LD) for NGO organization
- ✅ Semantic HTML with proper heading hierarchy
- ✅ XML sitemap generation
- ✅ Robots.txt file
- ✅ Comprehensive keywords targeting child rights, Cambodia, youth empowerment

### 2. Technical SEO ✅
- ✅ Next.js App Router with automatic SEO optimization
- ✅ Dynamic sitemap at `/sitemap.xml`
- ✅ Dynamic robots.txt at `/robots.txt`
- ✅ Mobile-responsive design
- ✅ Fast loading with Next.js optimization

## 🚀 Required Actions to Complete SEO Setup

### Step 1: Update Environment Variables

Open your `.env` file and update these values:

```env
NEXT_PUBLIC_SITE_URL=https://your-actual-domain.com
NEXT_PUBLIC_GOOGLE_VERIFICATION=your-verification-code
NEXT_PUBLIC_FACEBOOK_APP_ID=your-facebook-app-id
```

**Current Status:** Using placeholder values - UPDATE THESE!

---

### Step 2: Google Search Console Setup 🔴 REQUIRED

**Why:** Google Search Console helps Google discover and index your website, tracks search performance, and identifies issues.

#### Instructions:

1. **Go to Google Search Console**
   - Visit: https://search.google.com/search-console/
   - Sign in with your Google account

2. **Add Your Property**
   - Click "Add Property"
   - Enter your domain: `https://ccymcr.org`
   - Choose verification method

3. **Verify Ownership** (Choose one method):

   **Option A: HTML Tag (Recommended)**
   - Google will give you a meta tag like: `<meta name="google-site-verification" content="ABC123...">`
   - Copy the `content` value (e.g., `ABC123...`)
   - Add it to your `.env`:
     ```
     NEXT_PUBLIC_GOOGLE_VERIFICATION=ABC123...
     ```
   - Redeploy your website
   - Click "Verify" in Google Search Console

   **Option B: HTML File Upload**
   - Download the verification file from Google
   - Place it in your `/public` folder
   - Deploy and verify

4. **Submit Your Sitemap**
   - After verification, go to "Sitemaps" in the left menu
   - Add sitemap URL: `https://ccymcr.org/sitemap.xml`
   - Click "Submit"

5. **Monitor Performance**
   - Check back weekly to see:
     - Search impressions and clicks
     - Coverage issues
     - Mobile usability
     - Core Web Vitals

---

### Step 3: Bing Webmaster Tools (Optional but Recommended)

**Why:** Bing powers 30%+ of search in some regions. Quick to set up.

#### Instructions:

1. Visit: https://www.bing.com/webmasters
2. Sign in with Microsoft account
3. Add your site: `https://ccymcr.org`
4. Verify using Google Search Console (easiest) or meta tag
5. Submit sitemap: `https://ccymcr.org/sitemap.xml`

---

### Step 4: Social Media Integration

#### Facebook/Meta

1. **Create Facebook App** (for better social sharing)
   - Go to: https://developers.facebook.com/
   - Create an app
   - Get your App ID
   - Add to `.env`: `NEXT_PUBLIC_FACEBOOK_APP_ID=your-app-id`

2. **Test Facebook Sharing**
   - Visit: https://developers.facebook.com/tools/debug/
   - Enter your website URL
   - Click "Scrape Again" to refresh
   - Fix any errors shown

3. **Link Your Facebook Page**
   - Update `app/layout.tsx` to add your Facebook page URL
   - Already included: https://www.facebook.com/CCYMCR/

#### Twitter/X

1. **Apply for Twitter Card**
   - Visit: https://cards-dev.twitter.com/validator
   - Enter your URL and test cards
   - Cards should work automatically with our setup

---

### Step 5: Create Open Graph Image 🎨 IMPORTANT

**Why:** When people share your website on social media, this image appears.

**Required Specifications:**
- Size: 1200x630 pixels
- Format: JPG or PNG
- File size: Under 1MB
- Content: CCYMCR logo + tagline + children/youth imagery

#### Instructions:

1. **Create the image** using:
   - Canva (free templates): https://www.canva.com/
   - Photoshop/Figma
   - Hire a designer on Fiverr ($5-20)

2. **Image Content Should Include:**
   - CCYMCR logo
   - Tagline: "Empowering Children and Youth in Cambodia"
   - Background: Children/youth or Cambodia-related imagery
   - Website URL (optional)

3. **Save and Upload:**
   - Save as: `og-image.jpg`
   - Place in: `/public/og-image.jpg`
   - Also create: `logo.png` for `/public/logo.png`

4. **Test Your Image:**
   - Use Facebook Debugger: https://developers.facebook.com/tools/debug/
   - Use Twitter Card Validator: https://cards-dev.twitter.com/validator

---

### Step 6: Google Analytics Setup (Recommended)

**Why:** Track visitors, behavior, and conversions.

#### Instructions:

1. **Create Google Analytics Account**
   - Visit: https://analytics.google.com/
   - Create a new property for your website

2. **Get Measurement ID**
   - You'll receive an ID like: `G-XXXXXXXXXX`

3. **Add to Your Website**
   - Install: `npm install @next/third-parties`
   - Update `app/layout.tsx` to include Google Analytics

4. **Verify Installation**
   - Visit your website
   - Check Google Analytics Real-time reports

---

### Step 7: Schema Markup Enhancements (Optional)

Already implemented basic NGO schema. Consider adding:

#### For Events Page:
```json
{
  "@type": "Event",
  "name": "Event Name",
  "startDate": "2024-01-15",
  "location": {
    "@type": "Place",
    "name": "Location Name",
    "address": "Address"
  }
}
```

#### For Programs:
```json
{
  "@type": "Course",
  "name": "Program Name",
  "description": "Program description",
  "provider": {
    "@type": "Organization",
    "name": "CCYMCR"
  }
}
```

---

### Step 8: Local SEO for Cambodia

#### Google Business Profile

1. **Create Profile** (if you have physical office)
   - Visit: https://www.google.com/business/
   - Add your Cambodia office location
   - Add photos, hours, contact info

2. **Optimize for Local Search**
   - Choose category: "Non-profit organization"
   - Add "Phnom Penh" or specific city
   - Include Khmer language description

#### Add Location Schema

Already implemented in `app/layout.tsx`:
```json
"address": {
  "@type": "PostalAddress",
  "addressCountry": "Cambodia",
  "addressRegion": "Phnom Penh"
}
```

Update with your actual address if needed.

---

## 📊 SEO Monitoring Checklist

### Weekly Tasks:
- [ ] Check Google Search Console for errors
- [ ] Review search performance (impressions, clicks, CTR)
- [ ] Monitor mobile usability issues
- [ ] Check Core Web Vitals

### Monthly Tasks:
- [ ] Review top-performing pages
- [ ] Analyze search queries bringing traffic
- [ ] Update content based on search trends
- [ ] Check backlinks and referring domains
- [ ] Update sitemap if new pages added

### Quarterly Tasks:
- [ ] Comprehensive SEO audit
- [ ] Update meta descriptions for better CTR
- [ ] Refresh old content
- [ ] Build new backlinks
- [ ] Review competitor SEO strategies

---

## 🎯 Keyword Strategy

### Primary Keywords (Already Implemented):
- CCYMCR
- Cambodia children rights
- Child rights Cambodia
- Youth empowerment Cambodia
- Child protection Cambodia
- Cambodia NGO

### Long-tail Keywords to Target:
- "child rights organizations in Cambodia"
- "how to volunteer with children in Cambodia"
- "donate to Cambodia children charity"
- "youth development programs Cambodia"
- "child protection NGO Southeast Asia"

### Content Recommendations:
1. **Blog Posts** (Create `/blog`):
   - "Understanding Child Rights in Cambodia"
   - "How to Support Youth Empowerment in Southeast Asia"
   - "CCYMCR's Impact: 2024 Annual Report"

2. **Case Studies**:
   - Success stories with specific metrics
   - Before/after transformations
   - Community testimonials

3. **Resources Page**:
   - Child rights resources
   - Cambodia development statistics
   - Partner organizations

---

## 🔗 Backlink Building Strategy

### High-Priority Actions:

1. **Directory Submissions:**
   - GuideStar/Candid
   - Idealist.org
   - GlobalGiving
   - NGO directories
   - Cambodia business directories

2. **Partnership Links:**
   - Request links from partner organizations
   - Link exchange with related NGOs
   - UN agencies and UNICEF if applicable

3. **Press Coverage:**
   - Submit press releases to Cambodia media
   - Reach out to development sector journalists
   - Create newsworthy stories

4. **Social Proof:**
   - Wikipedia page (if eligible)
   - Charity Navigator profile
   - Local Cambodia news coverage

---

## ✅ Quick Verification After Setup

1. **Test Sitemap:** Visit `https://your-domain.com/sitemap.xml`
2. **Test Robots.txt:** Visit `https://your-domain.com/robots.txt`
3. **Test Rich Results:** https://search.google.com/test/rich-results
4. **Test Mobile-Friendly:** https://search.google.com/test/mobile-friendly
5. **Test Page Speed:** https://pagespeed.web.dev/
6. **Test Social Cards:** 
   - Facebook: https://developers.facebook.com/tools/debug/
   - Twitter: https://cards-dev.twitter.com/validator
   - LinkedIn: https://www.linkedin.com/post-inspector/

---

## 🚨 Common Issues & Solutions

### Issue: Google not indexing pages
**Solution:** 
- Submit sitemap in Google Search Console
- Use "Request Indexing" for important pages
- Check robots.txt isn't blocking pages

### Issue: Low rankings
**Solution:**
- Build quality backlinks
- Create more content around target keywords
- Improve page load speed
- Add fresh content regularly

### Issue: Social media cards not showing
**Solution:**
- Create and add `/public/og-image.jpg`
- Clear cache using Facebook/Twitter debuggers
- Verify Open Graph tags in page source

---

## 📞 Need Help?

For SEO support:
1. Check Next.js SEO documentation: https://nextjs.org/learn/seo/introduction-to-seo
2. Google Search Central: https://developers.google.com/search
3. Hire an SEO consultant if needed

---

## 🎉 Summary

You now have:
- ✅ Complete on-page SEO
- ✅ Technical SEO foundation
- ✅ Structured data
- ✅ Social media optimization
- ✅ Sitemap and robots.txt

**Next Steps:**
1. Update `.env` with real values
2. Set up Google Search Console (PRIORITY #1)
3. Create and upload Open Graph image
4. Submit sitemap
5. Start monitoring in 2-3 days

**Expected Timeline:**
- Week 1-2: Google discovers and starts indexing
- Week 3-4: Pages appear in search results
- Month 2-3: Rankings improve with content and backlinks
- Month 6+: Established presence in search results

Good luck! 🚀
