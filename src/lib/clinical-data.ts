export interface Specialist {
  slug: string;
  name: string;
  title: string;
  credentials: string;
  fellowship: string;
  subSpecialties: string[];
  yearsExp: number;
  proceduresCount: string;
  languages: string[];
  bio: string;
  philosophy: string;
  nextAvailable: string;
  initials: string;
  photoUrl?: string;
  accentHue: string;
  slots: string[];
}

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface Treatment {
  slug: string;
  name: string;
  shortName: string;
  category:
    | "Refractive"
    | "Cataract"
    | "Retina"
    | "Glaucoma"
    | "Pediatric"
    | "Diabetic"
    | "Dry Eye"
    | "Diagnostics";
  layoutVariant: "optical-chamber" | "editorial-split" | "diagnostic-focus";
  duration: string;
  requiresDilation: boolean;
  recovery: string;
  priceRange: string;
  anatomyId: string;
  summary: string;
  overview: string;
  candidacy: string[];
  timeline: { step: string; title: string; detail: string }[];
  faqs: TreatmentFAQ[];
  leadSpecialistSlug: string;
}

export interface AnatomyStructure {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  description: string;
  opticalRole: string;
  relatedTreatmentSlug: string;
  relatedTreatmentName: string;
}

export interface JournalArticle {
  slug: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  title: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  relatedServiceSlug: string;
}

export interface FacilitySuite {
  id: string;
  code: string;
  name: string;
  lighting: string;
  equipment: string;
  description: string;
  accent: string;
}

export interface PatientStory {
  id: string;
  name: string;
  age: number;
  procedure: string;
  category: string;
  outcome: string;
  quote: string;
}

export const SPECIALISTS: Specialist[] = [
  {
    slug: "dr-clara-vance",
    name: "Dr. Clara Vance (Demo Profile)",
    title: "Chief of Cornea & Refractive Surgery",
    credentials: "Demonstration Specialist · Cornea & Refractive",
    fellowship: "Anterior Segment & Refractive Training (Demo)",
    subSpecialties: ["LASIK & SMILE", "Corneal Care", "Dry Eye Treatment"],
    yearsExp: 16,
    proceduresCount: "Sample Metric",
    languages: ["English", "German", "French"],
    bio: "Demonstration profile representing a refractive and corneal specialist focused on laser vision correction, corneal biomechanics, and ocular surface stability.",
    philosophy:
      "Every cornea has a unique optical fingerprint. Precision care means tailoring diagnostics to preserve natural tissue strength.",
    nextAvailable: "Tomorrow · 10:30",
    initials: "CV",
    photoUrl: "/images/doc_clara_vance.jpg",
    accentHue: "from-[#050B18] to-[#112240]",
    slots: ["Tomorrow 10:30", "Tomorrow 14:00", "Thu 09:15", "Thu 11:30", "Fri 15:00"],
  },
  {
    slug: "dr-kenji-sato",
    name: "Dr. Kenji Sato (Demo Profile)",
    title: "Director of Vitreoretinal Care & Diagnostics",
    credentials: "Demonstration Specialist · Retina & Macula",
    fellowship: "Vitreoretinal & OCT Imaging Training (Demo)",
    subSpecialties: ["Retina Care", "Diabetic Eye Screening", "Comprehensive Exam"],
    yearsExp: 14,
    proceduresCount: "Sample Metric",
    languages: ["English", "Japanese"],
    bio: "Demonstration profile representing a vitreoretinal specialist focused on macular imaging, diabetic retinopathy screening, and urgent retinal triage.",
    philosophy:
      "Early micron-scale retinal imaging allows calm, proactive care long before central vision is affected.",
    nextAvailable: "Today · 16:15",
    initials: "KS",
    photoUrl: "/images/doc_kenji_sato.jpg",
    accentHue: "from-[#03060C] to-[#0D2B3E]",
    slots: ["Today 16:15", "Tomorrow 09:00", "Tomorrow 13:30", "Fri 10:00"],
  },
  {
    slug: "dr-amara-okafor",
    name: "Dr. Amara Okafor (Demo Profile)",
    title: "Lead Cataract & Pediatric Eye Specialist",
    credentials: "Demonstration Specialist · Cataract & Pediatric",
    fellowship: "Anterior Segment & Pediatric Training (Demo)",
    subSpecialties: ["Cataract Care", "Pediatric Eye Care", "Comprehensive Exam"],
    yearsExp: 12,
    proceduresCount: "Sample Metric",
    languages: ["English", "Spanish"],
    bio: "Demonstration profile representing a cataract and family vision specialist focused on customized lens evaluations and gentle pediatric eye exams.",
    philosophy:
      "Clear vision across every stage of life starts with unhurried listening and transparent education.",
    nextAvailable: "Thu · 10:00",
    initials: "AO",
    photoUrl: "/images/doc_amara_okafor.jpg",
    accentHue: "from-[#081224] to-[#2A2218]",
    slots: ["Thu 10:00", "Thu 15:30", "Fri 09:30", "Mon 11:00"],
  },
  {
    slug: "dr-lukas-lindner",
    name: "Dr. Lukas Lindner (Demo Profile)",
    title: "Head of Glaucoma & Optic Nerve Care",
    credentials: "Demonstration Specialist · Glaucoma & Optic Nerve",
    fellowship: "Glaucoma & Longitudinal Perimetry Training (Demo)",
    subSpecialties: ["Glaucoma", "Comprehensive Exam", "Dry Eye Treatment"],
    yearsExp: 15,
    proceduresCount: "Sample Metric",
    languages: ["English", "German"],
    bio: "Demonstration profile representing a glaucoma specialist focused on longitudinal intraocular pressure monitoring and optic nerve preservation.",
    philosophy:
      "Protecting the optic nerve requires calm, continuous partnership—turning silent pressure metrics into lifelong sight.",
    nextAvailable: "Fri · 11:15",
    initials: "LL",
    accentHue: "from-[#222836] to-[#3B465E]",
    slots: ["Fri 11:15", "Fri 14:45", "Mon 09:00", "Tue 10:30"],
  },
];

