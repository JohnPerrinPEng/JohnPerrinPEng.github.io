// Resume content for John Perrin P.Eng.
//
// Each company has:
//   summary       – executive summary covering every role held there (always shown)
//   achievements  – 2 or 3 major achievements (always shown)
//   roles         – titles and dates (always shown), each with optional details
//
// Each detail carries one or more topic tags:
//   L = Team Leadership, B = Business Results, T = Technical Achievement
// Details are hidden until a switch is turned on. A detail is shown when ANY of
// its topics is switched on.

window.RESUME = {
  basics: {
    name: "John Perrin P.Eng.",
    label: "I turn industrial innovation into measured results on site",
    tagline: "Operations Transformation Consultant · Industrial AI & Automation Program Leader · 30+ Years in Heavy Industry",
    photo: "img/profile.jpg",
    pdf: "files/John-Perrin-PEng-Resume.pdf",
    summary:
      "Engineering and operations leader with 30+ years across mining, metals, pulp and paper, oil and gas, nuclear, utilities and aviation maintenance. I lead change from the shop floor and control room to the C-suite, and stay until the results show up on site. My recent work combines operations improvement with industrial AI deployment, commercial conversion and an AI-enabled program office.",
    highlights: [
      { value: "7 weeks", text: "to stand up an agentic Project Management Office at RLCore" },
      { value: "USD 8.3M", text: "of benefits identified against a USD 54.9M maintenance budget at a US gold mine" },
      { value: "2×", text: "monthly revenue at Weatherford Labs, back to positive EBITDA" },
      { value: "3×", text: "annual Sensornet revenue in the Americas, turning a loss-making region cash-flow positive" },
      { value: "6×", text: "Emerson IoT SaaS pursuit funnel in 12 months, to USD 25M" },
      { value: "Zero", text: "Lost Time Injuries while rebuilding Weir Motion Metrics' global safety program" }
    ],
    strengths: [
      "Commercializing Industrial Innovation",
      "Operations Improvement & Work Management",
      "Industrial Automation, AI & SCADA",
      "Engagement Leadership: Shop Floor to C-Suite",
      "Commercial Growth & Business Development",
      "Heavy Industry: Oil & Gas, Mining, Metals"
    ],
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/johnperrinpeng/", icon: "img/iconLinkedInTranparent.png" },
      { label: "GitHub", url: "https://github.com/JohnPerrinPEng", icon: "img/iconGitHubTransparent.png" },
      { label: "perrin.john@gmail.com", url: "mailto:perrin.john@gmail.com", icon: "img/iconEmailTransparent.png" },
      { label: "Vancouver", url: "https://www.google.com/maps/place/Vancouver,+BC", icon: "img/iconMapLocation.png" }
    ]
  },

  work: [
    {
      company: "RLCore Technologies", location: "Canada", logo: "img/logoRLCore.svg", url: "https://rlcore.ai",
      dates: "2026 to Present",
      summary: "Lead customer programs that take RLTune, RLCore's AI control software, from pilot to subscription in live industrial plants.",
      achievements: [
        "Stood up an agentic Project Management Office in seven weeks, giving the CEO a single portfolio view and a governance rhythm.",
        "Created the subscription billing structure, wrote complex proposals built around each customer's needs, and converted pilots to subscriptions on that basis.",
        "Unblocked a stalled pulp-mill program by securing CIO/CISO security sign-off and running the Steering Committee that approved it."
      ],
      roles: [{
        title: "Senior Technical Program Manager, Industrial AI & Automation", dates: "2026 to Present",
        details: [
          { tags: "L", text: "Grew from onboarding to owning the full delivery portfolio in seven weeks: all water deployments, an international OEM partner program, a copper-mine SAG mill deployment and a US wastewater district." },
          { tags: "LT", text: "Codified reusable AI skills (file naming, revision control, pre-reads, issue filing) that colleagues now use." },
          { tags: "T", text: "Wrote the customer-facing RLTune Deployment Architecture & Network Requirements and a deployment stack map; named the RLTune Runtime Environment (RTE)." },
          { tags: "B", text: "Led new business pursuits and kick-offs: a US wastewater district, OEM partner sites in Egypt and Colombia, a copper-mine SAG mill deployment and a 12-week membrane-plant pilot." },
          { tags: "B", text: "Implemented project reporting to support SR&ED and other national and provincial innovation grant and tax-credit program submissions." },
          { tags: "LB", text: "Implemented milestone-based pilot pricing that defines success in measurable terms agreed with customers and delivery teams, standardizing phases across complex deployments so pilots finish on time with agreed results." },
          { tags: "B", text: "Audited a client contract, corrected an unworkable billing schedule and recovered unpaid invoices." },
          { tags: "LT", text: "Built a results-driven Engagement Operating System spanning pre-sales, project deployment and sustained subscriptions, with governance that keeps results on track." },
          { tags: "L", text: "Became the single filter between customers and engineering, cutting reactive work for the software team." },
          { tags: "L", text: "Set up weekly customer governance for new deployments and led kick-off preparation for a US wastewater district." },
          { tags: "LT", text: "Ran and recorded internal \"What is the Agent\" product training sessions for the team." },
          { tags: "T", text: "Integrated and configured a chlorine-dosing AI agent at a municipal water utility; upgraded site software and fixed a tag-browse fault." }
        ]
      }]
    },
    {
      company: "Weir", location: "Vancouver", logo: "img/logoWeir.png", url: "https://www.motionmetrics.com",
      dates: "2024 to 2025",
      summary: "Led all operations for the Motion Metrics division, which uses AI and computer vision to improve mine safety and energy efficiency, through its integration into a large public company.",
      achievements: [
        "Raised Earned Hour per Paid Hour in device manufacturing by 6.5%.",
        "Achieved zero Lost Time Injuries across the division while re-establishing the global Safety, Health & Environment program."
      ],
      roles: [{
        title: "Director of Operations for Motion Metrics", dates: "2024 to 2025",
        details: [
          { tags: "L", text: "Led the cultural transition of an acquired start-up into a public-company environment, built on mutual accountability." },
          { tags: "L", text: "Oversaw safety, sourcing, manufacturing, logistics, service, support and training." },
          { tags: "T", text: "Produced the first reliable safety data in Intelex." },
          { tags: "T", text: "Launched a proactive field support model using cloud analytics and customer telemetry." },
          { tags: "LT", text: "Launched a global technical and operational skills certification program, certifying 25+ staff across 4 continents." },
          { tags: "B", text: "Implemented project reporting to support SR&ED and other national and provincial innovation grant and tax-credit program submissions." }
        ]
      }]
    },
    {
      company: "Proudfoot", location: "North America", logo: "img/logoProudfoot.png", url: "https://www.proudfoot.com",
      dates: "2022 to 2024",
      summary: "Worked side by side with client leaders and front-line teams to assess, design, implement and accelerate operational transformation with measurable bottom-line impact in mining, metals, aviation, logistics and construction.",
      achievements: [
        "Identified USD 8.3M of benefits against a USD 54.9M maintenance budget at a US gold mine.",
        "Led a national airline's maintenance transformation: wrench-time +5% and Aircraft-on-Ground events −15%.",
        "Built a plan to cut cost per ton handled by 45% at a Canadian port grain terminal."
      ],
      roles: [{
        title: "Engagement Manager", dates: "2022 to 2024",
        details: [
          { tags: "T", text: "At the gold mine, did boots-on-the-ground observation and analysis of CAT equipment routine maintenance and planned component repair, then made transformative recommendations." },
          { tags: "LT", text: "Implemented the airline's Maintenance Management Operating System." },
          { tags: "L", text: "Co-created and implemented a leadership enhancement, application and development program with the airline." },
          { tags: "LT", text: "Co-developed a mobile training delivery and competency-tracking app for union member users in the airline's maintenance division, and coached more than 300 maintenance staff to sustain the change." },
          { tags: "LT", text: "Implemented a maintenance work management program at a Canadian aluminum smelter and power generation operation, adding governance, planning maturity and frontline coaching; reliability KPIs improved 18%." },
          { tags: "L", text: "Embedded on site for nearly a year with client teams at a South Carolina gold mine and a British Columbia aluminum smelter." },
          { tags: "B", text: "At the grain terminal, found a CAD 3.67 per tonne improvement against current cost of CAD 8.38 per tonne." },
          { tags: "B", text: "Analyzed SG&A capability and built a growth strategy for a USD 5B US industrial and commercial construction company." }
        ]
      }]
    },
    {
      company: "Emerson – Zedi Cloud SCADA", location: "Calgary", logo: "img/logoEmersonTransparent.png", url: "https://www.emerson.com",
      dates: "2019 to 2021",
      summary: "Rose from team lead to director in Zedi's Cloud SCADA / IoT SaaS business, first turning around automation engineering delivery and then building Emerson's international business development channel for Zedi.",
      achievements: [
        "Grew the named pursuit funnel 6x in 12 months, to an estimated USD 25M of total contract value.",
        "Delivered across-the-board KPI gains in automation engineering sales, implementation and support through a \"Perfect Execution\" program.",
        "Integrated Emerson's Best-Cost engineering centre in Pune, India into the North American team, a move previously considered impractical."
      ],
      roles: [
        {
          title: "Director, International Business Development", dates: "2020 to 2021",
          details: [
            { tags: "B", text: "Grew the named pursuit funnel from about USD 4M to USD 25M by working through regional sales teams after the acquisition." },
            { tags: "B", text: "Drove digital transformation pursuits in hydrogen, renewable energy, bulk product distribution and oil and gas." },
            { tags: "B", text: "Created international strategic sales plans aligned with Emerson's global markets and directed pursuit strategy to maximize orders." },
            { tags: "LB", text: "Selected, trained and supported 20 IoT SaaS subject matter experts in 12 months, from 35 candidates across Asia Pacific, Europe, Africa and South America." },
            { tags: "LB", text: "Delivered IoT SaaS sales awareness training to about 1,000 Emerson business development and partner staff worldwide." },
            { tags: "L", text: "Built working relationships with regional executives worldwide without meeting in person." }
          ]
        },
        {
          title: "Director, Automation Engineering", dates: "2020",
          details: [
            { tags: "LT", text: "Led the technical team in uncovering client needs and delivering Cloud SCADA solutions worldwide." },
            { tags: "T", text: "Rolled out an equipment-agnostic, edge-to-cloud SCADA platform that unified real-time wellhead data in one cloud environment." },
            { tags: "T", text: "APEGA Responsible Member for Automation Engineering under Emerson Electric Canada's Permit to Practice." },
            { tags: "T", text: "Introduced Stack Overflow for Teams as the automation engineering knowledge repository." },
            { tags: "LT", text: "Ran the team's first formal training on the third-party polling engine." }
          ]
        },
        {
          title: "Manager, Automation Engineering", dates: "2019 to 2020",
          details: [
            { tags: "L", text: "Improved work-life balance for the team while raising delivery performance." }
          ]
        },
        {
          title: "Team Lead, Customer Solutions Engineering", dates: "2019",
          details: [
            { tags: "LT", text: "Assessed automation project operations and launched improvements within the first 60 days." }
          ]
        }
      ]
    },
    {
      company: "Weatherford (now AGAT - Energy, Resources & Renewables)", location: "Calgary", logo: "img/logoWeatherfordTransparent.png", url: "https://agatlabs.com/industries/energy-resources-renewables/",
      dates: "2017 to 2018",
      summary: "Recruited to turn around a technically strong but loss-making 50-person laboratory and subsurface consulting business (geoscience, fluid PVT and special core analysis). Reset the culture around accountability, rebuilt revenue and cost discipline on oilfield service fundamentals, and opened a new client-funded line of work to return the business to profitability.",
      achievements: [
        "Doubled monthly revenue in 14 months and returned the product line to positive monthly EBITDA through revenue growth and variable-cost control.",
        "Created and led a 10-company, $3M Lean Gas Cycling joint industry R&D project funded by producers, who also supplied proprietary samples.",
        "Took the lab from one of the worst COR safety-management audit scores in Weatherford Canada to third best."
      ],
      roles: [{
        title: "Operations Manager – Laboratories and Subsurface Consulting", dates: "2017 to 2018",
        details: [
          { tags: "L", text: "Drove team and personal accountability, raising compliance and process discipline." },
          { tags: "B", text: "Initiated joint R&D and business development agreements with four industry and two academic partners." },
          { tags: "B", text: "Streamlined sales and business development reporting so client-facing staff spent more time with clients, giving reliable revenue forecasts." },
          { tags: "B", text: "Introduced Lean principles to the evaluation of new business opportunities." },
          { tags: "T", text: "Guided the design of a 15,000 psi, H2S-resistant test apparatus for the partnership." },
          { tags: "LT", text: "Improved QHSSE KPIs and COR audit performance." },
          { tags: "T", text: "Led the engineering of new techniques and equipment for the Lean Gas Cycling partnership." },
          { tags: "B", text: "Implemented project reporting to support SR&ED and other national and provincial innovation grant and tax-credit program submissions." }
        ]
      }]
    },
    {
      company: "Enerplus Corporation", location: "Calgary", logo: "img/logoEnerplusTranparent.png",
      dates: "2012 to 2015",
      summary: "Recruited by the Chief Geoscientist to expand the rigorous use of petrophysics across the company, as hands-on analyst, technical reviewer and internal teacher.",
      achievements: [
        "Changed the development plan for the Elm Coulee (Bakken) field by identifying a dual natural fracture system from wireline imaging, core and geophysics.",
        "Led the company-wide conversion from Interactive Petrophysics to Techlog analysis software."
      ],
      roles: [{
        title: "Staff Petrophysical Engineer", dates: "2012 to 2015",
        details: [
          { tags: "B", text: "Led petrophysical assessment of M&A opportunities with the New Ventures team." },
          { tags: "T", text: "Evaluated conventional and unconventional plays including Bakken, Marcellus, Duvernay and Montney." },
          { tags: "T", text: "Developed unconventional resource screening methods and worked with industry consortia on new techniques." },
          { tags: "L", text: "Built petrophysical capability through formal and informal training for geoscientists, engineers and managers." },
          { tags: "LB", text: "Managed petrophysics contractor relationships (three wireline, two core analysis, four interpretation and all new technology vendors), including annual performance reviews, and oversaw data acquisition company-wide." },
          { tags: "T", text: "Wrote algorithms in PowerShell and Python to bring thousands of wells of multi-vendor evaluation data into consistent sets for analysis." }
        ]
      }]
    },
    {
      company: "Calmena Energy Services", location: "Calgary", logo: "img/logoCalmenaTransparent.png",
      dates: "2010 to 2012",
      summary: "Introduced an innovative microseismic fracture monitoring service to the Canadian market for an ambitious oilfield services start-up, showing producers how monitoring their hydraulic fractures could improve horizontal completions. Also grew the company's wireline and horizontal completion technology business, working closely with clients to shape fit-for-purpose methods.",
      achievements: [
        "Prospected, won and delivered about $4M of microseismic monitoring projects in Western Canada with local operations and technical partner APEX Hi-Point.",
        "Found, won and retained new clients by building their confidence in the company's technical and operational capability."
      ],
      roles: [{
        title: "Business Development Manager, Microseismic and Completion Technology", dates: "2010 to 2012",
        details: [
          { tags: "T", text: "A joint microseismic offering with APEX Hi-Point revealed a previously unknown fracture affecting a client's well performance." },
          { tags: "T", text: "Scoped and delivered field work with clients to rigorous technical and safety requirements." },
          { tags: "BT", text: "Worked with clients to develop fit-for-purpose methods and technology that improved operational efficiency." }
        ]
      }]
    },
    {
      company: "Tendeka (Sensornet)", location: "Calgary", logo: "img/logoTendekaTransparent.png",
      dates: "2008 to 2010",
      summary: "Recruited to lead Sensornet's distributed fibre-optic sensing business in the Americas, then promoted to Regional Manager Canada, representing the Tendeka group after Kenda Capital (which evolved from Shell Technology Ventures Fund 1) combined Sensornet, Swellfix and WellTechnology.",
      achievements: [
        "Tripled Sensornet's annual revenue in the Americas, taking a consistently EBITDA-negative business to cash-flow positive.",
        "Identified a high-temperature gap in the fibre-optic DTS product line and directed four companies in developing a new sensing package for Cyclic Steam Stimulation; won and delivered the CNRL tender at strong gross margin and opened talks with three more operators.",
        "Represented all Tendeka companies in Canada (Sensornet, Swellfix, Flotech, Well Technology and FloQuest), winning instrumented completion work with clients including Shell, CNRL, Chevron and Imperial Oil."
      ],
      roles: [
        {
          title: "Regional Manager Canada and Strategic Relationship Manager", dates: "2009 to 2010",
          details: [
            { tags: "B", text: "Wrote and delivered the annual regional business plan, covering sales, marketing, operations, technical requirements and new products." },
            { tags: "B", text: "Contributed to Tendeka's expansion into South America, presenting new well construction and monitoring technologies to clients including YPF, Ecopetrol and Pemex, in Spanish." },
            { tags: "L", text: "Contributed to the successful merger of four companies in the Kenda Capital portfolio." },
            { tags: "B", text: "Built and kept relationships with suppliers, partners and agents across the region." }
          ]
        },
        {
          title: "Vice President, Sensornet North and South America", dates: "2008 to 2009",
          details: [
            { tags: "LT", text: "As the sole employee in North and South America, directed hands-on installation and support of instrumented completions, including a four-week installation campaign with the operating partner's crews." },
            { tags: "B", text: "Created the regional strategic plan and budget, met sales targets every year and repaired client relationships damaged under previous management." },
            { tags: "T", text: "Developed and marketed novel conveyance techniques and analysis products for fibre-optic Distributed Temperature Sensing (DTS) in thermal, heavy oil and unconventional gas wells." },
            { tags: "B", text: "Exhibited at the Offshore Technology Conference (Houston) and SPE Rocky Mountain Technology Conference (Denver) in 2009." }
          ]
        }
      ]
    },
    {
      company: "ConocoPhillips", location: "Calgary", logo: "img/logoConocoPhillipsTranparent.png",
      dates: "2007 to 2008",
      summary: "Recruited into ConocoPhillips Canada's Exploration Technical Excellence group as an internal petrophysics consultant, giving asset and resource assessment teams the analysis behind their drilling, completion and land decisions, with a focus on unconventional gas.",
      achievements: [
        "Provided the petrophysical resource assessment, built from about 1,700 well-log sets and core from 95 to 100 wells, behind a $56M Montney land purchase in 2007."
      ],
      roles: [{
        title: "Senior Petrophysicist", dates: "2007 to 2008",
        details: [
          { tags: "T", text: "Internal consultant to asset and resource assessment teams, from single-well drill and workover evaluations to field studies of thousands of wells." },
          { tags: "T", text: "Specialized in unconventional gas: tight gas, shale gas and coal bed methane." },
          { tags: "T", text: "Mastered GEOLOG, including proprietary workflows and writing Loglan code." }
        ]
      }]
    },
    {
      company: "Schlumberger", location: "International Locations", logo: "img/logoSchlumbergerTranparent.png",
      dates: "2000 to 2006",
      summary: "Progressed from wireline field engineer trainee to General Field Engineer and Engineer in Charge across Saudi Arabia, Kuwait, the UAE and Oman, then moved to Calgary to run major wireline sales accounts and Canadian field engineer recruiting.",
      achievements: [
        "As Engineer in Charge for TOTAL's Abu Al Bukhoosh field, ran sales, rig and rigless wireline operations, logistics and service quality reviews with TOTAL's executive team.",
        "As Wireline Sales Engineer, took a major client from the 75% contractual minimum to 100% market share while raising prices 15%.",
        "As recruiter, beat record-setting 2006 hiring goals while cutting six-month attrition to under 10%."
      ],
      roles: [
        {
          title: "Field Engineer Recruiter", place: "Calgary", dates: "2006",
          details: [
            { tags: "L", text: "Promoted by the global OFS HR manager to fill the Field Engineer, Product Centre graduate and intern programs in Canada." },
            { tags: "L", text: "Assessed about 1,500 candidates, ran over 300 first interviews and made daily hiring decisions." },
            { tags: "B", text: "Marketed Schlumberger as employer of choice to university faculties and student groups, presenting to groups of 15 to 200." },
            { tags: "L", text: "Ran the internship program: sourcing, placement, team building, follow-up and scholarship project evaluation." }
          ]
        },
        {
          title: "Wireline Technical Sales Engineer", place: "Calgary", dates: "2004 to 2006",
          details: [
            { tags: "B", text: "Grew top-line revenue from named accounts from CAD 9.5M to CAD 12.5M." },
            { tags: "B", text: "Introduced three new technologies to accounts through focused value selling, across international oil companies, Canadian majors and small operators." },
            { tags: "B", text: "Won back image log processing work by improving field service quality." },
            { tags: "BT", text: "Reintroduced magnetic resonance logging to a major client through a successful project and a presentation to 75 technical professionals." },
            { tags: "L", text: "Mentored three oilfield services technical sales professionals from new to proficient." }
          ]
        },
        {
          title: "Engineer in Charge – TOTAL", place: "Abu Dhabi, United Arab Emirates", dates: "2003 to 2004",
          details: [
            { tags: "B", text: "Primary responsibility for TOTAL, with additional work for ADMA, ZADCO and Bunduq offshore." },
            { tags: "L", text: "Selected for the role on the strength of client relationships, field service quality and informal leadership among peers." },
            { tags: "B", text: "Changed TOTAL's view of Schlumberger service from troublesome to slick through technical proficiency and customer-service basics." },
            { tags: "T", text: "Introduced tractor-conveyed logging and cased-hole resistivity measurements to the field." },
            { tags: "T", text: "Improved service quality through strict SOP adherence and full HSE hazard reporting and remediation." },
            { tags: "T", text: "Recovered differentially stuck casing guns." },
            { tags: "L", text: "Moved the wireline unit, explosives bunker and doghouse between rigs on time and on budget." }
          ]
        },
        {
          title: "General Field Engineer", place: "Abu Dhabi, United Arab Emirates", dates: "2003 to 2004",
          details: [
            { tags: "T", text: "Passed General Field Engineer technical, management, personnel and finance examinations." },
            { tags: "T", text: "Temporary assignment to Fahud, Oman (land operations)." },
            { tags: "T", text: "Completed and presented an R&D project on the effects of sensor sub misalignment in the Ultrasonic Imaging Tool." }
          ]
        },
        {
          title: "Senior Field Engineer", place: "Abu Dhabi, United Arab Emirates", dates: "2002 to 2003",
          details: [
            { tags: "T", text: "Ran the first successful Cased Hole Formation Resistivity measurement in the United Arab Emirates." }
          ]
        },
        {
          title: "Field Engineer", place: "Ahmadi, Kuwait", dates: "2002",
          details: [
            { tags: "T", text: "Ran the first successful Cased Hole Formation Resistivity measurement in Kuwait, after field-tester training at Schlumberger's R&D headquarters in Clamart, France." }
          ]
        },
        {
          title: "Field Engineer", place: "Al Khobar, Saudi Arabia", dates: "2000 to 2002",
          details: [
            { tags: "T", text: "Logged the first well in the Hail region of Saudi Arabia in living memory." },
            { tags: "T", text: "Seconded offshore to Khafji, Saudi Arabia." },
            { tags: "LT", text: "Delivered safe, high-quality measurements with diverse crews in challenging conditions, with expertise in downhole electronics, nuclear source handling and explosives." },
            { tags: "T", text: "Ran a dual-dogleg open-hole breakout job including imaging, formation testing and walkaway seismic; field-tested Seismic While Drilling." }
          ]
        },
        {
          title: "Field Engineer Trainee", place: "Shreveport, Louisiana, USA", dates: "2000",
          details: []
        }
      ]
    },
    {
      company: "Atomic Energy of Canada Ltd.", location: "International Locations", logo: "img/logoAECL-Stacked-BlueTranparent.png",
      dates: "1996 to 2000",
      summary: "Began as an intern at Chalk River Laboratories, then joined Reactor Services to research, build, inspect and repair CANDU nuclear fuel channel components in Canada and Romania.",
      achievements: [
        "Set a world record, at the time, for CANDU 6 fuel channel component installation at Cernavoda Unit 2, Romania.",
        "Designed, fabricated, bench-tested and shipped an emergency fuel channel end-cap sealing assembly in 10 days."
      ],
      roles: [
        {
          title: "Reactor Services Engineer", place: "Mississauga", dates: "1997 to 2000",
          details: [
            { tags: "T", text: "Designed, simulated, built, instrumented and reported on a long-term R&D project for CANDU 6 30-year retube operations, proving through research and testing that fuel channels could be replaced to double plant life." },
            { tags: "T", text: "Built out two SLARette fuel channel inspection systems for Wolsong, Korea, built to ASME Section III in AECL's own machine and fabrication shop." },
            { tags: "T", text: "Worked with nuclear regulators and standards bodies including TSSA, CSA and Romania's National Commission for Nuclear Activities." },
            { tags: "T", text: "Completed a forensic engineering study on primary heat transport seal fluid bypass." },
            { tags: "T", text: "Revised and published the CANDU 6 Fuel Channel Installation Manual." },
            { tags: "T", text: "Introduced CAE tools (SolidWorks, Pro/ENGINEER, ANSYS) to AECL Reactor Services." },
            { tags: "B", text: "Single point of contact on multiple Ontario Hydro emergency repair projects." },
            { tags: "T", text: "Designed and fabricated ASME Boiler & Pressure Vessel Code Section III components for emergency service work, and advised on their installation." },
            { tags: "T", text: "Led design, procurement and fabrication for a nuclear fuel channel inspection system." }
          ]
        },
        {
          title: "Supervisor, Sub-Assembly and Components", place: "Cernavoda, Romania", dates: "1999",
          details: [
            { tags: "L", text: "Part of a 9-person AECL crew leading about 75 Romanian trades people." },
            { tags: "L", text: "Solely responsible for fuelling machine room channel installation." }
          ]
        },
        {
          title: "Supervisor, Calandria Restoration", place: "Cernavoda, Romania", dates: "1998",
          details: []
        },
        {
          title: "Intern, Fluid Sealing Technology Unit", place: "Chalk River, Ontario", dates: "1996",
          details: [
            { tags: "T", text: "Identified the failure mode of a primary heat transport pump seal." },
            { tags: "T", text: "Wrote code to analyze seal test rig data from LabVIEW files." },
            { tags: "L", text: "Also tutored students at the Deep River Science Academy." }
          ]
        }
      ]
    }
  ],

  credentials: [
    { name: "Engineers & Geoscientists British Columbia", detail: "Professional Engineer", dates: "2025 to Present", logo: "img/logoEGBCMark.png", logoSize: "lg" },
    { name: "Association of Professional Engineers and Geoscientists of Alberta", detail: "Professional Engineer, Life Member", dates: "2007 to Present", logo: "img/logoAPEGAMark.png", logoSize: "lg" },
    { name: "Professional Engineers Ontario", detail: "Professional Engineer", dates: "2000 to Present", logo: "img/logoPEOMark.png", logoSize: "lg" },
    { name: "University of Alberta", detail: "Bachelor of Science, Mechanical Engineering", dates: "1997", logo: "img/logoUniversityOfAlbertaEngineeringTranparent.png" },
    { name: "Acadia University", detail: "Certificate of Applied Science, Engineering", dates: "1993", logo: "img/logoAcadiaUniversityEngineeringTranparent.png" }
  ],

  volunteering: [
    { name: "Greater Vancouver Floating Home Co-op (at Spruce Harbour Marina)", detail: "Secretary", dates: "2024 to 2026", logo: "img/logoSpruceHarbour.svg" },
    { name: "Engineers Canada", detail: "Member of Autonomous Systems Advisory Group", dates: "2020 to 2021", logo: "img/logoEngineersCanada.png" },
    { name: "Canadian Progress Club – Calgary Downtown Chapter", detail: "Board member: President, Vice President, House Chair and Dogie Do Rodeo Sponsorship Chair; Man of the Year", dates: "2006 to 2011", logo: "img/logoCanadianProgressClubMark.png", logoSize: "lg" },
    { name: "Big Brothers and Big Sisters of Calgary & Area", detail: "Big Brother", dates: "2008 to 2013", logo: "img/logoBBBSCalgary.png" },
    { name: "GeoConvention Partnership", detail: "2015 Session Co-Chair: New Ideas in Western Canadian Resource Plays", dates: "2014 to 2015", logo: "img/logoGeoConventionPartnershipTransparent.png" }
  ],

  golf: [
    { name: "University Golf Club", detail: "Non-Equity Member · Vancouver", dates: "2024 to Present", logo: "img/logoUniversityGolfClub.png" },
    { name: "Alberta Golf", detail: "Public Member", dates: "2021 to 2022", logo: "img/logoAlbertaGolf.png" },
    { name: "Pinebrook Golf & Country Club", detail: "Annual Member · Calgary", dates: "2020", logo: "img/logoPinebrook.png" },
    { name: "Silver Springs Golf & Country Club", detail: "Annual Member · Calgary", dates: "2019", logo: "img/logoSilverSprings.png" },
    { name: "Bearspaw Country Club", detail: "Equity Member · Calgary", dates: "2014 to 2018", logo: "img/logoBearspawMark.png", logoSize: "lg" },
    { name: "Lynx Ridge Golf Club", detail: "Annual Member · Calgary", dates: "2010 to 2014", logo: "img/logoLynxRidge.png" }
  ],

  competitiveGolf: [
    { group: "Vancouver Golf Tour", rows: [
      { name: "RCC Amateur Invitational", detail: "Richmond Country Club", dates: "Sep 2025" },
      { name: "Odlum Brown Vancouver Open", detail: "McCleery, Langara and Fraserview", dates: "Aug 2025", url: "https://www.golfgenius.com/v2tournaments/4287364?called_from=widgets%2Ftournament_results&player_stats_for_portal=true&round_index=3" },
      { name: "Meadow Gardens Open", detail: "Meadow Gardens Golf Club", dates: "Jul 2025", url: "https://www.golfgenius.com/v2tournaments/4220643?called_from=widgets%2Ftournament_results&player_stats_for_portal=true&round_index=2" },
      { name: "UGC Amateur Championship", detail: "University Golf Club", dates: "Jun 2025", url: "https://www.golfgenius.com/v2tournaments/4189589?called_from=widgets%2Ftournament_results&player_stats_for_portal=true&round_index=1" }
    ] },
    { group: "Alberta Golf", rows: [
      { name: "Alberta Men's Mid-Master Championship", detail: "The Canal at Delacour Golf Club", dates: "Sep 2021", url: "https://www.golfgenius.com/pages/7201800740824729707" },
      { name: "Alberta Open Qualifier", detail: "Coloniale Golf Club", dates: "Jun 2020" },
      { name: "Alberta Open Qualifier", detail: "Serenity Golf Club", dates: "Jun 2020" },
      { name: "Alberta Open Championship", detail: "Trestle Creek Golf Resort", dates: "Jun 2019" },
      { name: "Alberta Men's Mid-Amateur Championship", detail: "Glendale Golf & Country Club", dates: "Jun 2018" },
      { name: "Alberta Men's Amateur Qualifier (Central)", detail: "Olds Golf Club", dates: "May 2018" },
      { name: "Alberta Men's Amateur Qualifier (Central)", detail: "Olds Golf Club", dates: "Jun 2017" },
      { name: "Alberta Men's Mid-Amateur Championship", detail: "Ponoka Golf Club", dates: "Jun 2016" },
      { name: "Alberta Men's Amateur Qualifier (Calgary)", detail: "Silver Springs Golf & Country Club", dates: "Jun 2016" }
    ] },
    { group: "Calgary Golf Association", rows: [
      { name: "104th Calgary City Amateur", detail: "Highwood Golf & Country Club and Strathmore", dates: "Aug 2021" },
      { name: "CGA City Medalist", detail: "River's Edge Golf Club", dates: "Jul 2021" },
      { name: "103rd Calgary City Amateur", detail: "Highwood Golf & Country Club", dates: "Aug 2020" },
      { name: "CGA City Medalist", detail: "Valley Ridge Golf Club", dates: "Jul 2020" },
      { name: "102nd Calgary City Amateur", detail: "Inglewood Golf & Curling Club", dates: "Aug 2019" },
      { name: "101st Calgary City Amateur", detail: "Elbow Springs Golf Club", dates: "Aug 2018" },
      { name: "100th Calgary City Amateur", detail: "Turner Valley Golf Club", dates: "Aug 2017" },
      { name: "99th Calgary City Amateur", detail: "Collicutt Siding Golf Club", dates: "Aug 2016" }
    ] },
    { group: "Alberta Golf Tour", rows: [
      { name: "Gramblicka Calgary Premier Open", detail: "Priddis Greens Golf & Country Club", dates: "Aug 2020" },
      { name: "Edmonton Premier Open", detail: "Blackhawk Golf Club", dates: "Jul 2020" }
    ] }
  ],

  training: [
    { tags: "LT", name: "ICAM Lead Investigator Training (Incident Cause Analysis Method)", detail: "SafetyWise · Portland · 24 hours", dates: "2024" },
    { tags: "T", name: "Web Development Foundations", detail: "The Odin Project · Online · 80 hours", dates: "2021" },
    { tags: "T", name: "Autosol Communications Manager (ACM) Software", detail: "Autosol · Calgary · 16 hours", dates: "2020" },
    { tags: "T", name: "Techlog Fundamentals for Data Managers", detail: "Schlumberger · Calgary · 24 hours", dates: "2014" },
    { tags: "T", name: "Petrophysics of Unconventional Reservoirs", detail: "PetroSkills, Carl Sondergeld · Calgary · 40 hours", dates: "2013" },
    { tags: "T", name: "geoSCOUT Log Templates and LAS", detail: "Geologic Systems · Calgary · 8 hours", dates: "2013" },
    { tags: "T", name: "geoSCOUT twinGram and Cross-section", detail: "Geologic Systems · Calgary · 16 hours", dates: "2012" },
    { tags: "T", name: "Facies Architecture and Sequence Stratigraphy of Clastic Depositional Systems (field seminar)", detail: "Enerplus, Gus Gustason · Utah field locations · 40 hours", dates: "2012 to 2015" },
    { tags: "T", name: "Geomechanics Theory and Application", detail: "Enerplus, Amy Fox (Canadian Discovery) · Calgary · 16 hours", dates: "2012 to 2015" },
    { tags: "T", name: "Analyzing Ancient Logs", detail: "E.R. Crain · Calgary · 8 hours", dates: "", range: "2012 to 2015", rangeSource: "LinkedIn: associated with Enerplus" },
    { tags: "T", name: "Quantitative Log Analysis in Conventional Reservoirs", detail: "E.R. Crain · Calgary · 8 hours", dates: "", range: "2012 to 2015", rangeSource: "LinkedIn: associated with Enerplus" },
    { tags: "T", name: "Recognition & Analysis of Fractured Reservoirs", detail: "Paul MacKay · Calgary · 16 hours", dates: "", range: "2012 to 2015", rangeSource: "LinkedIn: associated with Enerplus" },
    { tags: "T", name: "Gravity and Magnetic Geophysical Methods", detail: "Henry Lyatsky · Calgary · 8 hours", dates: "", range: "2012 to 2015", rangeSource: "LinkedIn: associated with Enerplus" },
    { tags: "T", name: "Practical Water Analysis Interpretation", detail: "Opus Petroleum Engineering · Calgary · 16 hours", dates: "", range: "2012 to 2015", rangeSource: "LinkedIn: associated with Enerplus" },
    { tags: "T", name: "Structural Geology (self study)", detail: "Cambridge University, based on Haakon Fossen's textbook · Online · 80 hours", dates: "", range: "2012 to 2015", rangeSource: "LinkedIn: associated with Enerplus" },
    { tags: "B", name: "Advanced Business Development Skills Workshop", detail: "Gary Waldron and Associates · Calgary · 16 hours", dates: "", range: "2010 to 2012", rangeSource: "LinkedIn: associated with Calmena" },
    { tags: "B", name: "New Business Development Skills Program", detail: "Gary Waldron and Associates · Calgary · 16 hours", dates: "2011" },
    { tags: "B", name: "Advanced Selling Skills Program", detail: "Gary Waldron and Associates · 32 hours", dates: "2011" },
    { tags: "T", name: "SPE Well Completions and Workover Design", detail: "RPS Energy · Calgary · 40 hours", dates: "2010" },
    { tags: "BT", name: "Capturing Opportunities in Shale Gas Symposium", detail: "Canadian Institute · Calgary · 40 hours", dates: "2008" },
    { tags: "BT", name: "Risk Analysis, Prospect Evaluation and Exploration Economics", detail: "Rose and Associates · Calgary · 40 hours", dates: "2007" },
    { tags: "T", name: "Geology of the Western Canadian Sedimentary Basin", detail: "Ayrton Exploration · Calgary · 40 hours", dates: "2007" },
    { tags: "T", name: "Geolog Basics", detail: "Paradigm · Calgary · 24 hours", dates: "2007" },
    { tags: "T", name: "Petrosys Basics and Mapping", detail: "ConocoPhillips · Calgary · 40 hours", dates: "2007" },
    { tags: "LB", name: "Oilfield Services Finance (OFS 4)", detail: "Schlumberger · Caracas, Venezuela · 40 hours", dates: "2006" },
    { tags: "L", name: "Recruiting and Presentation Skills", detail: "Schlumberger · Houston, USA · 40 hours", dates: "2006" },
    { tags: "B", name: "Negotiating for Business Results", detail: "Gary Waldron and Associates · Calgary · 40 hours", dates: "2005" },
    { tags: "B", name: "Strategic Sales Plan Training", detail: "Calgary · 24 hours", dates: "2005" },
    { tags: "B", name: "Bid Preparation Workshop", detail: "Schlumberger, J.P. Amlin · Calgary · 16 hours", dates: "2005" },
    { tags: "B", name: "Business Development Skills Workshop", detail: "Gary Waldron and Associates · Calgary · 16 hours", dates: "2005" },
    { tags: "B", name: "Value Sales Training (Oilfield Services Sales)", detail: "Schlumberger, J.P. Amlin · Calgary · 80 hours", dates: "2004" },
    { tags: "T", name: "Borehole Seismic School", detail: "Schlumberger · Livingston, Scotland · 80 hours", dates: "2003" },
    { tags: "L", name: "Oilfield Services Personnel Management (OFS 3)", detail: "Schlumberger · Cairo, Egypt · 40 hours", dates: "2003" },
    { tags: "LB", name: "Oilfield Services Management Skills (OFS 2)", detail: "Schlumberger · Kuala Lumpur, Malaysia · 40 hours", dates: "2003" },
    { tags: "T", name: "Advanced Wireline Logging School (PEPTEC 2)", detail: "Schlumberger · Livingston, Scotland · 80 hours", dates: "2002" },
    { tags: "T", name: "Cased Hole Formation Resistivity Field Tester Training", detail: "Schlumberger · Clamart, France · 40 hours", dates: "2002" },
    { tags: "T", name: "Advanced Production Logging School", detail: "Schlumberger · Kellyville, USA · 80 hours", dates: "2002" },
    { tags: "T", name: "Wireline Logging School (PEPTEC 1)", detail: "Schlumberger · Airdrie · 400 hours", dates: "2000" },
    { tags: "T", name: "Oilfield Services Induction (OFS 1)", detail: "Schlumberger · Kellyville, Oklahoma, USA · 40 hours", dates: "Jul 2000" },
    { tags: "T", name: "Applied Finite Element Method of Analysis", detail: "University of Toronto · 40 hours", dates: "2000" },
    { tags: "T", name: "Quality Assurance Qualification Training", detail: "AECL · Mississauga · 16 hours", dates: "1999" },
    { tags: "T", name: "Group 3 Radiation Protection", detail: "AECL Radiation Protection Branch · Mississauga · 24 hours", dates: "1999" },
  ],

  memberships: [
    { name: "Society of Petroleum Engineers", detail: "Member", dates: "2000 to 2002, 2007 to 2019", logo: "img/logoSPE.png" },
    { name: "Society of Petrophysicists and Well Log Analysts", detail: "Member", dates: "2005 to 2011", logo: "img/logoSPWLA.png" },
    { name: "Canadian Well Logging Society", detail: "Member", dates: "2004 to 2011", logo: "img/logoCWLS.png" },
    { name: "American Society of Mechanical Engineers", detail: "Associate Member", dates: "2000 to 2011", logo: "img/logoASME.png" }
  ],

  languages: [
    { name: "English", detail: "Native" },
    { name: "Spanish", detail: "Former functional speaker for everyday and technical work, including presentations at YPF, Ecopetrol and Pemex" },
    { name: "Arabic", detail: "Former novice speaker for everyday activities" }
  ],

  awards: [
    { name: "Pathfinder Award", detail: "Scouts Canada and the Governor General of Canada", logo: "img/logoScoutsCanada.png" },
    { name: "Man of the Year", detail: "Canadian Progress Club – Calgary Downtown", logo: "img/logoCanadianProgressClubMark.png", logoSize: "lg" }
  ]
};
