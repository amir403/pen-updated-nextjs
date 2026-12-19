# PEN website content provenance

Source collection: 13 October 2026.

- Design reference: https://www.tcf.org.pk/ (navigation, photographic hero, impact strip, models, schools, education, participation and story sections). This build adapts the reference to PEN branding rather than reproducing TCF branding or claims.
- Main content and photos: https://pen.org.pk/
- About and timeline: https://pen.org.pk/about-us/
- CEO: https://pen.org.pk/ceo-message/
- Directors: https://pen.org.pk/founders/
- Values: https://pen.org.pk/core-values/
- FAQs: https://pen.org.pk/faq/
- Schools: https://pen.org.pk/explore-our-schools/ (268 individual school records extracted; the source directory headline says 507, whereas the homepage counter data says 530. Homepage figures are labelled as published figures.)
- Homepage HTML counters (13 October 2026): 530 schools, 90,301 students, 27 districts. Replaced in December 2026; see "Approved website content" below.
- Resources: https://pen.org.pk/publications/, https://pen.org.pk/pen-activity-books/, https://pen.org.pk/corporate-information/
- Story/article sources match each article slug under https://pen.org.pk/. Display copy is a concise paraphrase, with a link to the original article.
- Learning portal: https://pen.org.pk/pen-academy/, https://penacademy.pk/
- Donation amounts and bank details: https://pen.org.pk/donate-now/. No payment processing is implemented in this build; all donation processing is on PEN's official channels. The selected sponsorship amount is informational and not transmitted to the official donation page.
- Donation rates and both bank accounts were rechecked on 19 October 2026. The published annual child sponsorship is PKR 30,000. The calculator's PKR 2,500 monthly equivalent is derived by dividing that annual rate by 12; it is not described as a confirmed monthly payment plan. Estimates multiply by a whole-number child count from 1 to 1,000. No checkout, recurring payment, or prefilled donation handoff is implemented.
- The donation shop includes all eight published PEN options, including classroom (PKR 1,500,000), washroom (PKR 1,000,000), bench/desk (PKR 15,000) and water cooler (PKR 150,000). Teacher sponsorship, gifts, membership, fundraising, regular giving and Zakat arrangements are enquiry-only until PEN confirms availability/terms. Custom donations prepare a local email draft in the preferred currency; they do not convert currency or schedule payments.
- Zakat planning reference: https://islamic-relief.org/zakat-calculator/. The tool estimates 2.5% of entered net wealth only after the user supplies a positive current nisab and confirms relevant eligibility/lunar-year conditions. It uses no assumed market prices, makes no claim about PEN's Zakat compliance, and transmits none of the financial inputs.
- Contact: https://pen.org.pk/contact-us/. The contact form opens a mailto draft and does not claim server submission.
- Volunteer and careers applications use the official forms at https://pen.org.pk/volunteer/ and https://pen.org.pk/careers/.

## Approved website content (December 2026)

On 15 December 2026 the user supplied `PEN_Website_Content_Proofread.pdf`
(17 pages, compiled from pen.org.pk, signed by CEO Dr. Muhammad Najeeb Khan).
It supersedes earlier summaries where the two differ. The user decided each
conflict listed below.

- About: the story text, five milestones (2005, 2010, 2016, 2019 and expansion to
  more than 26 districts), mission, goal, CEO message and core-value texts come
  from the PDF. The corporate-governance value text comes from its blog article.
  The 2016 milestone gives only "PEIMA Project"; its one-line description is editorial.
- Impact: 480 schools, 45,408 enrolled students and 26 districts, replacing the
  homepage counters collected 13 October 2026 (530, 90,301, 27) at the user's
  choice. The nine indicators and the monitoring description on `/impact` are from the PDF.
- Founders and directors: nine profiles as listed in the PDF. Muhammad Farooq
  Naseem was removed and Arif Nazir Butt and Samar Masood were added at the user's
  choice; these two show the PEN logo until photos are supplied.
- FAQs: the PDF's fourteen questions, plus the existing volunteer and donation questions.
- Ongoing programmes: at the user's choice, the nine projects in the PDF replace
  the eight outline programmes. Focus-area tags, icons and links are editorial.
- Education models: PEIMA, PEN and NFE texts, plus the PEF partnership (PSRP-1 and
  PSRP-2), lightly condensed to fit the 600-character limit.
- Programme pages: PEN Academy, TPDP, academic support and the 100 Scholarship Program.
- News: Annual Fundraising 2025, IPAC visit to Sheikhupura, Sindh Cultural Day and
  the PEF inter-school results (Newsletter Q3, Oct–Dec 2025). The PDF gives no dates
  for the IPAC and Sindh items, so they are labelled "PEN news". Photos reuse
  existing site images and are not of the specific events.
- PEN heroes: full texts of "The Next Bapsi Sidhwa" and "Against All Odds", and the
  new Darkhshan Jokhio story (photo is a general school image). Blog: the new
  "Progressive Education Network: Revolutionizing Public Education" article and the
  full "Why Donate" article.
- Donations: at the user's choice, the bank account is the one the PDF lists from
  the flood-relief appeal page (title "Progressive Education Network - Covid19",
  Samba Bank, Garden Town Branch), replacing the Samba and Bank Alfalah accounts.
  The PDF itself asks for confirmation with PEN Finance before publishing; that
  confirmation is still pending.
- Social links: Facebook, Instagram and X profiles from the PDF's contact section.
  Contact details already matched.
- Not added, because the site has no place for them yet: the partners and
  collaborators list (PEIMA, PEF, Providentia, LUMS, Allah Wally Trust, IPAC), the
  goal's sub-points, the quote "A Child Miseducated is a Child Lost.", the "Ways to
  give" and "Where your donation goes" lists, and the bank branch name.

