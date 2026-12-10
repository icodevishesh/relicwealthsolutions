export const site = {
  name: "Relic Wealth Solutions",
  description:
    "Explore our services, understand how we protect your information, and request a conversation about your financial priorities.",
  // Optional: set these in .env.local so nothing unverified is published.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS ?? "",
  domain: "relicwealthsolutions",
  nav: [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    // { href: "/#security", label: "Security" },
    { href: "/emi-calculator", label: "EMI calculator" },
  ],
} as const;

/**
 * The two CRM platforms run by Relic Wealth. Both open their own sign-in page.
 * Both live sites describe themselves as "Relic OS — Loan Management Platform".
 * TODO: confirm how Relic Pro differs from Relic One, then sharpen its copy.
 */
export const platforms = [
  {
    name: "Relic One",
    href: "https://one.relicwealth.in",
    host: "one.relicwealth.in",
    tagline: "Loan management CRM",
    summary: "Leads, client profiles, documents, lender matching and disbursal tracking in one workspace.",
  },
  {
    name: "Relic Pro",
    href: "https://pro.relicwealth.in",
    host: "pro.relicwealth.in",
    tagline: "Loan management CRM",
    summary: "A second Relic Wealth workspace for our team and channel partners to manage their pipeline.",
  },
] as const;

/** The application stages a loan moves through, as tracked in Relic One. */
export const loanStages = [
  { name: "Application", desc: "Your goal, amount and profile captured." },
  { name: "Documents", desc: "KYC, income proof and bank statements collected." },
  { name: "Review", desc: "Eligibility and credit profile checked." },
  { name: "Lender match", desc: "Your file is matched to a suitable bank or NBFC." },
  { name: "Sanctioned", desc: "The lender issues a sanction letter and terms." },
  { name: "Disbursed", desc: "Funds are released by the lender." },
] as const;

// SAMPLE CONTENT: replace with approved, verifiable testimonials before launch.
export const testimonials = [
  { quote: "They took the time to explain every option and cost before I made any decision.", name: "Divesh Patel", role: "Store Owner" },
  { quote: "The first conversation felt unhurried. I left knowing exactly what the next step was.", name: "Jasskirat Sandhu", role: "Farmer" },
  { quote: "Planning our home loan repayments became far less stressful with clear numbers in front of us.", name: "Ananya Deshmukh", role: "Software Developer" },
  { quote: "Straightforward answers, no pressure, and follow-up when they said they would.", name: "Rajeshwari Nair", role: "School Principal" },
  { quote: "I finally understood what my loan terms and insurance cover did and did not include.", name: "Vikramaditya Rao", role: "Clinic Owner" },
  { quote: "Helpful, patient, and easy to reach whenever I had a question.", name: "Meera Kulkarni", role: "Boutique Owner" },
] as const;

export const services = [
  {
    slug: "personal-loans",
    title: "Personal loans",
    summary:
      "Flexible funding for a variety of personal needs, available from banks, online lenders or private lenders.",
    audience: "Anyone needing flexible funds for personal goals or unexpected expenses.",
    includes: [
      "Eligibility and documentation check",
      "Comparison across lenders",
      "Repayment and tenure guidance",
    ],
  },
  {
    slug: "business-loan",
    title: "Business loan",
    summary:
      "Financial support for Indian businesses to expand, manage expenses or purchase equipment, with flexible repayment options and competitive interest rates.",
    audience: "Indian business owners funding expansion, expenses or equipment.",
    includes: [
      "Funding-needs assessment",
      "Repayment structure options",
      "Interest-rate and cost walkthrough",
    ],
  },
  {
    slug: "education-loan",
    title: "Education loan",
    summary:
      "Financial support for Indian students pursuing higher studies, offering flexible repayment and low interest rates.",
    audience: "Indian students and parents planning higher studies.",
    includes: [
      "Course and expense planning",
      "Collateral and eligibility guidance",
      "Repayment and interest explainer",
    ],
  },
  {
    slug: "vehicle-loan",
    title: "Vehicle loan",
    summary:
      "Help purchasing a new or used car, motorcycle or commercial vehicle, with flexible repayment options and competitive interest rates.",
    audience: "Buyers of a new or used car, motorcycle or commercial vehicle.",
    includes: [
      "New and used vehicle options",
      "Down-payment and tenure guidance",
      "EMI and total-cost estimates",
    ],
  },
  {
    slug: "home-loans",
    title: "Home loans",
    summary:
      "Funding to purchase or build a home, with the property serving as collateral.",
    audience: "Anyone buying or building a home.",
    includes: [
      "Affordability and eligibility check",
      "Documentation checklist",
      "Tenure and repayment planning",
    ],
  },
  {
    slug: "loan-against-property",
    title: "Loan against property",
    summary:
      "Borrow funds by mortgaging your property, with flexible repayment options.",
    audience: "Property owners looking to borrow against their assets.",
    includes: [
      "Property valuation guidance",
      "Eligibility and documentation support",
      "Flexible repayment options",
    ],
  },
  {
    slug: "msme-loans",
    title: "MSME loans",
    summary:
      "Easy funding to help Indian small businesses grow, with flexible repayment options.",
    audience: "Indian small and medium business owners seeking growth funds.",
    includes: [
      "Scheme and eligibility guidance",
      "Easy funding options",
      "Flexible repayment planning",
    ],
  },
] as const;
