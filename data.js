// PORTFOLIO DATA — Updated from CV, 9 September 2026

export const PERSONAL = {
  name: "Shreyansh Parsai",
  nameShort: "SP",
  tagline: "Fundamental Physics · High-Energy Physics · Computational Research",
  taglineSub: "Undergraduate (BS–MS Dual Degree) @ IISER Berhampur",
  email: "shreyanshparsai28@gmail.com",
  instituteEmail: "24171@iiserbpr.ac.in",
  phone: "+91 7077041016",
  website: "shreyanshparsai.netlify.app",
  location: "Bhopal, Madhya Pradesh, India",
  lastUpdated: "9th September 2026",
};

export const ABOUT = {
  paragraphs: [
    "Undergraduate BS–MS student with a strong interest in <strong>fundamental and theoretical physics</strong>, and in applying <strong>deep learning to problems in high-energy physics</strong>.",
    "Experience includes building a <strong>physics-informed neural network for quark-gluon plasma thermodynamics</strong>, optical wavefront analysis using Zernike polynomials, and guided reading of special relativity with emphasis on first-principles derivations.",
    "Seeking <strong>summer research opportunities</strong> in academic research environments where rigorous theory, computation, and physical insight come together.",
  ],
};

export const EDUCATION = [
  { institution:"IISER Berhampur", degree:"BS–MS Dual Degree", field:"2024 – 2029 | Berhampur, India", status:"Second Year Undergraduate", highlight:true },
  { institution:"St. Mary's H.S. School", degree:"Class XII (CBSE)", field:"2023 | Bhopal, Madhya Pradesh", status:"", highlight:false },
  { institution:"St. Vincent Pallotti School", degree:"Class X (CBSE)", field:"2021 | Nagpur, Maharashtra", status:"", highlight:false },
];

export const RESEARCH_EXPERIENCE = [
  {
    title:"Physics-Informed Neural Network for Quark-Gluon Plasma Thermodynamics",
    type:"Summer Research Internship",
    organisation:"Indian Institute of Technology (IIT) Indore",
    period:"May 2026 – July 2026",
    supervisor:"Prof. Raghunath Sahoo · Department of Physics",
    status:"Completed",
    accent:"cyan",
    bullets:[
      "Built a physics-informed neural network (QPM-PINN) modeling quark-gluon plasma thermodynamics, achieving strong agreement with theory across five thermodynamic observables: pressure, energy density, entropy density, baryon density, and trace anomaly.",
      "Extended the framework to charm- and bottom-quark transport coefficients, computing relaxation times, spatial diffusion coefficients, and drag/diffusion coefficients.",
      "Produced complete technical documentation, including an architecture diagram, technical report, formula sheet, and presentation of the results."
    ],
    tags:["Python","Deep Learning","PINN","QGP","High-Energy Physics"]
  },
  {
    title:"Wavefront Analysis using Zernike Polynomials",
    type:"Long Term Research Internship",
    organisation:"Research with Dr Vyas Akondi",
    period:"May 2025 – Present",
    supervisor:"Dr Vyas Akondi",
    status:"Ongoing",
    accent:"pink",
    bullets:[
      "Implemented MATLAB-based wavefront reconstruction algorithms using Zernike polynomials following OSA/ANSI conventions.",
      "Extracted and validated Zernike coefficients for varying pupil sizes using RMS residual analysis.",
      "Investigating the effects of pupil decentering, translation, and rotation on Zernike coefficient coupling."
    ],
    tags:["MATLAB","Zernike","Wavefront","OSA/ANSI"]
  },
  {
    title:"Special Theory of Relativity",
    type:"Reading Project",
    organisation:"Guided reading project",
    period:"July 2025 – September 2025",
    supervisor:"Dr Sandeep Chatterjee",
    status:"Completed",
    accent:"violet",
    bullets:[
      "Conducted a guided reading of Resnick's Introduction to Special Relativity with detailed derivations of relativistic kinematics and dynamics.",
      "Focused on Lorentz transformations, relativistic energy–momentum relations, and classical experimental tests of relativity."
    ],
    tags:["Relativity","Lorentz Transformations","Theoretical Physics"]
  }
];

export const INTERESTS = ["Quantum Computing","Astrophysics","Nuclear Physics"];
export const SKILLS = { programming:["Python","MATLAB"], scientific:["LaTeX","Data Analysis","Visualization"], laboratory:["Experimental Techniques"] };
export const LANGUAGES = [
  {name:"Hindi",level:"Native",pct:100},{name:"English",level:"Fluent",pct:95},{name:"French",level:"Elementary",pct:40},{name:"German",level:"Learning",pct:20}
];
export const ACTIVITIES = [
  {org:"NAXATRA – Astrophysics Club",role:"Event Planner",period:"2024 – Present"},
  {org:"VASUDHA – Environment Club",role:"Content Writer",period:"2024 – Present"}
];
export const COURSEWORK = {
  Physics:["Mechanics","Electromagnetism","Waves and Introductory Optics","Quantum Physics (ongoing)"],
  Mathematics:["Calculus","Linear Algebra","Multivariable Calculus (ongoing)"],
  Chemistry:["General Chemistry","Inorganic Chemistry","Organic Chemistry","Thermodynamics (ongoing)"],
  Biology:["Cellular Biology","Genetics and Evolution","Molecular Biology and Developmental Biology"]
};
export const CERTIFICATIONS = [
  {title:"Summer Internship Certificate, IIT Indore",date:"2026",note:"Physics-Informed Neural Network for Quark-Gluon Plasma Thermodynamics"},
  {title:"Sagan Summer Workshop",date:"July 2025",note:"Attendance Certificate"},
  {title:"Agnirava Space Internship Program",date:"2025",note:"Certification"}
];
export const ACADEMIC_GOAL = "To pursue advanced research in theoretical and fundamental physics and contribute to academic research through doctoral studies.";
export const NAV_SECTIONS = [
 {id:"hero",label:"Home",number:"00"},{id:"about",label:"About",number:"01"},{id:"education",label:"College",number:"02"},{id:"experience",label:"Experience",number:"03"},{id:"research",label:"Research",number:"04"},{id:"skills",label:"Skills",number:"05"},{id:"contact",label:"Contact",number:"06"}
];