Source notes, 16 December 2026: at the user's request, the visible source and
provenance notes were removed from the public pages (homepage counter note, `/impact`,
school directory, resources, About accountability, article pages and donation rates).
The provenance recorded in this file is unchanged.

Donation form, 19 December 2026: at the user's request, `/donate-now` opens with a
three-step donation form whose layout follows the client's reference,
https://www.tcf.org.pk/donate/ (amount, donor details, payment method). Only the
layout is adapted; no TCF text, figures or branding are used. Funds (General, Zakat,
Sadqah), currencies (PKR, USD, AED) and the preset amounts are editorial choices
pending client confirmation; the PKR 30,000 preset matches PEN's published annual
child sponsorship. No online payment is taken: the form records a pledge in the
admin inbox and shows PEN's bank details. Card payment needs a payment gateway
account that PEN has not provided. The sponsorship calculator now fills in this
form instead of linking to the official donation page, whose GiveWP form returned
an HTTP 500 error in test mode when checked on 17 December 2026.

## Website navigation outline

The user supplied `WEBSITE OUTLINE.docx` on 19 October 2026. Its eight thematic
areas and six upcoming programme priority categories inform the navigation and
the `/what-we-do` overview. These priorities are not presented as funded project
announcements, verified outcomes, or scheduled launches. Existing programme pages,
official application links, and donation behavior retain their previous sources.
`PEN Website.pptx` remains a design/revision reference. `Potential partner.docx`
was explicitly excluded by the user because it belongs to a separate portal.

The homepage headline, five flagship thematic summaries, SDG mappings, five
photographs, and eight distinct SDG graphics also come from `WEBSITE OUTLINE.docx`.
Original embedded JPEGs are stored in `public/images/website-outline/`. The SDG
labels describe thematic alignment, not external certification or endorsement.

The `/ongoing-projects` programme descriptions reproduce or lightly edit the
eight entries in the outline's ongoing-projects table. Related thematic links
are editorial navigation aids. `/upcoming-projects` expands the six supplied
priority categories; it adds no project dates, budgets, locations or launch claims.
The older `/our-work` education-model URLs and thematic overview anchors remain
available so existing links continue to resolve.

## Implementation

21 October follow-up: `/what-we-do#cross-cutting-themes` displays all six outline
headings with editorial summaries. The `/disclosures` page that followed was
removed on 12 November 2026 at the client's request, and the safeguarding theme
now links to the contact page. The
homepage supporter strip reuses the same five logo assets as the supporters
page. `/impact` reuses the published homepage figures collected 13 October
and the existing two PEN Heroes summaries, clearly distinguishing the smaller
school directory dataset. No new outcome totals or impact evaluation are claimed.

Volunteer form update, 21 October 2026: the user requested the official form's
fields locally, deferring submission. `/volunteer#volunteer-application` now
provides name, mobile, address, father name, CNIC, email, institution, degree,
document selection and message. Fields were checked against the official
volunteer page. File selection and validation are browser-only; no uploads,
requests, persistent storage or success/delivery claims are implemented.
Careers applications continue to use the official external form.

Form submissions update, 27 October 2026: at the user's request, the contact and
volunteer forms now submit to the Laravel API when it is configured and appear in
the admin panel's Form submissions inbox; volunteer documents are stored privately.
The privacy policy copy was updated to describe this. Without the API the earlier
behaviour below still applies.

Contact, volunteer and careers details were rechecked against their official
PEN pages on 20 October 2026. Contact enquiries still prepare a local email draft;
topic selection and draft status do not imply delivery. Partnership is an email
enquiry, with no new partner terms. Application steps summarise the existing
official process; identity documents and CVs are uploaded only on PEN's website.
No vacancies, placements or response times are promised.

The Resources refresh retains the existing 16 publications, 30 activity books
and five corporate documents. Class, subject and publication-type filters are
derived from existing titles (Social Study/Studies share one subject filter).
The user documents guide the overall website structure; these document records
come from PEN's official pages, not the PPT or website outline. Search, category
links and filter behavior are implementation improvements. No new files or
claims of current certificate/exemption validity are added.

The News & Media refresh reuses the existing nine sourced article summaries,
dates and gallery assets. It adds local category/search controls, same-category
related-story ordering and keyboard gallery navigation. Article detail pages
explicitly identify their copy as a summary and retain the original story link.
No new event dates, student outcomes or photo-specific claims are introduced.

The school directory refresh retains the 268 existing source records and their
original district/area labels. Its 23 district/area listings describe this
dataset, not PEN's complete footprint. Search matches school names and areas;
sorting and pagination are local. Missing map links are labelled as unlisted,
and no addresses, enrolments or coordinates are inferred.

The About Us refresh uses editorial summaries of PEN's official About Us, CEO
Message and Core Values pages (rechecked 19 October 2026). Mission and vision
cards are summaries, not verbatim formal statements. The dated journey retains
the published 2005, 2019 and 2022 milestones; the 2022 district statement is
historical. Leadership and accountability links reuse existing sourced pages.
`WEBSITE OUTLINE.docx` contains no replacement About Us copy. No new outcome,
certification or leadership appointment is asserted.
React / TypeScript using the Sites Vinext framework; Tailwind CSS; local shadcn/ui components built on Radix. All main pages use real URL routes. Source datasets are in lib/source-data.json; editorial content, navigation and article summaries are in lib/content.ts; page components in components/pen-site.tsx.

Content can be edited through the `/admin` panel backed by the Laravel API in `backend/`; its database is seeded from the same sourced records in `lib/content.ts` and `lib/source-data.json`, and edits made there are not covered by the provenance notes in this file. No email delivery server, card processor or job-application database is configured. External services remain on their existing official URLs. Site privacy/terms text describes this build and links to official terms.