export const TREATMENTS: Treatment[] = [
  {
    slug: "cataract-care",
    name: "Cataract Care & Lens Evaluation",
    shortName: "Cataract Care",
    category: "Cataract",
    layoutVariant: "optical-chamber",
    duration: "60 min evaluation",
    requiresDilation: true,
    recovery: "Typically 2–4 days",
    priceRange: "Insurance Eligible (Demo Estimate)",
    anatomyId: "lens",
    summary:
      "Comprehensive cataract diagnostics and customized intraocular lens (IOL) planning to address cloudy vision and night glare.",
    overview:
      "Cataracts occur when the eye's natural crystalline lens gradually clouds. Our evaluation measures corneal curvature and axial length to help you understand monofocal, toric, and extended-depth lens options.",
    candidacy: [
      "Cloudy, dim, or yellowed vision affecting reading or driving",
      "Increased sensitivity to glare or halos around oncoming headlights",
      "Frequent glasses prescription changes that no longer sharpen sight",
    ],
    timeline: [
      { step: "01", title: "Optical Biometry", detail: "Non-invasive laser measurement of lens power and corneal shape." },
      { step: "02", title: "Lens Consultation", detail: "Clear comparison of lens options tailored to your daily lifestyle." },
      { step: "03", title: "Outpatient Care", detail: "Modern micro-incision cataract procedure under local comfort." },
      { step: "04", title: "Guided Recovery", detail: "Structured eye-drop schedule tracked in your Patient Portal." },
    ],
    faqs: [
      {
        question: "Will my eyes be dilated during the cataract evaluation?",
        answer: "Yes, dilation allows your ophthalmologist to examine the full crystalline lens and retina. Please arrange a ride home.",
      },
      {
        question: "How long does recovery usually take?",
        answer: "Most patients notice clearer vision within a few days, with full stabilization over several weeks while using prescribed drops.",
      },
    ],
    leadSpecialistSlug: "dr-amara-okafor",
  },
  {
    slug: "lasik-vision-correction",
    name: "LASIK & Laser Vision Correction",
    shortName: "LASIK & Vision Correction",
    category: "Refractive",
    layoutVariant: "optical-chamber",
    duration: "45 min candidacy exam",
    requiresDilation: true,
    recovery: "Typically 24–48 hours",
    priceRange: "Demo Range: $2,200 – $2,900 / eye",
    anatomyId: "cornea",
    summary:
      "Personalized corneal reshaping options including custom LASIK and flapless lenticule procedures for myopia and astigmatism.",
    overview:
      "Laser vision correction gently reshapes the cornea so light focuses cleanly on the retina. Every candidacy exam includes 3D corneal tomography and tear-film analysis to confirm safety first.",
    candidacy: [
      "Adults 21+ with a stable glasses or contact lens prescription",
      "Nearsightedness (myopia), farsightedness, or astigmatism",
      "Healthy corneal thickness verified by Scheimpflug tomography",
    ],
    timeline: [
      { step: "01", title: "Corneal Mapping", detail: "High-density topography and wavefront optical profiling." },
      { step: "02", title: "Candidacy Review", detail: "Direct discussion with your surgeon on LASIK vs. flapless options." },
      { step: "03", title: "Laser Precision", detail: "Brief outpatient treatment using numbing eye drops." },
      { step: "04", title: "Next-Day Check", detail: "Follow-up acuity check and lubrication guidance." },
    ],
    faqs: [
      {
        question: "Should I stop wearing contact lenses before my evaluation?",
        answer: "Yes—soft contact lenses should typically be removed 48 hours prior so the cornea returns to its natural curvature.",
      },
      {
        question: "Is everyone a candidate for LASIK?",
        answer: "No. If corneas are thin or dry, your specialist will discuss safer alternatives transparently.",
      },
    ],
    leadSpecialistSlug: "dr-clara-vance",
  },
  {
    slug: "glaucoma",
    name: "Glaucoma & Optic Nerve Preservation",
    shortName: "Glaucoma",
    category: "Glaucoma",
    layoutVariant: "diagnostic-focus",
    duration: "40 min diagnostic",
    requiresDilation: false,
    recovery: "Immediate return to routine",
    priceRange: "Insurance Eligible (Demo Estimate)",
    anatomyId: "optic-nerve",
    summary:
      "Longitudinal intraocular pressure (IOP) tracking, visual field perimetry, and optic nerve OCT monitoring to protect peripheral sight.",
    overview:
      "Glaucoma often develops without early pain or noticeable vision loss. Consistent optic nerve fiber (RNFL) imaging and pressure stabilization help preserve lifelong peripheral vision.",
    candidacy: [
      "Elevated intraocular pressure or optic nerve asymmetry",
      "Family history of glaucoma or baseline screening after age 40",
      "Patients seeking structured drop tracking or laser pressure options",
    ],
    timeline: [
      { step: "01", title: "IOP Tonometry", detail: "Accurate measurement of intraocular eye pressure." },
      { step: "02", title: "RNFL OCT Scan", detail: "Micron-scale imaging of optic nerve fiber thickness." },
      { step: "03", title: "Visual Field Test", detail: "Peripheral sensitivity mapping to establish a baseline." },
      { step: "04", title: "Ongoing Partnership", detail: "Quarterly trend tracking accessible in your Patient Portal." },
    ],
    faqs: [
      {
        question: "Should I take my usual glaucoma drops before my appointment?",
        answer: "Yes, always continue prescribed eye drops on your normal schedule unless instructed otherwise.",
      },
    ],
    leadSpecialistSlug: "dr-lukas-lindner",
  },
  {
    slug: "retina-care",
    name: "Retina & Macular Care",
    shortName: "Retina Care",
    category: "Retina",
    layoutVariant: "optical-chamber",
    duration: "45 min diagnostic",
    requiresDilation: true,
    recovery: "Immediate (dilation 2–3h)",
    priceRange: "Insurance Eligible (Demo Estimate)",
    anatomyId: "macula",
    summary:
      "Ultra-widefield retinal imaging and spectral-domain OCT for macular degeneration, retinal tears, and sudden flashes or floaters.",
    overview:
      "The retina and macula convert focused light into sharp central vision. Our diagnostic suite provides cross-sectional imaging of retinal layers for calm, timely management.",
    candidacy: [
      "Sudden new floaters, light flashes, or a curtain-like shadow (Urgent)",
      "Distorted or wavy central straight lines",
      "Age-related macular monitoring or retinal tear follow-up",
    ],
    timeline: [
      { step: "01", title: "Widefield Imaging", detail: "Comprehensive capture of central and peripheral retina." },
      { step: "02", title: "Macular OCT", detail: "Layer-by-layer cross-section reviewed with your specialist." },
      { step: "03", title: "Care Strategy", detail: "Monitoring, targeted therapy, or preventive laser plan." },
      { step: "04", title: "Digital Archive", detail: "Annotated scans stored for longitudinal comparison." },
    ],
    faqs: [
      {
        question: "When are floaters considered urgent?",
        answer: "A sudden shower of new floaters, flashes of light, or a dark shadow in your side vision requires immediate same-day evaluation.",
      },
    ],
    leadSpecialistSlug: "dr-kenji-sato",
  },
  {
    slug: "pediatric-eye-care",
    name: "Pediatric Eye Care & Myopia Management",
    shortName: "Pediatric Eye Care",
    category: "Pediatric",
    layoutVariant: "editorial-split",
    duration: "40 min gentle exam",
    requiresDilation: false,
    recovery: "Immediate",
    priceRange: "Insurance Eligible (Demo Estimate)",
    anatomyId: "cornea",
    summary:
      "Calm, child-friendly vision screenings, amblyopia (lazy eye) care, strabismus evaluation, and evidence-based myopia guidance.",
    overview:
      "Healthy visual development shapes learning and confidence. Our pediatric suite uses gentle, non-intimidating optical instruments designed specifically for children and adolescents.",
    candidacy: [
      "Preschool and school-age baseline vision screenings",
      "Squinting, sitting close to screens, or frequent eye rubbing",
      "Progressive childhood nearsightedness (myopia) monitoring",
    ],
    timeline: [
      { step: "01", title: "Warm Welcome", detail: "Relaxed, glare-free room built to put young patients at ease." },
      { step: "02", title: "Binocular Check", detail: "Assessing eye alignment, depth perception, and focusing." },
      { step: "03", title: "Parent Walkthrough", detail: "Clear explanation of prescription or myopia control options." },
      { step: "04", title: "Annual Growth Check", detail: "Tracking visual milestones as your child grows." },
    ],
    faqs: [
      {
        question: "At what age should my child have their first eye exam?",
        answer: "Children benefit from a baseline screening before starting school, or earlier if you notice eye turning or squinting.",
      },
    ],
    leadSpecialistSlug: "dr-amara-okafor",
  },
  {
    slug: "diabetic-eye-screening",
    name: "Diabetic Eye Screening",
    shortName: "Diabetic Eye Screening",
    category: "Diabetic",
    layoutVariant: "diagnostic-focus",
    duration: "45 min dilated exam",
    requiresDilation: true,
    recovery: "Immediate (dilation 2–3h)",
    priceRange: "Insurance Eligible (Demo Estimate)",
    anatomyId: "macula",
    summary:
      "Annual dilated retinal photography and OCT screening to detect early diabetic microvascular changes before vision is affected.",
    overview:
      "Diabetic retinopathy can progress silently. High-resolution retinal imaging allows our specialists to detect subtle vascular changes early and coordinate seamlessly with your primary care physician.",
    candidacy: [
      "Type 1 or Type 2 diabetes requiring annual dilated retinal exams",
      "Fluctuating blurriness linked to blood glucose shifts",
      "Monitoring of existing diabetic macular edema",
    ],
    timeline: [
      { step: "01", title: "Dilated Retinal Exam", detail: "Detailed inspection of retinal micro-vessels." },
      { step: "02", title: "Macular OCT Scan", detail: "Checking for subtle fluid accumulation in the macula." },
      { step: "03", title: "Care Coordination", detail: "Structured summary report shared with your primary doctor." },
      { step: "04", title: "Annual Reminders", detail: "Automated portal reminders to keep screenings on schedule." },
    ],
    faqs: [
      {
        question: "How often is a diabetic eye exam recommended?",
        answer: "Most individuals with diabetes are advised to have a comprehensive dilated retinal exam at least once every year.",
      },
    ],
    leadSpecialistSlug: "dr-kenji-sato",
  },
  {
    slug: "dry-eye-treatment",
    name: "Dry Eye & Ocular Surface Therapy",
    shortName: "Dry Eye Treatment",
    category: "Dry Eye",
    layoutVariant: "editorial-split",
    duration: "40 min tear-film exam",
    requiresDilation: false,
    recovery: "Immediate",
    priceRange: "Demo Range: $180 – $350",
    anatomyId: "cornea",
    summary:
      "Diagnostic tear-film osmolarity, meibomian gland imaging, and targeted therapy for burning, gritty, or screen-fatigued eyes.",
    overview:
      "Chronic dry eye is rarely solved by generic drops alone. We identify whether your symptoms stem from aqueous deficiency or evaporative gland blockage to build a lasting comfort plan.",
    candidacy: [
      "Burning, stinging, redness, or gritty sensation during screen use",
      "Contact lens intolerance or fluctuating blur that clears on blinking",
      "Excessive reflex tearing in wind or air-conditioned spaces",
    ],
    timeline: [
      { step: "01", title: "Tear-Film Imaging", detail: "Non-invasive breakup time and meibomian gland mapping." },
      { step: "02", title: "Root-Cause Plan", detail: "Targeted thermal gland care, lid hygiene, or preservative-free drops." },
      { step: "03", title: "Ergonomic Guidance", detail: "Practical screen and humidity adjustments for daily relief." },
      { step: "04", title: "Comfort Follow-Up", detail: "Measuring tear-film stability improvement over 6 weeks." },
    ],
    faqs: [
      {
        question: "Why do my eyes water if they are dry?",
        answer: "Surface dryness irritates corneal nerves, triggering reflex watery tears that lack the healthy oil layer needed to stay on the eye.",
      },
    ],
    leadSpecialistSlug: "dr-clara-vance",
  },
  {
    slug: "comprehensive-eye-exam",
    name: "Comprehensive Eye Examination",
    shortName: "Comprehensive Eye Exam",
    category: "Diagnostics",
    layoutVariant: "diagnostic-focus",
    duration: "50 min full diagnostic",
    requiresDilation: true,
    recovery: "Immediate",
    priceRange: "Demo Range: $190 – $290",
    anatomyId: "iris",
    summary:
      "Complete refractive precision, intraocular pressure check, corneal topography, and retinal OCT baseline in a calm 50-minute visit.",
    overview:
      "More than a glasses check—our comprehensive exam establishes a full optical and retinal health baseline so subtle changes are caught years in advance.",
    candidacy: [
      "Adults seeking an updated glasses or contact lens prescription",
      "Routine preventive eye health screening every 1–2 years",
      "Anyone experiencing eye strain, headaches, or subtle focus shifts",
    ],
    timeline: [
      { step: "01", title: "Digital Refraction", detail: "Fine-tuned lens prescription for distance, screen, and reading." },
      { step: "02", title: "Pressure & Cornea", detail: "Non-contact tonometry and anterior segment check." },
      { step: "03", title: "Retinal Baseline", detail: "Widefield photography and optional OCT screening." },
      { step: "04", title: "Portal Summary", detail: "Digital prescription and visual acuity record saved online." },
    ],
    faqs: [
      {
        question: "Will I receive a copy of my glasses prescription?",
        answer: "Yes—your signed prescription is provided at checkout and stored in your Patient Portal.",
      },
    ],
    leadSpecialistSlug: "dr-lukas-lindner",
  },
];

