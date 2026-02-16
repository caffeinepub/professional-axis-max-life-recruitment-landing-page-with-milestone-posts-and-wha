# Specification

## Summary
**Goal:** Build a high-quality, single-page, professional Axis Max Life recruitment landing page (English-only) featuring milestone “posts” with WhatsApp “Apply Now” CTAs.

**Planned changes:**
- Create a single cohesive landing page with clearly separated sections: hero/introduction, roadmap/milestones, eligibility/audience, and closing CTA using the provided script content as the main copy.
- Implement exactly 5 milestone posts/cards (Onboarding, Activation, AAP, ADM, FBA), each showing milestone name, target amount, timeline, and status where provided, plus a prominent “Apply Now” button.
- Configure each milestone’s “Apply Now” button to open a WhatsApp deep link to +91 88299 21156 with a prefilled message that includes the selected milestone name.
- Add a header/hero logo using a static image asset (placeholder if real logo is not provided) that is responsive and easily replaceable later.
- Apply a coherent, professional visual theme suitable for financial/insurance recruitment with consistent typography, spacing, and styles; avoid blue/purple as dominant colors.
- Add basic SEO metadata (page title + meta description) aligned to the recruitment headline and message.
- Add a footer displaying the WhatsApp number and a secondary WhatsApp link for a general inquiry message.
- Store required generated images under `frontend/public/assets/generated` and reference them directly from the landing page.

**User-visible outcome:** Visitors can read the Axis Max Life recruitment pitch, review a milestone-based path as separate posts, and tap “Apply Now” on any milestone to open WhatsApp with a prefilled, milestone-specific message (plus a general inquiry link in the footer).
