// Edit business details here. Everything on the site reads from this file.
export const site = {
  name: "Beam\u2019s Millwork",
  url: "https://beamsmillwork.com",
  description:
    "Custom architectural millwork, casework and mouldings for residential and commercial projects. Drawn, built and installed from our shop in Morgantown, PA.",
  phone: "610-286-9040",
  phoneHref: "tel:+16102869040",
  address: { street: "95 Oak Tree Drive", city: "Morgantown", state: "PA", zip: "19543" },
  hours: [
    { days: "Monday to Friday", time: "7:00 am to 3:30 pm" },
    { days: "Saturday and Sunday", time: "Closed" },
  ],
  facebook: "https://www.facebook.com/beamsmillwork",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=95+Oak+Tree+Drive+Morgantown+PA+19543",
};

export const process = [
  {
    title: "Estimate and bid review",
    text: "We price from your drawings and specifications and raise questions early, before they turn into change orders.",
  },
  {
    title: "Shop drawings",
    text: "Our drafting team details every piece in Microvellum for approval by you, your architect or your general contractor.",
  },
  {
    title: "Fabrication",
    text: "Casework, millwork and mouldings are built in our Morgantown shop from the approved drawings.",
  },
  {
    title: "Delivery and installation",
    text: "Our crew sets, scribes and fits the work on site and stays until it is right.",
  },
];

export const services = [
  {
    title: "Custom casework",
    text: "Kitchens, vanities, built-ins, libraries and mudrooms sized to the room, not to a catalog box.",
  },
  {
    title: "Architectural woodwork",
    text: "Wall paneling, wainscot, coffered ceilings, columns and stair parts.",
  },
  {
    title: "Mouldings and trim",
    text: "Custom profiles matched to existing work or drawn new, run in the species you specify.",
  },
  {
    title: "Commercial fixtures",
    text: "Reception desks, display fixtures, nurse stations and institutional casework.",
  },
  {
    title: "Tops and surfaces",
    text: "Solid wood, stone and solid surface tops coordinated with the casework they sit on.",
  },
];

export const markets = [
  {
    title: "Residential",
    text: "Homeowners, custom builders and interior designers who want work built for one specific house.",
  },
  {
    title: "Commercial",
    text: "General contractors and architects who need a millwork sub that hits the schedule and the spec.",
  },
  {
    title: "Institutional",
    text: "Schools, healthcare and government projects with durable casework and documented submittals.",
  },
];

// Roles at Beam's. Every role always accepts applications.
// Set hiring: true to show a "Hiring now" tag and move the role to the top.
export const positions = [
  {
    title: "Estimator",
    type: "Full time",
    hiring: false,
    text: "Take off plans and specs, price casework and millwork packages, and work with sales on bids.",
  },
  {
    title: "Project Manager",
    type: "Full time",
    hiring: true,
    text: "Run jobs from contract to closeout: schedules, submittals, field measurements and coordination between the general contractor, the shop and our installers.",
  },
  {
    title: "Drafter",
    type: "Full time",
    hiring: true,
    text: "Produce shop drawings and cut lists in Microvellum and work through approvals with clients.",
  },
  {
    title: "Benchman",
    type: "Full time",
    hiring: true,
    text: "Build and assemble casework and millwork at the bench from shop drawings.",
  },
  {
    title: "Outside Sales",
    type: "Full time",
    hiring: false,
    text: "Build relationships with builders, designers, architects and general contractors, and bring in residential and commercial millwork work.",
  },
];

// Paylocity job postings page. Paste the link between the quotes and a
// "View current openings" button appears on the Careers page. Leave empty to hide it.
export const paylocityUrl = "";

// Featured project video. Paste the YouTube link into `url` and it appears on the
// home page and at the top of the Commercial gallery. Leave `url` empty to hide it.
export const featuredVideo = {
  url: "https://youtu.be/oFSvjSIrn24",
  title: "Aronimink Golf Club",
  location: "Newtown Square, Pennsylvania",
  text: "Architectural millwork for one of the country\u2019s most historic private clubs, host of the 2026 PGA Championship.",
};