export const ANATOMY_STRUCTURES: AnatomyStructure[] = [
  {
    id: "cornea",
    code: "01",
    name: "Cornea",
    subtitle: "Primary Refractive Dome",
    x: 20,
    y: 50,
    description:
      "The transparent, avascular front window of the eye responsible for approximately 70% of total optical focusing power.",
    opticalRole: "Refracts incoming light rays precisely toward the pupil and crystalline lens.",
    relatedTreatmentSlug: "lasik-vision-correction",
    relatedTreatmentName: "LASIK & Laser Vision Correction",
  },
  {
    id: "iris",
    code: "02",
    name: "Iris & Pupil",
    subtitle: "Dynamic Optical Aperture",
    x: 31,
    y: 34,
    description:
      "The pigmented muscular diaphragm that contracts and dilates continuously to regulate the exact volume of light entering the eye.",
    opticalRole: "Controls depth of field and protects the retina from excess luminance.",
    relatedTreatmentSlug: "comprehensive-eye-exam",
    relatedTreatmentName: "Comprehensive Eye Examination",
  },
  {
    id: "lens",
    code: "03",
    name: "Crystalline Lens",
    subtitle: "Fine-Focus Accommodation",
    x: 38,
    y: 50,
    description:
      "A clear, flexible biconvex structure suspended behind the iris that changes curvature to shift focus seamlessly between distance and near.",
    opticalRole: "Fine-tunes focal length; clouding over time causes cataracts and glare.",
    relatedTreatmentSlug: "cataract-care",
    relatedTreatmentName: "Cataract Care & Lens Evaluation",
  },
  {
    id: "macula",
    code: "04",
    name: "Macula & Fovea",
    subtitle: "High-Resolution Central Retina",
    x: 79,
    y: 48,
    description:
      "The densely packed cone photoreceptor zone at the center of the retina responsible for sharp reading, faces, and color fidelity.",
    opticalRole: "Converts focused light into high-definition neural signals.",
    relatedTreatmentSlug: "retina-care",
    relatedTreatmentName: "Retina & Macular Care",
  },
  {
    id: "optic-nerve",
    code: "05",
    name: "Optic Nerve",
    subtitle: "Visual Data Conduit",
    x: 84,
    y: 64,
    description:
      "Over 1.2 million retinal ganglion cell axons transmitting visual information from the eye to the visual cortex of the brain.",
    opticalRole: "Sensitive to elevated intraocular pressure (glaucoma).",
    relatedTreatmentSlug: "glaucoma",
    relatedTreatmentName: "Glaucoma & Optic Nerve Preservation",
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "lasik-vs-flapless-corneal-optics",
    category: "Refractive",
    readTime: "6 min read",
    author: "Dr. Clara Vance (Demo Editorial)",
    date: "Dec 2026",
    title: "Comparing Modern Laser Vision Correction: Corneal Biomechanics & Night Clarity",
    excerpt:
      "An educational overview of how 3D corneal tomography guides safe, personalized refractive care.",
    relatedServiceSlug: "lasik-vision-correction",
    sections: [
      {
        heading: "Why Corneal Mapping Comes First",
        body: "Before any laser procedure is considered, Scheimpflug tomography measures both the front and back curvature of the cornea across thousands of elevation points. This ensures structural stability and helps identify whether LASIK, a flapless approach, or an alternative is safest.",
      },
      {
        heading: "Understanding Night Vision & Pupil Size",
        body: "Low-light visual quality depends on matching the optical treatment zone to your natural dark-adapted pupil size. Modern wavefront-guided profiles aim to minimize halos and glare during evening driving.",
      },
    ],
  },
  {
    slug: "understanding-cataract-lens-choices",
    category: "Cataract",
    readTime: "7 min read",
    author: "Dr. Amara Okafor (Demo Editorial)",
    date: "Nov 2026",
    title: "Understanding Intraocular Lens Options: Monofocal, Toric, and Extended-Depth Lenses",
    excerpt:
      "A clear, jargon-free guide to discussing visual priorities with your cataract specialist.",
    relatedServiceSlug: "cataract-care",
    sections: [
      {
        heading: "Matching Optics to Daily Life",
        body: "Every patient prioritizes vision differently—some value crisp night driving above all else, while others hope to reduce dependence on reading glasses. Reviewing your daily lighting habits helps tailor lens selection.",
      },
      {
        heading: "What to Expect During Recovery",
        body: "Following cataract care, structured anti-inflammatory eye drops and UV protection support calm healing while your visual system adapts to the new optical clarity.",
      },
    ],
  },
  {
    slug: "what-retinal-oct-scans-reveal",
    category: "Diagnostics",
    readTime: "5 min read",
    author: "Dr. Kenji Sato (Demo Editorial)",
    date: "Oct 2026",
    title: "Inside Micron-Scale Vision: What a Retinal OCT Cross-Section Reveals",
    excerpt:
      "How non-invasive light waves image retinal layers and optic nerve fibers in seconds.",
    relatedServiceSlug: "retina-care",
    sections: [
      {
        heading: "Light Instead of X-Rays",
        body: "Optical Coherence Tomography (OCT) uses safe, low-coherence light waves—similar to ultrasound, but with light—to generate micron-resolution cross-sections of the macula and optic nerve without touching the eye.",
      },
      {
        heading: "Longitudinal Baseline Protection",
        body: "Comparing scans year over year allows specialists to spot microscopic shifts in retinal thickness or nerve fibers well before noticeable vision loss occurs.",
      },
    ],
  },
];

