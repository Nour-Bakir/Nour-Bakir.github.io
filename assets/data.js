// Portfolio content data (verified profile). Edit here to update the site.
    const PROJECTS = [
      {
        id: 1,
        title: 'Three-Phase Induction Motor Controller (V/f & SVPWM)',
        date: 'In Progress (2026–2027)',
        status: 'Graduation Project',
        affiliation: 'ECU',
        category: 'Power Electronics',
        overview: 'Graduation project implementing V/f control and Space Vector Pulse Width Modulation (SVPWM) for three-phase induction motor control.',
        specs: [
          'Scalar V/f control architecture to maintain constant air-gap flux across speed range.',
          'Space Vector Pulse Width Modulation (SVPWM) switching strategy for three-phase inverter drive.',
          'Designed for induction motor drive evaluation under ECU graduation project scope.'
        ],
        tools: ['V/f Control', 'SVPWM', 'Three-Phase Inverter', 'MATLAB/Simulink', 'Motor Drives'],
        team: 'Graduation Project — The Egyptian Chinese University (ECU).'
      },
      {
        id: 2,
        title: '4-Switch Bi-Directional Buck-Boost DC-DC Converter',
        date: 'May 2026',
        status: 'Completed',
        affiliation: 'Independent/ECU',
        category: 'Power Electronics',
        overview: 'Bi-directional 4-switch buck-boost DC-DC converter rated up to 50V, simulated in LTspice, breadboard-tested, and completed as a double-layer PCB layout.',
        specs: [
          'Operating voltage range up to 50V with 4-switch bi-directional topology.',
          'Power stage built with 4× IRFZ44N MOSFETs driven by 2× IR2110 high/low-side gate drivers.',
          'ESP32 control stage; validated via LTspice simulation, breadboard testing, and double-layer PCB layout.'
        ],
        tools: ['LTspice', 'IRFZ44N', 'IR2110', 'ESP32', 'Double-Layer PCB', 'Buck-Boost'],
        team: 'Independent / ECU Power Electronics.'
      },
      {
        id: 3,
        title: 'Wi-Fi Dual-Sensor Temperature Monitor',
        date: 'Dec 2026',
        status: 'Completed',
        affiliation: 'Independent',
        category: 'Embedded & IoT',
        overview: 'Compact wireless temperature monitoring node using an ESP32 and dual DS18B20 probes with a browser-based local Wi-Fi web dashboard.',
        specs: [
          'Interfaces two DS18B20 digital temperature probes with an ESP32 microcontroller.',
          'Serves a lightweight browser-based local Wi-Fi dashboard for live monitoring.'
        ],
        tools: ['ESP32', 'DS18B20', 'Wi-Fi Web Dashboard', 'Embedded C/C++'],
        team: 'Independent Project.'
      },
      {
        id: 4,
        title: 'Motorized Guillotine Window Lifting Mechanism',
        date: 'Sep–Nov 2026',
        status: 'Completed',
        affiliation: 'Applied / AluBakir Roots',
        category: 'Mechanical & EV',
        overview: 'Non-back-drivable drive train and motorized lifting mechanism engineered for a 130 kg vertical sliding (guillotine) architectural window assembly.',
        specs: [
          'Engineered to safely lift and hold a 130 kg vertical sliding window sash.',
          'Non-back-drivable drive train design for passive holding safety.'
        ],
        tools: ['Mechanical Drive Train', 'SolidWorks', 'Non-Back-Drivable Mechanism', 'AluBakir Roots'],
        team: 'Applied engineering rooted in AluBakir / Window Corner (founded 1976, Roxy, Heliopolis).'
      },
      {
        id: 5,
        title: 'Parabolic Trough Solar Collector & PCM Storage Tank',
        date: 'Nov 2026',
        status: 'Completed',
        affiliation: 'ECU',
        category: 'Renewable & Thermal',
        overview: 'Solar thermal parabolic trough collector paired with a double-walled Phase Change Material (PCM) thermal storage tank.',
        specs: [
          '1m × 1m parabolic trough aperture with a 10 cm focal length.',
          '0.4 mm reflector sheet mounted over laser-cut structural ribs.',
          '3/4-inch copper receiver pipe integrated with a double-walled PCM thermal storage tank.'
        ],
        tools: ['Parabolic Trough', 'PCM Storage', 'Laser Cutting', 'Copper Receiver', 'Solar Thermal'],
        team: 'The Egyptian Chinese University (ECU).'
      },
      {
        id: 6,
        title: 'Bare-Metal Fingerprint Login & Enrollment System',
        date: 'Sep 2026',
        status: 'Completed',
        affiliation: 'IMT School',
        category: 'Embedded & IoT',
        overview: 'ATmega32-based fingerprint authentication and enrollment system built with bare-metal register-level C drivers (no high-level HAL libraries). Explicitly developed under the IMT School Embedded Systems Diploma (not ECU).',
        specs: [
          'ATmega32 microcontroller interfaced via UART with the DY50 optical fingerprint sensor.',
          'Written using bare-metal register-level C drivers (GPIO, LCD, Keypad, Timers, ADC, UART) without high-level HAL libraries.',
          'Explicitly labeled IMT School Diploma project (not ECU).'
        ],
        tools: ['ATmega32', 'Bare-Metal C', 'UART', 'DY50 Sensor', 'Register-Level Drivers'],
        team: 'IMT School Diploma. Co-authors: Mohamed Omar, Ibrahim Hossam.'
      },
      {
        id: 7,
        title: 'Double-Layer ESP32 Multi-Purpose IoT PCB',
        date: 'Oct–Dec 2025',
        status: 'Completed',
        affiliation: 'ARU Group',
        category: 'Embedded & IoT',
        overview: 'Designed a double-layer multi-purpose ESP32 IoT printed circuit board in EasyEDA during a 3-month Hardware & R&D internship.',
        specs: [
          'Full PCB R&D cycle covering schematic capture, layout, and design verification.',
          'Applied Design for Manufacturing & Assembly (DFM/DFA) principles.',
          'Double-layer PCB layout completed in EasyEDA.'
        ],
        tools: ['EasyEDA', 'ESP32', 'Double-Layer PCB', 'DFM / DFA'],
        team: 'ARU Group — 3-Month Hardware & R&D Internship.'
      },
      {
        id: 8,
        title: 'Aquaponics Solar Thermal Heating & Insulation Study',
        date: 'Mar 2026',
        status: 'Completed',
        affiliation: 'ECU',
        category: 'Renewable & Thermal',
        overview: 'Solar thermal heating architecture, tank insulation design, and business case study for ECU\'s outdoor aquaponics site (university-owned tanks).',
        specs: [
          'Thermal heating architecture and insulation design for outdoor university-owned tanks.',
          'Techno-economic business case analysis for ECU\'s aquaponics site.'
        ],
        tools: ['Solar Thermal', 'Insulation Design', 'Business Case', 'Thermal Analysis'],
        team: 'Collaborators: Marwan Hafez, Ahmed Walid, Malak Mahmoud, Malak Abdelsalam, Shaimaa Ezz, Salma.'
      },
      {
        id: 9,
        title: 'Analog Temperature-Controlled Fan Circuit',
        date: 'Jan 2026',
        status: 'Completed',
        affiliation: 'ECU',
        category: 'Power Electronics',
        overview: 'Fully analog closed-loop fan speed controller utilizing a thermistor divider, difference amplifier, 555 timer PWM generator, and MOSFET power stage.',
        specs: [
          'Thermistor voltage divider front-end sensing temperature variation.',
          'LM358 difference amplifier conditioning the error signal.',
          '555 timer PWM stage driving an IRFZ44N MOSFET fan control switch.'
        ],
        tools: ['LM358', '555 Timer', 'IRFZ44N', 'Thermistor', 'Analog PWM'],
        team: 'Collaborators: Mohamed Hatem, Mohamed Farouk, Mohamed Mokhtar.'
      },
      {
        id: 10,
        title: 'Solar Thermal Water Desalination Unit',
        date: 'Dec 2025',
        status: 'Completed',
        affiliation: 'ECU',
        category: 'Renewable & Thermal',
        overview: 'Solar Energy 1 engineering project presented to the ECU faculty evaluation panel.',
        specs: [
          'Solar thermal water desalination architecture and experimental concept.',
          'Presented to faculty evaluation panel for formal academic review.'
        ],
        tools: ['Solar Thermal', 'Desalination', 'Energy Systems'],
        team: 'Faculty panel: Prof. Hady H. Fayek, Dr. Sherin Mostafa, Dr. Nourhan, Dr. Mohamed, Dr. Amr; supervised with Eng. Omar Abo El-Enein.'
      },
      {
        id: 11,
        title: 'Office Building Electrical Distribution Design',
        date: 'Jun 2025 – Present',
        status: 'Ongoing',
        affiliation: 'COMMA',
        category: 'Power Systems',
        overview: 'Led a 7-person team executing a comprehensive electrical distribution design for an office building under the Professional Electrical Distribution Diploma.',
        specs: [
          'Lighting, socket layouts, transformer, RMU, PFC, ATS, UPS, and generator sizing.',
          'Single-line diagrams (SLDs) and load calculations.',
          'Executed using DIALux evo, ETAP, and brief exposure to Revit.'
        ],
        tools: ['ETAP', 'DIALux evo', 'Revit (brief)', 'SLDs', 'RMU / PFC / ATS / UPS'],
        team: 'Team Lead (7-person team) — COMMA Professional Electrical Distribution Diploma.'
      },
      {
        id: 12,
        title: 'PID-Controlled Cooling & Renewable DC Microgrid',
        date: 'Jul 2025',
        status: 'Completed',
        affiliation: 'ECU',
        category: 'Renewable & Thermal',
        overview: 'PID-controlled 4-fan cooling system integrated with dual PV arrays, 18650 Li-ion battery storage, and 4-channel relay power management.',
        specs: [
          'PID-controlled 4-fan thermal regulation loop.',
          'Dual PV arrays supplying an 18650 Li-ion battery storage bank.',
          '4-channel relay power management switching architecture.'
        ],
        tools: ['PID Control', 'PV Arrays', '18650 Li-ion', '4-Channel Relay', 'DC Microgrid'],
        team: 'Collaborators: Ahmed Soliman, Marwan Hafez. Mentors: Prof. Hady H. Fayek, Eng. Kyrollos.'
      },
      {
        id: 13,
        title: 'Electric Motorcycle Conversion & Kart Cruise Control',
        date: 'Jan 2025 – 2026',
        status: 'Completed',
        affiliation: 'ECU',
        category: 'Mechanical & EV',
        overview: 'Led a 30-student team retrofitting a gasoline motorcycle into an EV (6% under estimated budget). Also designed an ESP32 cruise control circuit for an electric kart retrofit (no power electronics in the kart electrification) and wired a battery swapping station power circuit.',
        specs: [
          '1.2 kW BLDC motor and custom 1 kWh Li-ion battery pack for the motorcycle retrofit.',
          'Delivered 6% under estimated project budget while leading 30 students.',
          'Custom ESP32 cruise control circuit for electric kart retrofit (note: no power electronics in the kart electrification) and battery swapping station power wiring.'
        ],
        tools: ['1.2 kW BLDC', '1 kWh Li-ion', 'ESP32', 'EV Retrofit', 'Budget Leadership'],
        team: 'Team Lead (30 students). Mentors: Prof. Hady H. Fayek, Eng. Kyrollos.'
      },
      {
        id: 14,
        title: 'n8n AI Voice-to-Calendar Automation Agent',
        date: 'Late 2025 / Early 2026',
        status: 'Completed',
        affiliation: 'COMMA',
        category: 'Embedded & IoT',
        overview: 'Automated voice-to-calendar workflow built using n8n during the Act As Expert internship at Comma Learning Solutions.',
        specs: [
          'Automated workflow converting voice input into structured calendar events.',
          'Built using n8n automation nodes during the Act As Expert internship.'
        ],
        tools: ['n8n', 'Workflow Automation', 'Voice-to-Calendar'],
        team: 'Act As Expert Intern — Comma Learning Solutions.'
      }
    ];

    const TIMELINE = [
      {
        type: 'Education & Diplomas',
        badge: 'Education',
        title: 'B.Sc. in Electromechanical Engineering & Renewable Energy',
        org: 'The Egyptian Chinese University (ECU)',
        date: 'Expected July 2027',
        details: '5-year program (currently 5th year). CGPA: 3.51 / 4.00.'
      },
      {
        type: 'Workshops & Leadership',
        badge: 'Leadership',
        title: 'Branch Founding & Organization',
        org: 'ENERGETIC Student Club (ECU Branch)',
        date: 'Nov 2026',
        details: 'Establishing and organizing the branch, structuring technical and non-technical departments.'
      },
      {
        type: 'Education & Diplomas',
        badge: 'Diploma',
        title: 'Embedded Systems Diploma',
        org: 'IMT School',
        date: 'May 2026 – Sep 2026',
        details: 'Bare-metal C drivers for ATmega32 (GPIO, LCD, Keypad, Timers, ADC, UART).'
      },
      {
        type: 'Workshops & Leadership',
        badge: 'Workshop',
        title: '3-Week Hardware & PCB Prototyping Workshop',
        org: 'Mid-Year Break (Eng. Ahmed Ehab & Eng. Mohamed Amr)',
        date: 'Feb 2026',
        details: 'Analog thermistor fan circuit, CNC-milled USBasp & audio amplifier PCBs, SolidWorks 3D-printed assemblies, and laser-cut lantern.'
      },
      {
        type: 'Internships',
        badge: 'Internship',
        title: 'Act As Expert Intern',
        org: 'Comma Learning Solutions',
        date: 'Oct 2025 – Feb 2026',
        details: 'Self-taught ETAP simulations (load flow, short-circuit, motor starting current, relay coordination), n8n AI voice-to-calendar agent, and presented technical standards on street/sports lighting, electrical infrastructure, and healthcare electrical works (contributing presenter, not team coordinator).'
      },
      {
        type: 'Internships',
        badge: 'Internship',
        title: 'Hardware & R&D Intern',
        org: 'ARU Group',
        date: 'Oct 2025 – Dec 2025 (3 months)',
        details: 'Intensive PCB R&D cycle sessions, double-layer ESP32 IoT board in EasyEDA, and component-level power supply troubleshooting.'
      },
      {
        type: 'Internships',
        badge: 'Training / Internship',
        title: 'Substation Protection Trainee',
        org: 'Siemens Energy',
        date: 'Sep 2025',
        details: 'Hands-on exposure and training in substation protection systems.'
      },
      {
        type: 'Internships',
        badge: 'Internship',
        title: 'Technical Sales & Market Research Intern',
        org: 'AQMAAR',
        date: 'Aug 2025 (6 weeks)',
        details: 'Multiple projects highlighted by techno-economic feasibility and market research for space-based missions including the SIRB mission.'
      },
      {
        type: 'Education & Diplomas',
        badge: 'Diploma',
        title: 'Professional Electrical Distribution Diploma',
        org: 'COMMA',
        date: 'Started Jun 2025',
        details: 'Led a 7-person office building electrical distribution design (DIALux evo, ETAP, brief Revit).'
      },
      {
        type: 'Workshops & Leadership',
        badge: 'Course',
        title: 'Introductory Electrical Distribution Course',
        org: 'Schneider Electric Lab, Egyptian Engineers Syndicate',
        date: 'Apr – May 2025',
        details: 'Foundational training in electrical distribution equipment and system architecture.'
      },
      {
        type: 'Internships',
        badge: 'Industrial Training',
        title: 'Industrial Trainee',
        org: 'Arab Contractors',
        date: 'Aug 2024',
        details: 'Applied classic control concepts in an industrial environment.'
      },
      {
        type: 'Workshops & Leadership',
        badge: 'Workshops',
        title: 'Power Electronics Workshops',
        org: 'IEEE CU',
        date: 'Extracurricular',
        details: 'IEEE CU Power Electronics Workshops (listed strictly under Workshops, not Projects).'
      }
    ];

    const SKILLS = [
      {
        category: 'Power Electronics',
        items: [
          { name: 'LTspice', query: 'LTspice' },
          { name: 'MATLAB/Simulink', query: 'Simulink' },
          { name: 'Proteus', query: 'Power Electronics' },
          { name: 'V/f & SVPWM Control', query: 'SVPWM' },
          { name: 'IR2110 Gate Drivers', query: 'IR2110' },
          { name: 'Buck-Boost Converters', query: 'Buck-Boost' },
          { name: 'Analog PWM (LM358 / 555)', query: 'LM358' }
        ]
      },
      {
        category: 'Embedded & Firmware',
        items: [
          { name: 'Bare-Metal C (ATmega32)', query: 'ATmega32' },
          { name: 'ESP32', query: 'ESP32' },
          { name: 'C++', query: 'ESP32' },
          { name: 'Java (basics)', query: '' },
          { name: 'Arduino', query: 'Embedded' },
          { name: 'UART / ADC / Timers / GPIO', query: 'UART' },
          { name: 'n8n', query: 'n8n' }
        ]
      },
      {
        category: 'PCB & Prototyping',
        items: [
          { name: 'EasyEDA', query: 'EasyEDA' },
          { name: 'Altium Designer', query: 'PCB' },
          { name: 'Eagle', query: 'PCB' },
          { name: 'FlatCAM', query: 'PCB' },
          { name: 'CNC PCB Milling', query: 'PCB' },
          { name: '3D Printing', query: 'PCB' },
          { name: 'Laser Cutting (RDWorks)', query: 'laser' },
          { name: 'DFM / DFA', query: 'DFM' },
          { name: 'Power Supply Troubleshooting', query: 'ARU' }
        ]
      },
      {
        category: 'Power Systems',
        items: [
          { name: 'ETAP (Load Flow, Short-Circuit, Motor Starting, Relay Coordination)', query: 'ETAP' },
          { name: 'DIALux evo', query: 'DIALux' },
          { name: 'Revit (brief)', query: 'Revit' },
          { name: 'Transformer / RMU / PFC / ATS / UPS / Generator Sizing', query: 'RMU' },
          { name: 'SLDs', query: 'SLDs' }
        ]
      },
      {
        category: 'Mechanical CAD',
        label: 'Mechanical CAD & Structural Exploration',
        items: [
          { name: 'SolidWorks (incl. nonlinear simulation)', query: 'SolidWorks' },
          { name: 'AutoCAD', query: 'Mechanical' },
          { name: 'RDWorks', query: 'laser' },
          { name: 'RISA-3D & SkyCiv (explored)', query: '' }
        ]
      }
    ];

    const TERMINAL_CONTENT = {
      whoami: [
        { cmd: '$ whoami --profile', out: 'NourEldeen Ahmed Bakir (Nour Bakir)' },
        { cmd: '$ edu --status', out: 'Final-year (5th-year) student at The Egyptian Chinese University (ECU), CGPA 3.51/4.0, expected graduation July 2027.' },
        { cmd: '$ focus', out: 'V/f & SVPWM motor drives, bi-directional DC-DC converters, bare-metal ATmega32 C drivers, ETAP power studies, DFM/DFA PCB layout.' },
        { cmd: '$ next', out: 'Applying to Erasmus Mundus Joint Master Degree (EMJMD) Fall 2027 — E-PiCo+, REM PLUS 2, and STEPS.' }
      ],
      stack: [
        { cmd: '$ ls ./power-electronics', out: 'LTspice  MATLAB/Simulink  Proteus  V/f  SVPWM  IR2110  LM358/555' },
        { cmd: '$ ls ./embedded', out: 'Bare-Metal-C(ATmega32)  ESP32  UART/ADC/Timers/GPIO  C++  n8n' },
        { cmd: '$ ls ./pcb-prototyping', out: 'EasyEDA  Altium  Eagle  FlatCAM  CNC-Milling  3D-Print  RDWorks' },
        { cmd: '$ ls ./power-systems', out: 'ETAP  DIALux-evo  Revit(brief)  RMU/PFC/ATS/UPS  SLDs' }
      ],
      roadmap: [
        { cmd: '$ cat ./2026-2027.plan', out: '[1] Complete Three-Phase Induction Motor Controller (V/f & SVPWM)' },
        { cmd: '', out: '[2] Submit Kohler CH270 Simulink validation manuscript (FUOYE JET)' },
        { cmd: '', out: '[3] Graduate B.Sc. from ECU (Expected July 2027, CGPA 3.51)' },
        { cmd: '', out: '[4] Apply to EMJMD Fall 2027: E-PiCo+, REM PLUS 2, STEPS' }
      ],
      contact: [
        { cmd: '$ cat ./contact.env', out: 'EMAIL=nourbakir2@gmail.com' },
        { cmd: '', out: 'PHONE=+20 106 962 1530' },
        { cmd: '', out: 'LOCATION="Cairo, Egypt"' },
        { cmd: '', out: 'LINKEDIN=https://linkedin.com/in/NourBakir' }
      ]
    };

    const PROFILE_JSON = {
      name: 'NourEldeen Ahmed Bakir',
      display_name: 'Nour Bakir',
      location: 'Cairo, Egypt',
      contact: {
        email: 'nourbakir2@gmail.com',
        phone: '+20 106 962 1530',
        linkedin: 'https://linkedin.com/in/NourBakir',
        github: null
      },
      education: {
        university: 'The Egyptian Chinese University (ECU)',
        degree: 'B.Sc. in Electromechanical Engineering and Renewable Energy',
        program_length: '5 years (currently 5th year)',
        cgpa: 3.51,
        expected_graduation: 'July 2027'
      },
      target_masters_fall_2027: {
        scheme: 'Erasmus Mundus Joint Master Degree (EMJMD)',
        programs: ['E-PiCo+', 'REM PLUS 2', 'STEPS']
      },
      family_roots: 'AluBakir / Window Corner (architectural aluminum fabrication, founded 1976 in Roxy, Heliopolis)',
      early_spark: [
        '6th-grade Arduino course',
        'LEGO Mindstorms NXT robotics team: mo5tr3een ("inventors")',
        '10th-grade Java basics'
      ],
      projects_count: 14,
      projects: PROJECTS.map(p => ({
        title: p.title,
        date: p.date,
        category: p.category,
        affiliation: p.affiliation
      })),
      research_in_preparation: {
        title: 'Simulink Model Validation of a Kohler CH270 Spark-Ignition Engine',
        date: 'Nov 2026',
        target_journal: 'FUOYE Journal of Engineering and Technology'
      },
      languages: {
        Arabic: 'Native',
        English: 'Daily 10-min self-review voice notes while commuting to the gym',
        Mandarin_Chinese: 'University course + immersion (2-3 hrs/week), targeting HSK 2-3'
      }
    };