export const FACILITY_SUITES: FacilitySuite[] = [
  {
    id: "arrival",
    code: "SUITE 01",
    name: "Daylight Arrival Sanctuary",
    lighting: "2700K Indirect Diffused Alabaster",
    equipment: "Digital Check-In · Glare-Free Acoustic Lounge",
    description:
      "Engineered without harsh overhead fluorescents so dilated or light-sensitive visitors experience immediate visual calm.",
    accent: "from-[#1B2A4A] to-[#2B3F6B]",
  },
  {
    id: "oct-suite",
    code: "SUITE 02",
    name: "Spectral-Domain OCT & Biometry Suite",
    lighting: "Controlled Low-Luminance Optical Chamber",
    equipment: "High-Res OCT · Scheimpflug Tomography · Widefield Camera",
    description:
      "Dedicated quiet diagnostic chamber where micron-scale corneal and retinal imaging is completed in under 15 minutes.",
    accent: "from-[#0B0E14] to-[#1E6F68]",
  },
  {
    id: "laser-suite",
    code: "SUITE 03",
    name: "Femtosecond Laser Pavilion",
    lighting: "HEPA Laminar Flow · Temperature & Humidity Locked",
    equipment: "Precision Femtosecond & Excimer Optical Platforms",
    description:
      "Environmentally stabilized surgical suite calibrated daily to sub-micron optical tolerances.",
    accent: "from-[#141924] to-[#6E491E]",
  },
  {
    id: "recovery",
    code: "SUITE 04",
    name: "Quiet Recovery & Care Lounge",
    lighting: "Warm Dimmed Recovery Lighting",
    equipment: "Private Reclining Bays · Care Coordinator Briefing",
    description:
      "Private post-procedure rest space where your care coordinator reviews your eye-drop schedule before you head home.",
    accent: "from-[#1E2430] to-[#3A465C]",
  },
];

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: "story-1",
    name: "Maya R. (Demo Story)",
    age: 31,
    procedure: "LASIK & Vision Correction",
    category: "Refractive",
    outcome: "Demo Outcome · Crisp Distance Focus",
    quote:
      "The calm lighting and unhurried walkthrough of my corneal topography scan removed every ounce of anxiety I had about laser vision correction.",
  },
  {
    id: "story-2",
    name: "Arthur H. (Demo Story)",
    age: 68,
    procedure: "Cataract Care",
    category: "Cataract",
    outcome: "Demo Outcome · Reduced Night Glare",
    quote:
      "Being able to enlarge the text and turn on High-Contrast Mode on the website made researching my lens options effortless.",
  },
  {
    id: "story-3",
    name: "David C. (Demo Story)",
    age: 54,
    procedure: "Glaucoma Monitoring",
    category: "Glaucoma",
    outcome: "Demo Outcome · Stable Pressure Trend",
    quote:
      "Seeing my optic nerve scans explained clearly—and keeping my drop schedule organized—turned quarterly visits into genuine peace of mind.",
  },
  {
    id: "story-4",
    name: "Elena M. (Demo Story)",
    age: 41,
    procedure: "Dry Eye Treatment",
    category: "Dry Eye",
    outcome: "Demo Outcome · All-Day Screen Comfort",
    quote:
      "Instead of handing me another generic bottle of drops, the team imaged my tear film and solved the root cause of my afternoon eye fatigue.",
  },
];
