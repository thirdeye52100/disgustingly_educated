import type { GrcModule } from '../types';

export const GRC_COMPLETED_ISC2_ARCHIVE: string[] = [
  'Oct 27 · ISC2 CC Domain 1: Security Principles (Session 1)',
  'Oct 28 · ISC2 CC Domain 1: Security Principles (Session 2)',
  'Oct 29 · ISC2 CC Domain 1: Security Principles (Session 3)',
  'Oct 30 · ISC2 CC Domain 1: Security Principles (Session 4)',
  'Oct 31 · ISC2 CC Domain 2: BC/DR & Incident Response (Session 1)',
  'Nov 1 · ISC2 CC Domain 2: BC/DR & Incident Response (Session 2)',
  'Nov 2 · ISC2 CC Domain 2: BC/DR & Incident Response (Session 3)',
  'Nov 3 · ISC2 CC Domain 3: Access Controls (Session 1)',
  'Nov 4 · ISC2 CC Domain 3: Access Controls (Session 2)',
  'Nov 5 · ISC2 CC Domain 3: Access Controls (Session 3)',
  'Nov 6 · ISC2 CC Domain 4: Network Security (Session 1)',
  'Nov 7 · ISC2 CC Domain 4: Network Security (Session 2)',
  'Nov 8 · ISC2 CC Domain 4: Network Security (Session 3)',
  'Nov 9 · ISC2 CC Domain 5: Security Operations (Session 1)',
  'Nov 10 · ISC2 CC Domain 5: Security Operations (Session 2)',
];

export const GRC_BOOTCAMP_MODULES: GrcModule[] = [
  {
    id: 'grc-m1',
    number: 1,
    title: 'Module 1: Security Foundations & Vocabulary',
    certAlignment: 'ISC2 CC Domain 1 · CompTIA Security+ SY0-701 1.0',
    overview:
      'Establishes precise practitioner vocabulary distinguishing governance, risk management, compliance, due care, due diligence, and non-repudiation.',
    sessions: [
      {
        id: 'grc-m1-s1',
        title: 'Session 1: Governance vs. Risk vs. Compliance & Due Care/Diligence',
        durationMin: 18,
        summary:
          'Separates executive direction (Governance), uncertainty quantification (Risk), and adherence to external/internal mandates (Compliance), anchored by legal standards of care.',
        diagramType: 'policy-hierarchy',
        sections: [
          {
            heading: '1. The Three Pillars of GRC in Practice',
            body: 'Governance sets organizational direction, risk appetite, and accountability from the board and executive leadership downward. Risk Management identifies, assesses, and treats threats to business objectives so residual risk stays inside that appetite. Compliance proves adherence to statutory laws (HIPAA, GDPR, SOX), contractual obligations (PCI-DSS), and internal security policies.',
            callout:
              'Practitioner Check: You can be 100% compliant on paper during an annual audit and still carry unacceptable unmitigated operational risk. Governance aligns both.',
          },
          {
            heading: '2. Due Diligence vs. Due Care',
            body: 'Due Diligence is the research and investigation performed to understand risks before acting (for example, conducting a vendor SOC 2 Type II review or vulnerability scan). Due Care is the reasonable action taken to protect assets once risks are known (for example, patching critical CVEs, enforcing MFA, and requiring least-privilege access).',
            callout:
              'Memory Anchor: Diligence = Detect & Research ("Do Detect"). Care = Correct & Protect ("Do Correct").',
          },
          {
            heading: '3. Authentication, Authorization, Accounting (AAA) & Non-Repudiation',
            body: 'Identification claims an identity (username); Authentication proves it (password + FIDO2 hardware key); Authorization determines permitted actions (RBAC/ABAC permissions); Accounting logs actions to an immutable audit trail. Non-repudiation ensures an actor cannot credibly deny having performed an action—achieved via cryptographic digital signatures (private-key signing + PKI) paired with tamper-evident logs, never via shared accounts.',
          },
        ],
        terms: [
          {
            term: 'Risk Appetite',
            controlRef: 'ISO 31000 / COSO ERM',
            definition: 'The broad amount and type of risk an organization is willing to pursue or retain to achieve strategic objectives.',
          },
          {
            term: 'Due Diligence',
            controlRef: 'ISC2 CC D1.2',
            definition: 'Continual research and investigation to identify threats, vulnerabilities, and third-party exposures.',
          },
          {
            term: 'Due Care',
            controlRef: 'ISC2 CC D1.2',
            definition: 'Prudent, reasonable protective action taken by a fiduciary or operator to safeguard people, data, and systems.',
          },
          {
            term: 'Non-Repudiation',
            controlRef: 'NIST SP 800-53 AU-10',
            definition: 'Assurance that the sender/actor of data is provided with proof of delivery and the recipient is provided with proof of the sender’s identity, so neither can later deny the transaction.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m1-1',
            prompt:
              'Before signing a SaaS payroll contract, an analyst reviews the vendor’s SOC 2 Type II report and penetration test summary. Which principle does this activity directly represent?',
            options: ['Due Care', 'Due Diligence', 'Non-Repudiation', 'Corrective Control'],
            answerIndex: 1,
            explanation:
              'Investigating and researching risk prior to committing resources or onboarding a vendor is Due Diligence. Acting on findings (e.g., enforcing contractual encryption) is Due Care.',
            topicTag: 'GRC M1: Foundations',
          },
          {
            id: 'q-grc-m1-2',
            prompt:
              'A finance director claims she never approved a $45,000 wire transfer. Which mechanism provides true cryptographic non-repudiation of her approval?',
            options: [
              'A shared department admin password stored in a locked safe',
              'A digital signature created with her individual PKI private key plus immutable audit logging',
              'An IP address log from the corporate office subnet',
              'Symmetric AES-256 encryption using a pre-shared key known to both parties',
            ],
            answerIndex: 1,
            explanation:
              'Asymmetric digital signatures tie the signature uniquely to the signer’s private key while allowing verification via the public certificate; symmetric shared keys cannot prove which party generated the ciphertext.',
            topicTag: 'GRC M1: Non-Repudiation',
          },
          {
            id: 'q-grc-m1-3',
            prompt:
              'Which GRC function is primarily responsible for establishing the organization’s enterprise risk appetite and chartering authority?',
            options: ['Compliance Testing', 'Governance', 'Incident Triage', 'Vulnerability Scanning'],
            answerIndex: 1,
            explanation:
              'Governance (Board and Executive Steering) sets risk appetite, strategic alignment, and policy authority.',
            topicTag: 'GRC M1: Governance',
          },
          {
            id: 'q-grc-m1-4',
            prompt:
              'Applying critical OS security patches within the 14-day SLA defined in your Vulnerability Management Standard is an execution of:',
            options: ['Due Care', 'Risk Acceptance', 'Deterrent Governance', 'Threat Attribution'],
            answerIndex: 0,
            explanation:
              'Patching known vulnerabilities to protect assets fulfills the duty of reasonable protection—Due Care.',
            topicTag: 'GRC M1: Due Care',
          },
          {
            id: 'q-grc-m1-5',
            prompt:
              'Why can shared administrator accounts ("admin@company.com") never satisfy SOX or ISO 27001 accountability requirements?',
            options: [
              'They require more than 16 characters',
              'They destroy individual attribution and non-repudiation in audit trails',
              'They prevent network firewalls from filtering traffic',
              'They increase cloud storage costs',
            ],
            answerIndex: 1,
            explanation:
              'Without unique user identification, accounting logs cannot attribute actions to a specific natural person, breaking accountability and non-repudiation.',
            topicTag: 'GRC M1: AAA',
          },
        ],
        socraticHints: [
          {
            keywords: ['diligence', 'care', 'difference'],
            guidance:
              'Ask yourself: Is the analyst *investigating/measuring* before or during oversight (Due Diligence), or *acting/implementing protection* a reasonable steward must take (Due Care)?',
          },
          {
            keywords: ['repudiation', 'signature', 'symmetric', 'hash'],
            guidance:
              'Think about who holds the key: if two people share a symmetric key or a password, either one could have created the message. What cryptographic tool uses a private key held by only *one* person?',
          },
          {
            keywords: ['appetite', 'tolerance', 'capacity'],
            guidance:
              'Appetite is the overarching strategic boundary set by the Board. Tolerance is the specific tactical variance allowed around an individual metric or control.',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m2',
    number: 2,
    title: 'Module 2: CIA Triad, Threats, Vulnerabilities & Attack Surfaces',
    certAlignment: 'ISC2 CC D1/D4 · Security+ SY0-701 2.0',
    overview:
      'Maps real-world incidents to Confidentiality, Integrity, and Availability impacts, and separates threat actors, threat vectors, vulnerabilities, and exposure.',
    sessions: [
      {
        id: 'grc-m2-s1',
        title: 'Session 1: CIA Triad Tradeoffs & Threat-Vulnerability Mechanics',
        durationMin: 20,
        summary:
          'Evaluates how threats exploit vulnerabilities across physical, digital, and human attack surfaces—and why misclassifying CIA primary impacts derails control selection.',
        diagramType: 'cia-triad',
        sections: [
          {
            heading: '1. Precision on the CIA Triad',
            body: 'Confidentiality prevents unauthorized disclosure (encryption, access control lists, data classification). Integrity prevents unauthorized or accidental modification and preserves authenticity (SHA-256 hashing, checksums, separation of duties, input validation). Availability ensures timely, reliable access for authorized users (redundancy, RAID/failover clusters, DDoS mitigation, tested backups).',
            callout:
              'Audit Trap: Ransomware is no longer purely an Availability attack—modern double-extortion exfiltrates data first (Confidentiality breach) and encrypts production volumes second (Availability breach).',
          },
          {
            heading: '2. Asset, Vulnerability, Threat, Likelihood, Impact',
            body: 'A Vulnerability is an internal weakness (e.g., an unpatched SQL injection flaw or an unlocked wiring closet). A Threat is an external or internal force capable of exploiting that weakness (e.g., an extortion syndicate or flash flood). Risk exists only at the intersection where a credible Threat can reach an unmitigated Vulnerability on a valued Asset.',
          },
        ],
        terms: [
          {
            term: 'Attack Surface',
            controlRef: 'NIST SP 800-160',
            definition: 'The sum of all reachable entry points (APIs, open ports, SaaS logins, third-party vendors, staff inboxes) where an unauthorized actor can try to enter or extract data.',
          },
          {
            term: 'Data Integrity',
            controlRef: 'NIST SP 800-53 SI-7',
            definition: 'Property that data has not been altered or destroyed in an unauthorized manner since creation, transit, or storage.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m2-1',
            prompt:
              'An attacker alters the routing and account numbers in an organization’s vendor master table without taking the ERP system offline or stealing customer records. Which pillar of the CIA triad was primarily compromised?',
            options: ['Confidentiality', 'Integrity', 'Availability', 'Redundancy'],
            answerIndex: 1,
            explanation:
              'Unauthorized modification of authoritative financial records directly violates Integrity.',
            topicTag: 'GRC M2: CIA Triad',
          },
          {
            id: 'q-grc-m2-2',
            prompt:
              'An S3 storage bucket left with public-read permissions on a non-sensitive static logo folder vs. a payroll database illustrates that risk requires:',
            options: [
              'Only a vulnerability, regardless of asset value or threat',
              'The intersection of threat, vulnerability, and asset impact',
              'Eliminating all internet connectivity',
              'Purchasing cyber insurance first',
            ],
            answerIndex: 1,
            explanation:
              'Risk is a function of Likelihood (Threat × Vulnerability) and Impact (Asset Value / Consequence).',
            topicTag: 'GRC M2: Threat Modeling',
          },
          {
            id: 'q-grc-m2-3',
            prompt:
              'Publishing SHA-256 checksums alongside downloadable software installers primarily protects:',
            options: ['Availability', 'Confidentiality', 'Integrity', 'Physical Perimeter'],
            answerIndex: 2,
            explanation:
              'Cryptographic hashes allow recipients to verify the binary was not tampered with (Integrity); hashes do not encrypt or hide the file.',
            topicTag: 'GRC M2: Hashing & Integrity',
          },
          {
            id: 'q-grc-m2-4',
            prompt:
              'Decommissioning unused legacy subdomains, closing unnecessary TCP ports, and revoking dormant vendor accounts is called:',
            options: ['Attack Surface Reduction', 'Risk Transference', 'Forensic Imaging', 'Non-Repudiation'],
            answerIndex: 0,
            explanation:
              'Removing reachable entry points directly shrinks the organization’s attack surface.',
            topicTag: 'GRC M2: Attack Surface',
          },
          {
            id: 'q-grc-m2-5',
            prompt:
              'In security architecture, an unpatched Apache library sitting on a server is classified as a:',
            options: ['Threat Actor', 'Vulnerability', 'Compensating Control', 'Risk Appetite'],
            answerIndex: 1,
            explanation:
              'A software flaw or misconfiguration is a vulnerability; the exploit script or attacker targeting it is the threat vector/actor.',
            topicTag: 'GRC M2: Vocabulary',
          },
        ],
        socraticHints: [
          {
            keywords: ['hash', 'sha', 'encrypt', 'integrity'],
            guidance:
              'Remember: Hashing is one-way—anyone can still read the file, so it gives zero Confidentiality. What does comparing a before-and-after SHA-256 digest prove?',
          },
          {
            keywords: ['threat', 'vulnerability', 'risk'],
            guidance:
              'Ask: Is it an internal weakness we own and can patch/harden (Vulnerability), or an actor/event acting upon that weakness (Threat)?',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m3',
    number: 3,
    title: 'Module 3: Risk Management Fundamentals',
    certAlignment: 'ISACA CRISC D1–D2 · NIST SP 800-30 / ISO 27005',
    overview:
      'Covers qualitative vs. quantitative risk calculation (SLE, ARO, ALE), inherent vs. residual risk, risk registers, and the four risk treatment responses.',
    sessions: [
      {
        id: 'grc-m3-s1',
        title: 'Session 1: Quantitative Risk (SLE/ARO/ALE), Residual Risk & Treatment',
        durationMin: 22,
        summary:
          'Calculates annualized loss expectancy to justify control spend and distinguishes Mitigation, Avoidance, Transference, and formal Acceptance.',
        diagramType: 'risk-matrix',
        sections: [
          {
            heading: '1. Quantitative Risk Formulas You Must Know Cold',
            body: 'Asset Value (AV) × Exposure Factor (EF, percentage of asset lost in one event) = Single Loss Expectancy (SLE). Multiply SLE by Annualized Rate of Occurrence (ARO, expected events per year) to get Annualized Loss Expectancy (ALE = SLE × ARO). A control is financially justified when (ALE_before − ALE_after) − Annual_Control_Cost > 0.',
            callout:
              'Worked Example: A $200,000 warehouse server cluster (AV) faces a cooling failure causing 25% damage (EF = 0.25) -> SLE = $50,000. If it happens once every 5 years (ARO = 0.20), ALE = $50,000 × 0.20 = $10,000/yr.',
          },
          {
            heading: '2. Inherent Risk, Controls, and Residual Risk',
            body: 'Inherent Risk is raw exposure assuming no controls exist. After applying controls, remaining exposure is Residual Risk. If Residual Risk ≤ Risk Appetite, leadership signs off (Risk Acceptance). Otherwise, management must Mitigate (add controls), Transfer/Share (insurance, SLA indemnities—note: legal accountability rarely transfers!), or Avoid (exit the risky activity altogether).',
          },
        ],
        terms: [
          {
            term: 'SLE (Single Loss Expectancy)',
            controlRef: 'CRISC / CISSP',
            definition: 'AV × EF — expected monetary loss from a single realization of a threat event.',
          },
          {
            term: 'ALE (Annualized Loss Expectancy)',
            controlRef: 'CRISC / CISSP',
            definition: 'SLE × ARO — expected annual monetary loss used for cost-benefit analysis of controls.',
          },
          {
            term: 'Residual Risk',
            controlRef: 'ISO 27005',
            definition: 'Risk remaining after security controls have been implemented and tested for operating effectiveness.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m3-1',
            prompt:
              'An asset valued at $100,000 has an Exposure Factor (EF) of 40% for a specific threat expected to occur once every 4 years (ARO = 0.25). What is the Annualized Loss Expectancy (ALE)?',
            options: ['$40,000', '$25,000', '$10,000', '$4,000'],
            answerIndex: 2,
            explanation:
              'SLE = $100,000 × 0.40 = $40,000. ALE = $40,000 × 0.25 = $10,000 per year.',
            topicTag: 'GRC M3: Quantitative Risk',
          },
          {
            id: 'q-grc-m3-2',
            prompt:
              'A retailer decides to stop storing raw credit card PANs altogether and redirects customers to a hosted payment processor iframe so cardholder data never touches its network. For the retailer’s internal network scope, discontinuing storage is primarily:',
            options: ['Risk Acceptance', 'Risk Avoidance / Scope Elimination', 'Detective Monitoring', 'Risk Ignorance'],
            answerIndex: 1,
            explanation:
              'Eliminating the underlying data-handling activity from internal systems avoids that specific storage risk entirely (and pairs with transference to the PCI-compliant processor).',
            topicTag: 'GRC M3: Risk Treatment',
          },
          {
            id: 'q-grc-m3-3',
            prompt:
              'Who has the proper authority to formally accept a high residual risk when a security control cannot be deployed before product launch?',
            options: [
              'The junior SOC analyst running the scanner',
              'An accountable business executive / risk owner with formal documented sign-off',
              'The external penetration tester',
              'The helpdesk ticket queue automatically after 30 days',
            ],
            answerIndex: 1,
            explanation:
              'Security engineers advise and quantify; business/risk owners hold budget and fiduciary accountability to formally sign a time-bound risk acceptance or exception.',
            topicTag: 'GRC M3: Risk Ownership',
          },
          {
            id: 'q-grc-m3-4',
            prompt:
              'Purchasing a $5M cyber liability insurance policy is an example of Risk Transference. What critical element CANNOT be transferred by insurance under GDPR or HIPAA?',
            options: [
              'Incident forensics invoices',
              'Statutory regulatory accountability and reputational damage',
              'Ransomware negotiation fees',
              'Legal defense retainers',
            ],
            answerIndex: 1,
            explanation:
              'Financial loss can be shared/transferred, but ultimate statutory accountability as a Data Controller or Covered Entity remains with your organization.',
            topicTag: 'GRC M3: Risk Transference',
          },
          {
            id: 'q-grc-m3-5',
            prompt:
              'If an existing ALE is $15,000/year and a proposed automated control costs $22,000/year with no regulatory mandate or safety impact, quantitative cost-benefit analysis suggests:',
            options: [
              'Deploy the control immediately at any cost',
              'The control is not cost-justified; evaluate lower-cost compensating controls or formal risk acceptance',
              'Delete the item from the risk register',
              'Double the Asset Value to justify the software tool',
            ],
            answerIndex: 1,
            explanation:
              'Control spend should not exceed the risk reduction achieved unless required by law, life safety, or strategic governance mandate.',
            topicTag: 'GRC M3: Cost-Benefit',
          },
        ],
        socraticHints: [
          {
            keywords: ['ale', 'sle', 'aro', 'calculate', 'math'],
            guidance:
              'Step 1: Find the damage of ONE event (SLE = Asset Value × Exposure Factor). Step 2: Multiply by how often it happens per year (ARO = 1 / years_between_events).',
          },
          {
            keywords: ['accept', 'owner', 'who'],
            guidance:
              'IT/Security owns the *control* advies, while the Business Executive owns the *process, profit, and risk*. Security should never silently accept business risk.',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m4',
    number: 4,
    title: 'Module 4: Governance Frameworks (NIST, ISO, COBIT)',
    certAlignment: 'CISA D2 · CRISC · NIST CSF 2.0 / ISO 27001:2022',
    overview:
      'Compares NIST CSF 2.0 (including the new Govern function), NIST SP 800-53 rev 5, ISO/IEC 27001 ISMS certification, and COBIT enterprise IT governance.',
    sessions: [
      {
        id: 'grc-m4-s1',
        title: 'Session 1: NIST CSF 2.0, NIST 800-53, ISO 27001 & COBIT Selection',
        durationMin: 20,
        summary:
          'Teaches which framework to prescribe for federal contractors, international B2B SaaS startups, and board-level IT-to-business alignment.',
        diagramType: 'framework-map',
        sections: [
          {
            heading: '1. NIST CSF 2.0 vs. NIST SP 800-53',
            body: 'NIST Cybersecurity Framework (CSF 2.0) organizes outcomes around six core functions: Govern (GV), Identify (ID), Protect (PR), Detect (DE), Respond (RS), and Recover (RC). CSF 2.0 placed Govern at the center to emphasize supply chain and executive oversight. NIST SP 800-53 is the deep, granular catalog of 1,000+ security and privacy controls (families like AC, AU, CM, IR) mandatory for US federal systems (FISMA/FedRAMP) and widely adopted as an enterprise control catalog.',
          },
          {
            heading: '2. ISO/IEC 27001:2022 vs. COBIT',
            body: 'ISO/IEC 27001 specifies requirements for an Information Security Management System (ISMS)—Clauses 4–10 plus 93 Annex A controls organized into Organizational, People, Physical, and Technological themes, culminating in formal external registrar certification and a Statement of Applicability (SoA). COBIT (from ISACA) bridges business goals to enterprise IT governance and management objectives (EDM: Evaluate, Direct, and Monitor).',
          },
        ],
        terms: [
          {
            term: 'Statement of Applicability (SoA)',
            controlRef: 'ISO/IEC 27001 Clause 6.1.3d',
            definition: 'Mandatory ISO 27001 artifact listing which Annex A controls are included or excluded, the justification for each decision, and implementation status.',
          },
          {
            term: 'NIST CSF 2.0 Functions',
            controlRef: 'NIST CSF 2.0',
            definition: 'Govern, Identify, Protect, Detect, Respond, Recover.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m4-1',
            prompt:
              'Which sixth core function was elevated to the center of NIST Cybersecurity Framework (CSF) 2.0 to anchor strategy, roles, policy, and supply chain risk?',
            options: ['Audit (AU)', 'Govern (GV)', 'Encrypt (EN)', 'Certify (CE)'],
            answerIndex: 1,
            explanation:
              'NIST CSF 2.0 added Govern (GV) as a cross-cutting core function informing Identify, Protect, Detect, Respond, and Recover.',
            topicTag: 'GRC M4: NIST CSF 2.0',
          },
          {
            id: 'q-grc-m4-2',
            prompt:
              'A B2B SaaS firm expanding into European enterprise sales needs an internationally recognized, third-party auditable security certification for its management system. Which standard provides this formal certification?',
            options: ['NIST SP 800-53', 'ISO/IEC 27001', 'CIS Benchmarks only', 'OWASP Top 10'],
            answerIndex: 1,
            explanation:
              'Accredited registrars issue formal ISO/IEC 27001 ISMS certificates, whereas NIST CSF and 800-53 are guidance/control catalogs (certified only indirectly through programs like FedRAMP).',
            topicTag: 'GRC M4: ISO 27001',
          },
          {
            id: 'q-grc-m4-3',
            prompt:
              'In ISO/IEC 27001, which mandatory document justifies why specific Annex A controls were included or excluded based on the risk assessment?',
            options: ['Business Impact Analysis', 'Statement of Applicability (SoA)', 'Service Level Agreement', 'Packet Capture Log'],
            answerIndex: 1,
            explanation:
              'The Statement of Applicability (SoA) links risk treatment results to Annex A selections and exclusions.',
            topicTag: 'GRC M4: ISO 27001 SoA',
          },
          {
            id: 'q-grc-m4-4',
            prompt:
              'In COBIT 2019, which domain separates Board/Executive Governance from day-to-day Management (APO, BAI, DSS, MEA)?',
            options: [
              'EDM (Evaluate, Direct, and Monitor)',
              'TCP/IP Transport Layer',
              'CVSS Base Scoring',
              ' DevSecOps CI/CD',
            ],
            answerIndex: 0,
            explanation:
              'COBIT reserves EDM (Evaluate, Direct, Monitor) for Governance, while Management Plans, Builds, Runs, and Monitors.',
            topicTag: 'GRC M4: COBIT',
          },
          {
            id: 'q-grc-m4-5',
            prompt:
              'Which framework serves as the granular control catalog required for US federal agencies under FISMA and cloud providers under FedRAMP?',
            options: ['NIST SP 800-53', 'PCI-DSS', 'ITIL v4', 'GDPR Article 17'],
            answerIndex: 0,
            explanation:
              'NIST SP 800-53 provides the baseline control families assessed under FISMA/FedRAMP.',
            topicTag: 'GRC M4: NIST 800-53',
          },
        ],
        socraticHints: [
          {
            keywords: ['iso', 'nist', 'certify', 'certification'],
            guidance:
              'Remember: You *align* with NIST CSF, you *authorize* under FedRAMP (using NIST 800-53), and you get *certified* against ISO/IEC 27001 (with a Statement of Applicability).',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m5',
    number: 5,
    title: 'Module 5: Compliance Deep Dive (PCI-DSS, SOX, HIPAA, GDPR)',
    certAlignment: 'CISA · Security+ 5.0 · Regulatory Matrix',
    overview:
      'Contrasts statutory law vs. contractual industry mandates, data triggers (CHD, financial reporting ICFR, ePHI, EU personal data), and breach notification timelines.',
    sessions: [
      {
        id: 'grc-m5-s1',
        title: 'Session 1: Regulatory Triggers, Scope Boundaries & Key Mandates',
        durationMin: 20,
        summary:
          'Maps regulated data types to SOX Section 404, PCI-DSS v4.0, HIPAA Security/Privacy Rules, and GDPR Controller/Processor obligations.',
        diagramType: 'framework-map',
        sections: [
          {
            heading: '1. Statutory Law vs. Contractual Standard',
            body: 'SOX, HIPAA, and GDPR are government statutes enforced by regulators (SEC/PCAOB, HHS OCR, EU DPAs). PCI-DSS v4.0 is a contractual industry standard enforced by the payment brands and acquiring banks—not a federal statute—triggered whenever an entity stores, processes, or transmits Cardholder Data (CHD) or Sensitive Authentication Data.',
          },
          {
            heading: '2. SOX 404, HIPAA ePHI, and GDPR 72-Hour Rule',
            body: 'Sarbanes-Oxley (SOX) Section 404 requires public company executives and external auditors to attest to Internal Control over Financial Reporting (ICFR), driving IT General Controls (ITGCs: access control, change management, and IT operations over financial systems). HIPAA protects Electronic Protected Health Information (ePHI) across Covered Entities and Business Associates (via BAAs). GDPR regulates personal data of individuals in the EEA, requiring 72-hour supervisory authority breach notification and honoring data subject rights such as Article 17 Right to Erasure.',
          },
        ],
        terms: [
          {
            term: 'ITGCs (IT General Controls)',
            controlRef: 'SOX Section 404 / PCAOB',
            definition: 'Foundational controls over Logical Access, Change Management, and Computer Operations/Backups supporting financial reporting integrity.',
          },
          {
            term: 'Data Controller vs. Processor',
            controlRef: 'GDPR Art. 4',
            definition: 'Controller determines the purposes and means ("why and how") of processing personal data; Processor processes data on behalf of the Controller.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m5-1',
            prompt:
              'Unlike HIPAA, SOX, and GDPR, how is PCI-DSS legally enforced?',
            options: [
              'Through criminal prosecution by the SEC',
              'As a contractual standard enforced by payment card brands and acquiring banks',
              'Only voluntarily with no financial penalties',
              'By the US Department of Health and Human Services',
            ],
            answerIndex: 1,
            explanation:
              'PCI-DSS is a contractual industry mandate administered by the PCI SSC and enforced via merchant acquiring banks and card networks.',
            topicTag: 'GRC M5: PCI-DSS',
          },
          {
            id: 'q-grc-m5-2',
            prompt:
              'Under SOX Section 404 IT audits, which three IT General Control (ITGC) domains are scrutinized most heavily on in-scope ERP and accounting databases?',
            options: [
              'Marketing SEO, Social Media, and Graphic Design',
              'Logical Access, Program Change Management, and IT Operations/Backups',
              'Wi-Fi guest portals, printer toner, and breakroom badges',
              'Open-source license notices only',
            ],
            answerIndex: 1,
            explanation:
              'SOX ITGCs focus on preventing unauthorized financial data changes via Access Controls, Change Management (segregating dev from prod), and Operations/Backup integrity.',
            topicTag: 'GRC M5: SOX 404',
          },
          {
            id: 'q-grc-m5-3',
            prompt:
              'Under GDPR Article 33, within how many hours of becoming aware of a reportable personal data breach must a Data Controller notify the competent Supervisory Authority?',
            options: ['24 hours', '72 hours', '30 calendar days', '90 business days'],
            answerIndex: 1,
            explanation:
              'GDPR requires notification without undue delay and, where feasible, not later than 72 hours after becoming aware of the breach.',
            topicTag: 'GRC M5: GDPR',
          },
          {
            id: 'q-grc-m5-4',
            prompt:
              'Before a hospital shares patient ePHI with a cloud medical transcription vendor, HIPAA requires executing a:',
            options: [
              'Statement of Applicability',
              'Business Associate Agreement (BAA)',
              'Merchant Acquirer Waiver',
              'DMCA Takedown Notice',
            ],
            answerIndex: 1,
            explanation:
              'HIPAA mandates a signed Business Associate Agreement (BAA) binding vendors handling ePHI to safeguard and report incidents.',
            topicTag: 'GRC M5: HIPAA',
          },
          {
            id: 'q-grc-m5-5',
            prompt:
              'A US company determines *why* customer profiles from France are collected and *what* retention period applies, while AWS hosts the encrypted database. Under GDPR, the US company is the:',
            options: ['Data Processor', 'Data Controller', 'Data Subject', 'Qualified Security Assessor'],
            answerIndex: 1,
            explanation:
              'The entity deciding the purposes and means of processing is the Data Controller; the cloud infrastructure host acting on instructions is a Data Processor.',
            topicTag: 'GRC M5: GDPR Roles',
          },
        ],
        socraticHints: [
          {
            keywords: ['sox', 'itgc', 'accounting', 'financial'],
            guidance:
              'Connect this directly to your Accounting degree: SOX cares about whether anyone could falsify or corrupt the General Ledger. If a developer can push code straight to production ERP and also approve vendor payouts, financial statements cannot be trusted!',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m6',
    number: 6,
    title: 'Module 6: IT Audit Methodology',
    certAlignment: 'ISACA CISA Domain 1',
    overview:
      'Walks through risk-based audit planning, Test of Design (ToD) vs. Test of Operating Effectiveness (ToOE), sampling rigor, evidence reliability, and SOC 1 vs. SOC 2 Type I/II.',
    sessions: [
      {
        id: 'grc-m6-s1',
        title: 'Session 1: Audit Lifecycle, ToD vs. ToOE & SOC Reports',
        durationMin: 20,
        summary:
          'Distinguishes point-in-time design walkthroughs from period-of-time sample testing, and orders audit evidence from strongest to weakest.',
        diagramType: 'audit-trail',
        sections: [
          {
            heading: '1. Test of Design (ToD) vs. Test of Operating Effectiveness (ToOE)',
            body: 'A Test of Design asks: "If operated as written, can this control actually prevent or detect the risk?" (verified via inquiry, policy inspection, and a sample of 1 end-to-end walkthrough—similar to a SOC 2 Type I point-in-time report). A Test of Operating Effectiveness asks: "Did the control operate consistently across the entire audit period?" (verified by statistically or judgmentally sampling populations—e.g., 25 terminated employees out of 260—across 6–12 months, as in a SOC 2 Type II report).',
          },
          {
            heading: '2. Hierarchy of Audit Evidence & SOC 1 vs. SOC 2',
            body: 'Direct auditor observation and system-generated configuration exports pulled while observing screen-share (with query parameters and timestamps visible!) carry far higher reliability than uncorroborated verbal inquiry ("Inquiry alone is NEVER sufficient audit evidence"). SOC 1 covers controls relevant to user entities’ Internal Control over Financial Reporting (ICFR/SOX); SOC 2 covers the AICPA Trust Services Criteria (Security, Availability, Processing Integrity, Confidentiality, Privacy).',
          },
        ],
        terms: [
          {
            term: 'SOC 2 Type I vs. Type II',
            controlRef: 'AICPA TSC',
            definition: 'Type I evaluates suitability of control design at a single point in time; Type II tests both design and operating effectiveness over an audit period (typically 6–12 months).',
          },
          {
            term: 'Population Completeness & Accuracy (IPE)',
            controlRef: 'PCAOB / CISA D1',
            definition: 'Verifying that the system list from which an audit sample is drawn includes every in-scope event without filtering or tampering.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m6-1',
            prompt:
              'During an IT audit, an engineering manager verbally assures you that all terminated staff lose Okta access within 24 hours. According to ISACA auditing standards, verbal inquiry alone is:',
            options: [
              'Sufficient to pass both Test of Design and Operating Effectiveness',
              'Insufficient on its own; it must be corroborated by inspection, observation, or re-performance',
              'Stronger than system-generated audit logs',
              'Only insufficient for government agencies',
            ],
            answerIndex: 1,
            explanation:
              'Inquiry is the weakest form of audit evidence and can never stand alone to conclude a control is effective.',
            topicTag: 'GRC M6: Audit Evidence',
          },
          {
            id: 'q-grc-m6-2',
            prompt:
              'Which report explicitly tests whether a SaaS vendor’s security and availability controls operated consistently over a 12-month period?',
            options: ['SOC 1 Type I', 'SOC 2 Type I', 'SOC 2 Type II', 'Self-written marketing whitepaper'],
            answerIndex: 2,
            explanation:
              'SOC 2 covers Security/Availability Trust Services Criteria, and Type II tests operating effectiveness across an observation window rather than a single date.',
            topicTag: 'GRC M6: SOC Reports',
          },
          {
            id: 'q-grc-m6-3',
            prompt:
              'Before picking 25 change tickets from a Jira export provided by management, what must an IT auditor verify first?',
            options: [
              'The color theme of the Jira board',
              'Completeness and Accuracy (IPE) of the full population query so failed/emergency changes were not filtered out',
              'Whether developers prefer Python or Go',
              'Only the first ticket in January',
            ],
            answerIndex: 1,
            explanation:
              'If the population export excluded emergency or unauthorized pushes, any sample drawn from it is invalid. Validating Information Produced by the Entity (IPE) comes first.',
            topicTag: 'GRC M6: Sampling & IPE',
          },
          {
            id: 'q-grc-m6-4',
            prompt:
              'Tracing a single production code change from commit -> peer review -> CI check -> cab approval -> deployment to understand how a control works end-to-end is called a:',
            options: ['Walkthrough (Test of Design)', 'Penetration Exploit', 'Tabletop Disaster Drill', 'Risk Avoidance'],
            answerIndex: 0,
            explanation:
              'A walkthrough traces one transaction cradle-to-grave to confirm understanding and evaluate control design.',
            topicTag: 'GRC M6: Walkthroughs',
          },
          {
            id: 'q-grc-m6-5',
            prompt:
              'A payroll processor whose calculations directly feed client companies’ General Ledgers and SOX financial statements will be asked by clients’ financial auditors for a:',
            options: ['SOC 1 Type II report', 'PCI Self-Assessment Questionnaire A', 'Pen-test badge only', 'GDPR erasure log'],
            answerIndex: 0,
            explanation:
              'SOC 1 specifically addresses service organization controls affecting client Internal Control over Financial Reporting (ICFR).',
            topicTag: 'GRC M6: SOC 1 vs SOC 2',
          },
        ],
        socraticHints: [
          {
            keywords: ['soc 1', 'soc 2', 'type i', 'type ii'],
            guidance:
              'Split the two axes: SOC 1 = Financial Reporting (SOX/ICFR); SOC 2 = Security/Availability/Confidentiality (Tech/SaaS). Type I = Snapshot on 1 date (Design); Type II = Movie over 6–12 months (Operating Effectiveness).',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m7',
    number: 7,
    title: 'Module 7: Policy & Security Control Development',
    certAlignment: 'All 8 Written Bootcamp Sessions · NIST 800-53 / ISO 27001 / CIS',
    overview:
      'Complete 8-session deep dive from your Bootcamp syllabus: Policy Hierarchy, Control Categories, Control Types in Time, Policy Lifecycle & Exceptions, Policy Drafting, Framework Mapping, Control Testing, and Comprehensive Synthesis.',
    sessions: [
      {
        id: 'grc-m7-s1',
        title: 'Session 1: The Policy Hierarchy (Policies, Standards, Procedures, Guidelines)',
        durationMin: 18,
        summary:
          'Separates high-level mandatory intent (Policy) from mandatory measurable rules (Standards), mandatory step-by-step runbooks (Procedures), and optional best practices (Guidelines).',
        diagramType: 'policy-hierarchy',
        sections: [
          {
            heading: '1. Why Mixing Policy and Procedure Breaks Governance',
            body: 'A Security Policy states executive "what and why" in technology-agnostic language signed by leadership and reviewed annually (e.g., "All sensitive corporate data must be protected against unauthorized access"). If you hardcode "Use Okta Verify v8.4 on iOS" inside the board Policy, every software change requires executive re-approval! Technology specifics belong in a Standard.',
          },
          {
            heading: '2. Mandatory vs. Discretionary Tiers',
            body: 'Policies (high-level intent), Standards (specific, quantifiable baselines like "TLS 1.3 minimum, AES-256 at rest, 14-day critical patch SLA"), and Baselines/Procedures (exact step-by-step instructions to execute a standard) are MANDATORY. Guidelines are DISCRETIONARY recommendations ("Prefer passphrases built from four unrelated words") when no strict standard dictates a single method.',
          },
        ],
        terms: [
          {
            term: 'Security Standard',
            controlRef: 'ISO 27001 A.5.1',
            definition: 'Mandatory, measurable technical or operational rule that makes a high-level policy enforceable and auditable.',
          },
          {
            term: 'Guideline',
            controlRef: 'ISC2 Governance',
            definition: 'Recommended, non-mandatory advisory guidance offering flexibility where a rigid standard does not apply.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m7-s1-1',
            prompt:
              '"All production databases storing Confidential data must use AES-256 encryption at rest and rotate KMS master keys every 365 days." Where does this mandatory, measurable requirement belong?',
            options: ['Board Charter Policy', 'Cryptographic / Data Protection Standard', 'Optional Guideline', 'Press Release'],
            answerIndex: 1,
            explanation:
              'Specific, quantifiable technical parameters ("AES-256", "365 days") belong in a mandatory Standard supporting the high-level Data Protection Policy.',
            topicTag: 'GRC M7.1: Policy Hierarchy',
          },
          {
            id: 'q-grc-m7-s1-2',
            prompt:
              'Which document in the policy hierarchy is explicitly advisory rather than mandatory?',
            options: ['Policy', 'Standard', 'Procedure', 'Guideline'],
            answerIndex: 3,
            explanation:
              'Policies, Standards, Baselines, and Procedures are mandatory; Guidelines provide recommended best practices.',
            topicTag: 'GRC M7.1: Guidelines',
          },
          {
            id: 'q-grc-m7-s1-3',
            prompt:
              'Why should high-level enterprise security policies remain technology- and vendor-agnostic?',
            options: [
              'So auditors cannot read them',
              'So executive intent stays stable for years without requiring C-suite re-ratification every time tooling changes',
              'Because policies are optional suggestions',
              'To avoid assigning a policy owner',
            ],
            answerIndex: 1,
            explanation:
              'Policies define enduring organizational intent and authority; agile technical standards beneath them evolve as tools and algorithms change.',
            topicTag: 'GRC M7.1: Policy Design',
          },
          {
            id: 'q-grc-m7-s1-4',
            prompt:
              'A numbered 12-step runbook showing IAM analysts exactly which CLI commands and Jira fields to complete when revoking a terminated contractor’s AWS access is a:',
            options: ['Policy', 'Procedure', 'Risk Appetite Statement', 'Guideline'],
            answerIndex: 1,
            explanation:
              'Step-by-step operational instructions ("how to execute") constitute a Procedure.',
            topicTag: 'GRC M7.1: Procedures',
          },
          {
            id: 'q-grc-m7-s1-5',
            prompt:
              'During an audit, you find a policy full of vague words like "systems should generally be patched promptly." Why does this fail control design?',
            options: [
              'It uses too many syllables',
              'Non-binding ("should") and unmeasured ("promptly") language cannot be objectively enforced or tested for compliance',
              'Policies must be written in Python',
              'Only firewalls need patching',
            ],
            answerIndex: 1,
            explanation:
              'Auditable governance requires binding ("must/shall") intent paired with measurable standards (e.g., "Critical CVEs >= 9.0 patched within 14 calendar days").',
            topicTag: 'GRC M7.1: Auditability',
          },
        ],
        socraticHints: [
          {
            keywords: ['policy', 'standard', 'procedure', 'guideline'],
            guidance:
              'Check two axes: (1) Is it Mandatory? If no -> Guideline. (2) If yes: High-level "Why/What" -> Policy; Specific measurable metric/tech rule -> Standard; Step-by-step "How" -> Procedure.',
          },
        ],
      },
      {
        id: 'grc-m7-s2',
        title: 'Session 2: Control Categories (Administrative, Technical, Physical) & Types in Time',
        durationMin: 20,
        summary:
          'Combines Sessions 2 & 3 of Module 7: crossing HOW a control is implemented (Administrative/Managerial, Technical/Logical, Physical) with WHEN it acts relative to an event (Preventive, Detective, Corrective, Deterrent, Compensating).',
        diagramType: 'control-grid',
        sections: [
          {
            heading: '1. The 3 × 5 Control Matrix',
            body: 'Every security control has two coordinates: Category (mechanism: Administrative/Managerial = people/process/policy; Technical/Logical = software/hardware/crypto; Physical = tangible barriers/sensors) and Type (timing: Deterrent discourages before attempt; Preventive blocks before impact; Detective discovers during/after; Corrective restores and fixes after; Compensating provides an alternative safeguard when a primary control is infeasible).',
            callout:
              'Defense-in-Depth Example: Badge-controlled server door (Physical + Preventive), CCTV recording (Physical + Detective), SIEM alert on root login (Technical + Detective), Segregation of Duties policy (Administrative + Preventive), Automated snapshot restore (Technical + Corrective).',
          },
          {
            heading: '2. Compensating Controls Done Right',
            body: 'Under PCI-DSS and enterprise GRC, a Compensating Control is NOT an excuse to do less. When a legacy manufacturing system cannot support modern MFA (primary control), a valid Compensating Control must meet the intent and rigor of the original requirement, provide a similar level of defense (e.g., strict micro-segmented VLAN + jump-host with MFA + session recording), and be documented with an expiration/review date.',
          },
        ],
        terms: [
          {
            term: 'Compensating Control',
            controlRef: 'PCI-DSS Appendix B / NIST',
            definition: 'Alternative safeguard deployed when legitimate technical or business constraints prevent implementing the primary prescribed control, providing commensurate risk reduction.',
          },
          {
            term: 'Defense in Depth',
            controlRef: 'ISC2 / NIST',
            definition: 'Layering administrative, technical, and physical controls across preventive, detective, and corrective functions so no single control failure results in compromise.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m7-s2-1',
            prompt:
              'Mandatory annual background checks and pre-hire NDAs for finance staff represent which Category + Type combination?',
            options: [
              'Technical / Corrective',
              'Administrative / Preventive (and Deterrent)',
              'Physical / Detective',
              'Technical / Compensating',
            ],
            answerIndex: 1,
            explanation:
              'HR screening and legal agreements are people/process safeguards (Administrative) designed to screen out untrustworthy actors before access is granted (Preventive) and discourage misconduct (Deterrent).',
            topicTag: 'GRC M7.2: Control Matrix',
          },
          {
            id: 'q-grc-m7-s2-2',
            prompt:
              'A SIEM correlation rule that pages the SOC when an admin downloads more than 500 customer records in 5 minutes is:',
            options: ['Technical / Preventive', 'Technical / Detective', 'Administrative / Corrective', 'Physical / Preventive'],
            answerIndex: 1,
            explanation:
              'Alerting on anomalous activity without blocking the download discovers the event in progress or right after—Technical and Detective.',
            topicTag: 'GRC M7.3: Control Types',
          },
          {
            id: 'q-grc-m7-s2-3',
            prompt:
              'A legacy lab analyzer cannot run endpoint EDR software. IT places it on an isolated firewall VLAN allowing traffic only to one hardened jump server requiring MFA and full session logging. This architecture functions as a:',
            options: ['Risk Ignorance', 'Compensating Control', 'Deterrent Signpost', 'Guideline'],
            answerIndex: 1,
            explanation:
              'Network isolation + jump-host MFA + session logging compensate for the inability to install the primary endpoint agent while achieving equivalent protection.',
            topicTag: 'GRC M7.3: Compensating Controls',
          },
          {
            id: 'q-grc-m7-s2-4',
            prompt:
              'Restoring a corrupted database table from an immutable nightly backup after an incident is primarily a:',
            options: ['Preventive Control', 'Detective Control', 'Corrective / Recovery Control', 'Deterrent Control'],
            answerIndex: 2,
            explanation:
              'Restoring systems to normal operation after an event has occurred is Corrective/Recovery.',
            topicTag: 'GRC M7.3: Corrective Controls',
          },
          {
            id: 'q-grc-m7-s2-5',
            prompt:
              'Quarterly manager review of user access entitlements (User Access Review / UAR) to spot privileges that should have been removed is primarily:',
            options: ['Administrative / Detective', 'Physical / Corrective', 'Technical / Preventive', 'Physical / Deterrent'],
            answerIndex: 0,
            explanation:
              'Periodic human review of access lists is an Administrative Detective control (revoking discovered excess access afterward is the corrective follow-through).',
            topicTag: 'GRC M7.2: UAR Classification',
          },
        ],
        socraticHints: [
          {
            keywords: ['preventive', 'detective', 'corrective', 'time'],
            guidance:
              'Freeze-frame the incident moment: Does the control STOP the bad action from succeeding (Preventive), NOTICE/ALERT that it happened (Detective), or CLEAN UP/RESTORE afterward (Corrective)?',
          },
        ],
      },
      {
        id: 'grc-m7-s3',
        title: 'Session 3: Policy Lifecycle, Exceptions/Waivers, Mapping & Control Testing',
        durationMin: 24,
        summary:
          'Synthesizes Sessions 4–8 of Module 7: Ownership & Exceptions, Policy Structure, Cross-Framework Mapping (NIST 800-53 / ISO 27001 / CIS), and Walkthrough-to-Conclusion Testing.',
        diagramType: 'policy-lifecycle',
        sections: [
          {
            heading: '1. Policy Lifecycle & Time-Bound Exceptions (Never Permanent Waivers!)',
            body: 'Every policy follows Draft -> Stakeholder Review -> Executive Approval -> Publication & Attestation -> Enforcement & Monitoring -> Annual Review (or Sunset). When a business unit cannot comply immediately, they submit a formal Policy Exception request specifying: business justification, scope, risk rating, Compensating Controls, accountable Executive Risk Owner signature, and a strict Expiration Date (typically 90–180 days, max 1 year). Open-ended exceptions are hidden unapproved risks.',
          },
          {
            heading: '2. "Test Once, Comply Many": Cross-Framework Control Mapping',
            body: 'Instead of running separate audits for NIST, ISO, and CIS, mature GRC teams write one unified Control Objective (e.g., "Enforce phishing-resistant MFA for all workforce and privileged access") and map it upward: NIST SP 800-53 `IA-2(1)` / `IA-2(2)`, ISO/IEC 27001:2022 `Annex A 8.5`, and CIS Controls v8 `Control 6.3 / 6.5`. One clean evidence package satisfies all three.',
          },
          {
            heading: '3. Proving a Control Works: Walkthrough -> Sample -> Conclusion',
            body: 'To test a mapped control: (1) Define the Control Objective and attribute checklist; (2) Execute a Walkthrough of 1 transaction to confirm Test of Design; (3) Pull and validate the full population (IPE) and select an independent sample based on control frequency (e.g., 25 for daily/automated-manual, 2–4 for quarterly, 1 for annual); (4) Document any deviations, assess root cause and severity, and conclude Effective, Effective with Exceptions, or Deficient.',
          },
        ],
        terms: [
          {
            term: 'Policy Exception / Waiver',
            controlRef: 'GRC Governance',
            definition: 'Formal, time-bound, risk-owner-approved deviation from a security standard backed by compensating controls and an explicit expiration date.',
          },
          {
            term: 'Harmonized Control Objective',
            controlRef: 'SCF / NIST / ISO',
            definition: 'Single internal control statement mapped simultaneously to multiple external citations (e.g., NIST 800-53, ISO 27001 Annex A, CIS Controls, SOX).',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m7-s3-1',
            prompt:
              'Which element is MANDATORY on every approved security policy exception so temporary workarounds do not become permanent blind spots?',
            options: [
              'An indefinite "permanent bypass" checkbox',
              'A strict expiration/review date, compensating controls, and accountable risk-owner sign-off',
              'Removal of the asset from the CMDB inventory',
              'Deleting the standard that was violated',
            ],
            answerIndex: 1,
            explanation:
              'Valid exceptions must be time-bound, mitigate exposure via compensating controls, and carry formal risk-owner signature.',
            topicTag: 'GRC M7.4: Exceptions',
          },
          {
            id: 'q-grc-m7-s3-2',
            prompt:
              'Mapping your internal Privileged MFA control simultaneously to NIST SP 800-53 IA-2(1), ISO 27001 Annex A 8.5, and CIS Control 6.5 achieves:',
            options: [
              'Control harmonization ("test once, comply many")',
              'Elimination of all audit evidence requirements',
              'Risk Avoidance',
              'Automatic ISO registrar certification without an external audit',
            ],
            answerIndex: 0,
            explanation:
              'Cross-walking one internal control objective and evidence artifact across multiple frameworks eliminates duplicate audit fatigue.',
            topicTag: 'GRC M7.6: Control Mapping',
          },
          {
            id: 'q-grc-m7-s3-3',
            prompt:
              'Which section of a well-drafted enterprise security policy gives HR and Legal authority to act when an employee intentionally bypasses DLP controls?',
            options: [
              'Document Revision Font Table',
              'Compliance & Enforcement (Sanctions / Consequences of Non-Compliance)',
              'Glossary Acronyms',
              'Optional Guidelines Appendix',
            ],
            answerIndex: 1,
            explanation:
              'Without an explicit Enforcement / Non-Compliance clause specifying disciplinary or contractual consequences, a policy lacks teeth.',
            topicTag: 'GRC M7.5: Policy Writing',
          },
          {
            id: 'q-grc-m7-s3-4',
            prompt:
              'While testing Quarterly User Access Reviews (4 events per year), you inspect Q1 and Q3 and find Q3 was completed 45 days late with two terminated contractors left active. What is your next step?',
            options: [
              'Pick Q2 instead and pretend you never looked at Q3',
              'Document the deviation, investigate root cause and potential unauthorized usage during the 45-day gap, and reflect the exception in the conclusion',
              'Pass the control at 100% because Q1 worked',
              'Rewrite the policy retroactively',
            ],
            answerIndex: 1,
            explanation:
              'Auditors never discard failed sample items; deviations require root-cause analysis, exposure check (did those terminated accounts log in?), and transparent reporting.',
            topicTag: 'GRC M7.7: Control Testing',
          },
          {
            id: 'q-grc-m7-s3-5',
            prompt:
              'Who should be named as the Policy Owner vs. Policy Author/Custodian for an Enterprise Access Control Policy?',
            options: [
              'An external intern owns it; nobody maintains it',
              'An executive with authority/accountability (e.g., CISO/CIO) owns it; GRC/IAM subject-matter leads draft and maintain operational updates',
              'The external auditor owns internal corporate policy',
              'Every employee is co-owner with edit rights',
            ],
            answerIndex: 1,
            explanation:
              'Executive Policy Owners hold governance authority and accountability, while GRC/security practitioners act as authors/custodians managing reviews (auditors must remain independent and never own management policy).',
            topicTag: 'GRC M7.4: Ownership',
          },
        ],
        socraticHints: [
          {
            keywords: ['exception', 'waiver', 'expire'],
            guidance:
              'Ask three questions of every exception packet: (1) What reduces the risk *meanwhile* (Compensating Control)? (2) *Who* with budget/authority signed for the residual risk? (3) *When* does this ticket expire and force re-review?',
          },
          {
            keywords: ['map', 'nist', 'iso', 'cis'],
            guidance:
              'Start from the *Control Objective* (what risk outcome must be true), never from a single regulation’s numbering. Frameworks are just different dialects describing the same control objective.',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m8',
    number: 8,
    title: 'Module 8: Identity, Access Management (IAM) & Zero Trust Architecture',
    certAlignment: 'Security+ 3.0/4.0 · CISA D5 · NIST SP 800-207',
    overview: 'Covers RBAC/ABAC, Least Privilege, Segregation of Duties (SoD), PAM vaulting, SSO/SAML/OIDC, and Zero Trust continuous verification.',
    sessions: [
      {
        id: 'grc-m8-s1',
        title: 'Session 1: Access Models, Segregation of Duties & Zero Trust Controls',
        durationMin: 18,
        summary: 'Audits identity lifecycles (Joiner-Mover-Leaver), privilege creep, SoD toxic combinations, and phishing-resistant FIDO2 authentication.',
        diagramType: 'control-grid',
        sections: [
          {
            heading: '1. Joiner-Mover-Leaver & Privilege Creep',
            body: 'The #1 real-world audit finding is "Mover" privilege creep: employees transfer from Accounting to Operations and gain new roles without losing old ERP approval rights. Automated HRIS-driven provisioning, Role-Based Access Control (RBAC), and periodic User Access Reviews counteract privilege accumulation.',
          },
          {
            heading: '2. Segregation of Duties (SoD) & Collusion Resistance',
            body: 'No single individual should control end-to-end high-risk transactions (e.g., creating a new vendor in the master file AND approving wire disbursements to that vendor; or writing application code AND deploying directly to production without independent approval). SoD forces an attacker or insider to collude with a second person, paired with Mandatory Vacation / Job Rotation to uncover ongoing fraud.',
          },
        ],
        terms: [
          {
            term: 'Segregation of Duties (SoD)',
            controlRef: 'NIST SP 800-53 AC-5',
            definition: 'Dividing critical steps of a sensitive process across multiple individuals to prevent unilateral fraud or error.',
          },
          {
            term: 'Zero Trust Architecture',
            controlRef: 'NIST SP 800-207',
            definition: 'Security model assuming no implicit trust based on network location ("never trust, always verify" per session and resource).',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m8-1',
            prompt: 'An employee transfers from Accounts Payable to Procurement and retains old AP check-issuing permissions alongside new PO creation rights. What twin failures occurred?',
            options: [
              'Strong Zero Trust and Encryption',
              'Privilege Creep (Mover lifecycle failure) creating a Segregation of Duties (SoD) conflict',
              'Excessive Password Complexity',
              'Availability Failover',
            ],
            answerIndex: 1,
            explanation: 'Failing to revoke prior-role entitlements during an internal transfer causes privilege creep and creates a classic toxic SoD combination (PO creation + payment issuance).',
            topicTag: 'GRC M8: IAM & SoD',
          },
          {
            id: 'q-grc-m8-2',
            prompt: 'Which Administrative Detective control often uncovers concealed long-running embezzlement or unauthorized process shortcuts that require daily maintenance by one insider?',
            options: ['Mandatory Vacation / Job Rotation', 'Banner Login Warning', 'UPS Battery Backup', 'DNSSEC'],
            answerIndex: 0,
            explanation: 'Mandatory vacations and job rotation temporarily place another employee in the role, exposing hidden manual manipulation.',
            topicTag: 'GRC M8: Administrative Controls',
          },
          {
            id: 'q-grc-m8-3',
            prompt: 'Under NIST SP 800-207 Zero Trust Architecture, sitting inside the corporate headquarters office Wi-Fi grants a laptop:',
            options: [
              'Full implicit trust to internal financial databases',
              'Zero implicit trust; identity, device posture, and least-privilege policy are still evaluated per request',
              'Exemption from MFA for 90 days',
              'Automatic domain administrator rights',
            ],
            answerIndex: 1,
            explanation: 'Zero Trust eliminates perimeter-based implicit trust, verifying identity, device health, and context continuously.',
            topicTag: 'GRC M8: Zero Trust',
          },
          {
            id: 'q-grc-m8-4',
            prompt: 'Which MFA method is cryptographically phishing-resistant against adversary-in-the-middle (AiTM) reverse-proxy login pages?',
            options: ['SMS 6-digit OTP', 'Email magic code', 'FIDO2 / WebAuthn hardware security key or passkey', 'Mother’s maiden name security question'],
            answerIndex: 2,
            explanation: 'FIDO2/WebAuthn binds authentication cryptographically to the exact origin domain, refusing to sign challenges for lookalike phishing domains.',
            topicTag: 'GRC M8: Phishing-Resistant MFA',
          },
          {
            id: 'q-grc-m8-5',
            prompt: 'Granting a database engineer temporary elevated production access for 60 minutes tied to an approved incident ticket—after which permissions automatically expire—is called:',
            options: ['Just-in-Time (JIT) Privileged Access', 'Discretionary Access Control (DAC)', 'Shadow IT', 'Permanent Root Escrow'],
            answerIndex: 0,
            explanation: 'JIT PAM eliminates standing privileged accounts by granting time-boxed elevation only when needed.',
            topicTag: 'GRC M8: PAM & JIT',
          },
        ],
        socraticHints: [
          {
            keywords: ['sod', 'segregation', 'vacation', 'creep'],
            guidance: 'Look for three dangerous powers in one hand: Authorization (approving), Custody (holding assets/keys), and Recording/Execution (editing ledgers or pushing prod code). Never let one person hold two of those!',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m9',
    number: 9,
    title: 'Module 9: Third-Party & Supply Chain Risk Management (TPRM)',
    certAlignment: 'CRISC · NIST CSF 2.0 GV.SC · ISO 27001 A.5.19–5.22',
    overview: 'Covers vendor tiering, fourth-party concentration risk, SOC 2 Cuec (Complementary User Entity Controls) review, SLAs, and offboarding.',
    sessions: [
      {
        id: 'grc-m9-s1',
        title: 'Session 1: Vendor Risk Tiering, CUECs & Right-to-Audit Clauses',
        durationMin: 16,
        summary: 'Teaches why reading a SOC 2 cover page isn’t TPRM—you must inspect exceptions and implement Complementary User Entity Controls (CUECs).',
        diagramType: 'audit-trail',
        sections: [
          {
            heading: '1. Reading a Vendor SOC 2 Like a Senior Analyst',
            body: 'Never mark a vendor "Approved" just because they sent a SOC 2 PDF. Check four things: (1) Scope & System Description (is the actual product you buy covered?); (2) Opinion & Section 4 Exceptions (Qualified opinion? Failed change-management samples?); (3) Bridge Letter if the audit period ended > 3–6 months ago; and (4) Complementary User Entity Controls (CUECs)—controls the vendor assumes YOU configured on your end (like enforcing SSO/MFA and revoking your own terminated admins!).',
          },
        ],
        terms: [
          {
            term: 'CUECs (Complementary User Entity Controls)',
            controlRef: 'AICPA SOC 1/2',
            definition: 'Customer-side security responsibilities documented in a vendor’s SOC report that must be implemented by your team for the vendor’s controls to achieve their objectives.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m9-1',
            prompt: 'A SaaS vendor’s SOC 2 Type II report is unqualified, but lists a CUEC stating customers are responsible for configuring SAML SSO and revoking terminated user accounts. If you skip configuring SSO, who owns that gap?',
            options: ['The vendor’s CPA firm', 'Your organization (the User Entity)', 'No one; the unqualified SOC 2 covers everything', 'ICANN'],
            answerIndex: 1,
            explanation: 'Vendor controls rely on customer CUECs under the shared responsibility model; unimplemented CUECs leave an audit gap on your side.',
            topicTag: 'GRC M9: TPRM & CUECs',
          },
          {
            id: 'q-grc-m9-2',
            prompt: 'A vendor’s SOC 2 Type II audit window covered Jan 1 – Sep 30, and you are evaluating them on Dec 20. What document confirms no material control degradation occurred between Oct 1 and Dec 20?',
            options: ['A Bridge (Gap) Letter signed by vendor management', 'An NDA', 'A W-9 tax form', 'A marketing brochure'],
            answerIndex: 0,
            explanation: 'A Bridge Letter attests that internal controls remained materially unchanged from the end of the SOC 2 period to the current date.',
            topicTag: 'GRC M9: Bridge Letters',
          },
          {
            id: 'q-grc-m9-3',
            prompt: 'Why must vendor tiering happen BEFORE sending a 300-question security questionnaire?',
            options: [
              'So an office plant supplier without network or data access isn’t scrutinized identically to a payroll processor holding SSNs',
              'To avoid keeping a vendor inventory',
              'Because Tier 1 critical vendors need zero review',
              'To delay procurement indefinitely',
            ],
            answerIndex: 0,
            explanation: 'Risk-based tiering scales due diligence rigor to data sensitivity, operational criticality, and network integration.',
            topicTag: 'GRC M9: Vendor Tiering',
          },
          {
            id: 'q-grc-m9-4',
            prompt: 'Three of your critical SaaS vendors all rely on the exact same niche sub-processor for file transfers. In supply chain risk, this is called:',
            options: ['Fourth-Party / Concentration Risk', 'Defense in Depth', 'Non-Repudiation', 'Air-Gapping'],
            answerIndex: 0,
            explanation: 'Shared downstream sub-processors create fourth-party concentration risk where one upstream breach compromises multiple vendors.',
            topicTag: 'GRC M9: Fourth-Party Risk',
          },
          {
            id: 'q-grc-m9-5',
            prompt: 'At contract termination with a data processor, what artifact verifies data disposition compliance?',
            options: ['Certificate of Data Destruction / Sanitization', 'Purchase Order renewal', 'Sales invoice', 'Welcome packet'],
            answerIndex: 0,
            explanation: 'Formal offboarding requires revoking integrations and obtaining written attestation/certification of data sanitization per NIST SP 800-88.',
            topicTag: 'GRC M9: Vendor Offboarding',
          },
        ],
        socraticHints: [
          {
            keywords: ['cuec', 'soc', 'bridge'],
            guidance: 'Think of Shared Responsibility: A SOC 2 report tells you what the *vendor* locks, and its CUEC section tells you which doors *you* still have to lock.',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m10',
    number: 10,
    title: 'Module 10: Business Continuity, Disaster Recovery & Incident Response Governance',
    certAlignment: 'ISC2 CC D2 · CISA D4 · NIST SP 800-61 / 800-34',
    overview: 'Masters BIA metrics (RTO, RPO, MTD, WRT) and aligns Incident Response lifecycles with legal/regulatory communication gates.',
    sessions: [
      {
        id: 'grc-m10-s1',
        title: 'Session 1: BIA Metrics (RTO vs. RPO vs. MTD) & IR Governance',
        durationMin: 18,
        summary: 'Separates data-loss lookback tolerance (RPO) from system-downtime recovery targets (RTO) and Maximum Tolerable Downtime (MTD).',
        diagramType: 'policy-lifecycle',
        sections: [
          {
            heading: '1. RPO Looks Backward in Time; RTO & WRT Look Forward',
            body: 'Recovery Point Objective (RPO) measures maximum acceptable DATA LOSS in time (backward from outage to last good backup—e.g., RPO = 15 minutes requires continuous replication/log shipping, not nightly backups!). Recovery Time Objective (RTO) measures maximum time to restore the technical service forward from outage. Work Recovery Time (WRT) is the time afterward to verify data, catch up backlog, and resume business operations. Always: RTO + WRT <= MTD (Maximum Tolerable Downtime).',
          },
        ],
        terms: [
          {
            term: 'RPO (Recovery Point Objective)',
            controlRef: 'NIST SP 800-34',
            definition: 'Maximum tolerable period of data loss measured backward in time from the moment of disruption; dictates backup/replication frequency.',
          },
          {
            term: 'RTO (Recovery Time Objective)',
            controlRef: 'NIST SP 800-34',
            definition: 'Target duration within which a system or business process must be restored after disruption to avoid unacceptable consequences.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m10-1',
            prompt: 'A CFO states the ERP can lose at most 1 hour of committed financial transactions during a disaster. Which BIA metric is she defining, and does a once-nightly 2:00 AM backup meet it?',
            options: [
              'RTO = 1 hour; yes, nightly backups meet it',
              'RPO = 1 hour; NO, a 24-hour backup interval violates a 1-hour RPO',
              'MTD = 24 hours; yes',
              'ARO = 1.0; yes',
            ],
            answerIndex: 1,
            explanation: 'Acceptable data-loss window is RPO. Nightly backups risk up to 24 hours of lost transactions, failing a 1-hour RPO.',
            topicTag: 'GRC M10: RPO vs RTO',
          },
          {
            id: 'q-grc-m10-2',
            prompt: 'Which inequality must always hold true in a valid Business Impact Analysis?',
            options: ['RTO + WRT ≤ MTD', 'RTO > MTD', 'RPO = ALE', 'MTD = 0 for all systems'],
            answerIndex: 0,
            explanation: 'System restoration time (RTO) plus operational verification/backlog catch-up (WRT) cannot exceed Maximum Tolerable Downtime (MTD).',
            topicTag: 'GRC M10: BIA Math',
          },
          {
            id: 'q-grc-m10-3',
            prompt: 'In NIST SP 800-61 Incident Response, which phase produces updates to firewall baselines, policy exceptions, and employee training after recovery?',
            options: ['Preparation', 'Detection & Analysis', 'Containment', 'Post-Incident Activity (Lessons Learned)'],
            answerIndex: 3,
            explanation: 'Post-Incident Activity turns root-cause findings into permanent preventive and detective improvements.',
            topicTag: 'GRC M10: NIST 800-61',
          },
          {
            id: 'q-grc-m10-4',
            prompt: 'Why should outside breach counsel / Legal be integrated into the Incident Response Plan BEFORE a breach occurs?',
            options: [
              'To configure Linux kernel firewalls',
              'To manage regulatory notification clocks (e.g., 72h GDPR, SEC 4-business-day Form 8-K) and preserve legal privilege properly',
              'To replace backups',
              'To write marketing slogans',
            ],
            answerIndex: 1,
            explanation: 'Pre-chartered Legal involvement coordinates statutory notification obligations and lawful forensic communications under intense time pressure.',
            topicTag: 'GRC M10: Breach Governance',
          },
          {
            id: 'q-grc-m10-5',
            prompt: 'Walking executives and IT leads verbally through a simulated ransomware scenario around a conference table without shutting down live production servers is a:',
            options: ['Full-Interruption Failover', 'Tabletop Exercise', 'Parallel Cutover', 'Penetration Test'],
            answerIndex: 1,
            explanation: 'Tabletop exercises validate roles, escalation decision trees, and communication plans without risking production downtime.',
            topicTag: 'GRC M10: BC/DR Testing',
          },
        ],
        socraticHints: [
          {
            keywords: ['rpo', 'rto', 'mtd', 'backup'],
            guidance: 'Draw a timeline with a lightning bolt in the middle: RPO points LEFT (how far back was our last saved point / data lost?). RTO points RIGHT (how fast is the server back up?).',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m11',
    number: 11,
    title: 'Module 11: Vulnerability, Patch & Configuration Change Governance',
    certAlignment: 'Security+ 2.0/4.0 · CISA D3/D4 · CIS Controls 4 & 7',
    overview: 'Connects CVSS vs. EPSS/KEV prioritization, configuration baselines, CMDB asset inventory, and Change Advisory Board (CAB) audit trails.',
    sessions: [
      {
        id: 'grc-m11-s1',
        title: 'Session 1: Risk-Based Vulnerability Triage & Change Management Controls',
        durationMin: 16,
        summary: 'Explains why CVSS base score alone causes patch burnout and how emergency changes preserve SOX/ISO audit trails.',
        diagramType: 'audit-trail',
        sections: [
          {
            heading: '1. CVSS Severity != Real-World Exploitation Risk',
            body: 'CVSS measures technical severity (0.0–10.0), not active threat exploitation or asset context. Mature vulnerability governance combines CVSS + CISA KEV (Known Exploited Vulnerabilities catalog) / EPSS (Exploit Prediction Scoring System) + Asset Exposure/Criticality (internet-facing Crown Jewel vs. air-gapped dev VM).',
          },
          {
            heading: '2. Emergency Change Procedures',
            body: 'During an outage or zero-day exploit, you cannot wait until Thursday’s CAB meeting—but "emergency" never means "undocumented." Emergency changes require expedited out-of-band approval, peer verification where feasible, logging, and mandatory retroactive CAB review within 24–48 hours.',
          },
        ],
        terms: [
          {
            term: 'Configuration Drift',
            controlRef: 'NIST SP 800-53 CM-2/CM-6',
            definition: 'Unapproved, ad-hoc changes causing live systems to diverge from hardened golden security baselines over time.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m11-1',
            prompt: 'Which vulnerability should be remediated FIRST under risk-based vulnerability management?',
            options: [
              'CVSS 9.8 flaw on an isolated, non-routable test sandbox holding synthetic dummy data',
              'CVSS 8.6 flaw listed in CISA KEV actively exploited in the wild on your internet-facing VPN gateway',
              'CVSS 4.1 informational header notice on a brochure page',
              'Deprecated font warning in a local README',
            ],
            answerIndex: 1,
            explanation: 'Active in-the-wild exploitation (CISA KEV) on an internet-facing perimeter gateway carries far higher likelihood and business impact than a slightly higher raw CVSS score in an isolated sandbox.',
            topicTag: 'GRC M11: Vulnerability Prioritization',
          },
          {
            id: 'q-grc-m11-2',
            prompt: 'How do SOX and ISO 27001 change management standards handle urgent midnight production hotfixes?',
            options: [
              'They forbid fixing outages until next month',
              'Via a documented Emergency Change path with expedited approval and mandatory post-implementation CAB review',
              'Developers edit production directly with shared root logins and delete bash history',
              'Change tickets are optional on weekends',
            ],
            answerIndex: 1,
            explanation: 'Emergency change procedures balance operational speed with accountability through expedited authorization and retrospective review.',
            topicTag: 'GRC M11: Emergency Changes',
          },
          {
            id: 'q-grc-m11-3',
            prompt: 'Why is CIS Control 1 & 2 (Enterprise Hardware and Software Asset Inventory) considered a prerequisite for all other technical controls?',
            options: [
              'Because auditors like spreadsheets',
              'You cannot patch, baseline, monitor, or protect shadow assets you do not know exist',
              'It replaces encryption',
              'It lowers electricity usage',
            ],
            answerIndex: 1,
            explanation: 'Complete visibility over hardware, cloud workloads, and software dependencies is foundational to vulnerability and configuration governance.',
            topicTag: 'GRC M11: Asset Inventory',
          },
          {
            id: 'q-grc-m11-4',
            prompt: 'Using Infrastructure-as-Code (Terraform/Ansible) with automated checks that revert manual console tweaks primarily prevents:',
            options: ['Configuration Drift', 'Power Outages', 'Physical Tailgating', 'Brand Trademark Infringement'],
            answerIndex: 0,
            explanation: 'Declarative IaC and continuous compliance scanning detect and eliminate configuration drift from approved baselines.',
            topicTag: 'GRC M11: Baselines',
          },
          {
            id: 'q-grc-m11-5',
            prompt: 'Every standard production change ticket requires a tested Backout / Rollback Plan primarily to protect:',
            options: ['Availability and Integrity if deployment fails', 'Marketing branding', 'Physical badge readers', 'HR payroll tax brackets'],
            answerIndex: 0,
            explanation: 'Rollback plans ensure failed changes can be cleanly reverted within the maintenance window without corrupting data or causing prolonged outages.',
            topicTag: 'GRC M11: Rollback Controls',
          },
        ],
        socraticHints: [
          {
            keywords: ['cvss', 'kev', 'epss', 'patch'],
            guidance: 'CVSS = Severity if exploited. EPSS / CISA KEV = Likelihood it is being exploited right now. Asset Tier = Business Impact. Combine all three!',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m12',
    number: 12,
    title: 'Module 12: Cloud & AI Governance (Shared Responsibility & NIST AI RMF)',
    certAlignment: 'Security+ · CCSK · NIST AI RMF 1.0',
    overview: 'Maps control ownership across IaaS, PaaS, and SaaS, and introduces NIST AI Risk Management Framework governance for enterprise GenAI adoption.',
    sessions: [
      {
        id: 'grc-m12-s1',
        title: 'Session 1: Cloud Shared Responsibility Matrix & AI Governance Guardrails',
        durationMin: 16,
        summary: 'Pinpoints what never shifts to AWS/Azure/GCP (data classification, IAM permissions, prompt/input governance) across cloud and AI models.',
        diagramType: 'framework-map',
        sections: [
          {
            heading: '1. The Constant Customer Duties Across IaaS -> PaaS -> SaaS',
            body: 'In IaaS (EC2), the customer patches guest OS, middleware, apps, IAM, and data while the cloud provider secures physical data centers and hypervisors. In SaaS (M365/Salesforce), the provider patches OS and application code—yet the customer ALWAYS retains responsibility for Data Classification, User Identity & Access Permissions, Endpoint Security, and Configuration Settings.',
          },
          {
            heading: '2. NIST AI RMF 1.0 (Govern, Map, Measure, Manage)',
            body: 'NIST AI Risk Management Framework structures trustworthy AI oversight into four functions: Govern (policies, AI inventory, acceptable use banning confidential data uploads into consumer LLMs), Map (context, data provenance, IP/privacy impact), Measure (bias, hallucination rates, red-teaming), and Manage (human-in-the-loop gates, monitoring, fallback/decommission).',
          },
        ],
        terms: [
          {
            term: 'Shared Responsibility Model',
            controlRef: 'CSA CCM / AWS / Azure',
            definition: 'Division of security duties: cloud provider secures "security OF the cloud" while customer secures "security IN the cloud" varying by IaaS/PaaS/SaaS tier.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m12-1',
            prompt: 'Even in a pure SaaS deployment (like Microsoft 365 or Workday), which security domain ALWAYS remains the customer’s responsibility?',
            options: [
              'Physical biometric locks at the provider’s data center',
              'Hypervisor firmware patching',
              'Data classification, user access entitlements, and tenant security configuration',
              'HVAC chiller redundancy in Ashburn, VA',
            ],
            answerIndex: 2,
            explanation: 'No cloud provider knows which employees in your company should read payroll files—IAM entitlements and data governance always stay with the customer.',
            topicTag: 'GRC M12: Cloud Shared Responsibility',
          },
          {
            id: 'q-grc-m12-2',
            prompt: 'What are the four core functions of the NIST AI Risk Management Framework (AI RMF 1.0)?',
            options: [
              'Govern, Map, Measure, Manage',
              'Compile, Train, Scrape, Monetize',
              'Encrypt, Hash, Sign, Delete',
              'Plan, Code, Build, Ship',
            ],
            answerIndex: 0,
            explanation: 'NIST AI RMF 1.0 organizes AI risk governance around Govern, Map, Measure, and Manage.',
            topicTag: 'GRC M12: NIST AI RMF',
          },
          {
            id: 'q-grc-m12-3',
            prompt: 'An analyst pastes unredacted customer SSNs into a free public consumer chatbot whose terms permit training on user prompts. Which primary risk occurred?',
            options: [
              'Unauthorized data disclosure / exfiltration to an unapproved third party',
              'Hardware overheating',
              'SQL injection on the local keyboard',
              'BGP route hijacking',
            ],
            answerIndex: 0,
            explanation: 'Submitting regulated personal data to an unvetted external model without contractual zero-retention/BAA protections constitutes unauthorized disclosure.',
            topicTag: 'GRC M12: AI Acceptable Use',
          },
          {
            id: 'q-grc-m12-4',
            prompt: 'Requiring a licensed CPA or attorney to verify AI-drafted tax memos before sending them to clients is an example of which control?',
            options: ['Human-in-the-Loop (Administrative Detective/Preventive validation)', 'Physical Deterrent', 'Network Air-Gap', 'Risk Avoidance of all software'],
            answerIndex: 0,
            explanation: 'Human-in-the-Loop review catches hallucinations and errors before external reliance.',
            topicTag: 'GRC M12: AI Controls',
          },
          {
            id: 'q-grc-m12-5',
            prompt: 'When moving from on-premises servers to IaaS virtual machines, who patches the Linux guest operating system?',
            options: ['The cloud provider automatically', 'The customer', 'The ISP', 'ISO registrars'],
            answerIndex: 1,
            explanation: 'In IaaS, everything from the guest OS upward (OS patches, runtime, app, IAM, data) belongs to the customer.',
            topicTag: 'GRC M12: IaaS Duties',
          },
        ],
        socraticHints: [
          {
            keywords: ['cloud', 'iaas', 'paas', 'saas', 'shared'],
            guidance: 'Remember the golden rule of cloud audits: Data & Identities NEVER get outsourced. Even in 100% SaaS, you own who logs in and what they can touch.',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m13',
    number: 13,
    title: 'Module 13: Privacy Governance, Data Lifecycle & Records Retention',
    certAlignment: 'GDPR · CCPA/CPRA · NIST Privacy Framework · NIST SP 800-88',
    overview: 'Covers data classification tiers, data minimization, Retention Schedules vs. Legal Hold overrides, and NIST 800-88 media sanitization (Clear, Purge, Destroy).',
    sessions: [
      {
        id: 'grc-m13-s1',
        title: 'Session 1: Data Classification, Legal Holds & NIST 800-88 Sanitization',
        durationMin: 16,
        summary: 'Balances privacy data-minimization disposal rules against litigation Legal Holds and chooses Clear vs. Purge vs. Destroy.',
        diagramType: 'policy-hierarchy',
        sections: [
          {
            heading: '1. Retention Schedules vs. Legal Hold',
            body: 'Keeping data forever violates GDPR/CPRA storage-limitation principles and inflates breach blast radius; deleting data too early violates SOX/tax retention laws (e.g., 7-year audit workpaper/tax records). CRITICAL EXCEPTION: The moment General Counsel issues a Legal Hold (Litigation Hold), automated deletion/purging for in-scope records MUST be suspended immediately until the hold is lifted to avoid spoliation of evidence.',
          },
          {
            heading: '2. NIST SP 800-88 Media Sanitization',
            body: 'Simply running `rm` or formatting a partition only removes file-table pointers. NIST SP 800-88 defines three levels: Clear (logical overwriting safeguarding against standard keyboard/OS recovery when reusing media internally), Purge (cryptographic erase / secure SSD block erase rendering recovery infeasible even with laboratory techniques—ideal before cloud/lease return), and Destroy (shredding, pulverizing, incinerating—required when drives fail or hold top-tier secrets leaving physical custody).',
          },
        ],
        terms: [
          {
            term: 'Cryptographic Erase (CE)',
            controlRef: 'NIST SP 800-88 Rev. 1',
            definition: 'Purge technique encrypting all storage blocks with strong encryption (e.g., AES-256) and permanently destroying every copy of the encryption key.',
          },
          {
            term: 'Legal Hold',
            controlRef: 'FRCP / Corporate Governance',
            definition: 'Mandatory directive from Legal suspending normal data destruction schedules for relevant records due to pending or reasonably anticipated litigation or investigation.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m13-1',
            prompt: 'Records scheduled for routine 3-year deletion tomorrow become subject to a Legal Hold issued by General Counsel today. What must happen?',
            options: [
              'Let the automated purge run anyway to obey GDPR minimization',
              'Suspend automated deletion for all records covered by the Legal Hold immediately',
              'Encrypt the files and throw away the key',
              'Move the files to personal USB drives',
            ],
            answerIndex: 1,
            explanation: 'A Legal Hold overrides standard disposal schedules to prevent unlawful spoliation of evidence.',
            topicTag: 'GRC M13: Legal Hold',
          },
          {
            id: 'q-grc-m13-2',
            prompt: 'In cloud storage where you cannot physically shred Amazon or Google’s SSD racks, which NIST SP 800-88 Purge method renders retired sensitive volumes unrecoverable?',
            options: ['Renaming the folder to "Trash"', 'Cryptographic Erase (destroying strong AES keys securing encrypted-at-rest data)', 'Degaussing the cloud browser', 'Unplugging your monitor'],
            answerIndex: 1,
            explanation: 'Cryptographic Erase destroys the keys required to decrypt strongly encrypted ciphertext, achieving NIST 800-88 Purge in virtualized/cloud environments.',
            topicTag: 'GRC M13: NIST 800-88',
          },
          {
            id: 'q-grc-m13-3',
            prompt: 'Who is accountable for assigning the Data Classification tier (e.g., Restricted, Confidential, Internal, Public) to an HR compensation dataset?',
            options: ['The Data Owner (e.g., VP of HR)', 'The night-shift backup tape operator (Custodian)', 'The firewall vendor', 'External customers'],
            answerIndex: 0,
            explanation: 'The Data Owner (business executive) classifies data sensitivity and approves access rules; the Data Custodian (IT) implements the technical controls prescribed for that tier.',
            topicTag: 'GRC M13: Data Roles',
          },
          {
            id: 'q-grc-m13-4',
            prompt: 'Collecting a user’s date of birth, mother’s maiden name, and GPS coordinates just to subscribe to a public weekly fashion newsletter violates which core privacy principle?',
            options: ['Data Minimization / Purpose Limitation', 'High Availability', 'RAID-10 Mirroring', 'Non-Repudiation'],
            answerIndex: 0,
            explanation: 'Data Minimization requires collecting only the minimum personal attributes strictly necessary for the stated purpose.',
            topicTag: 'GRC M13: Privacy Principles',
          },
          {
            id: 'q-grc-m13-5',
            prompt: 'Why is Magnetic Degaussing ineffective for sanitizing modern NVMe Solid-State Drives (SSDs)?',
            options: [
              'SSDs store data electronically in NAND flash cells rather than magnetic platters',
              'SSDs are too fast for magnets',
              'Degaussing only works on paper',
              'SSDs never hold sensitive data',
            ],
            answerIndex: 0,
            explanation: 'Degaussing disrupts magnetic domains (HDDs/tapes) and has zero effect on solid-state NAND flash memory; SSDs require Cryptographic Erase, ATA/NVMe Secure Purge, or physical shredding.',
            topicTag: 'GRC M13: Media Sanitization',
          },
        ],
        socraticHints: [
          {
            keywords: ['owner', 'custodian', 'controller', 'processor'],
            guidance: 'Internal roles: Data Owner = VP deciding classification & who gets access; Data Custodian = IT team configuring encryption & backups. External privacy roles: Controller = decides why/how; Processor = vendor acting on instructions.',
          },
        ],
      },
    ],
  },
  {
    id: 'grc-m14',
    number: 14,
    title: 'Module 14: Capstone GRC Practitioner Board & Audit Simulation',
    certAlignment: 'ISC2 CC + Security+ + CISA + CRISC Synthesis',
    overview: 'Integrates risk quantification, control mapping, audit exception writing (5 Cs of an Audit Finding), and executive board reporting (KRIs vs. KPIs).',
    sessions: [
      {
        id: 'grc-m14-s1',
        title: 'Session 1: The 5 Cs of Audit Findings, KRIs vs. KPIs & Capstone Defense',
        durationMin: 22,
        summary: 'Writes bulletproof audit findings (Criteria, Condition, Cause, Consequence/Risk, Corrective Action) and communicates risk to the Board.',
        diagramType: 'audit-trail',
        sections: [
          {
            heading: '1. Writing Executive-Ready Audit Findings (The 5 Cs)',
            body: 'Every professional GRC audit finding contains five elements: (1) Criteria — what standard/regulation required ("Per Access Control Standard §4.2 and ISO 27001 A.5.18..."); (2) Condition — objective fact found ("3 of 25 sampled terminated employees retained active VPN credentials for 19–41 days post-termination"); (3) Cause — root process breakdown ("Contractor offboarding occurred via email outside the automated Workday-to-Okta webhook"); (4) Consequence / Effect — business risk ("Unauthorized post-employment remote access to internal repositories; forensic log check confirmed 0 post-termination logins"); (5) Corrective Action / Management Action Plan — owner + target remediation date.',
          },
          {
            heading: '2. KPIs vs. KRIs for Board Reporting',
            body: 'A Key Performance Indicator (KPI) measures operational output/efficiency backward ("94% of tickets closed on time"). A Key Risk Indicator (KRI) is an early-warning leading metric flagging rising exposure toward a risk tolerance threshold ("Number of internet-facing critical assets exceeding 14-day patch SLA jumped from 2 to 19"). Boards govern via KRIs tied to business impact.',
          },
        ],
        terms: [
          {
            term: '5 Cs of an Audit Finding',
            controlRef: 'CISA D1 / IIA',
            definition: 'Criteria, Condition, Cause, Consequence (Effect), and Corrective Action Plan (with owner and due date).',
          },
          {
            term: 'KRI (Key Risk Indicator)',
            controlRef: 'CRISC D3',
            definition: 'Leading metric providing early warning that risk exposure is trending toward or breaching established risk tolerance thresholds.',
          },
        ],
        quiz: [
          {
            id: 'q-grc-m14-1',
            prompt: 'In an audit report, "3 of 25 sampled terminated contractors retained active AWS console logins after their contract end date" represents which of the 5 Cs?',
            options: ['Criteria', 'Condition', 'Corrective Action', 'Risk Appetite'],
            answerIndex: 1,
            explanation: 'Condition states the factual, quantified evidence discovered during testing; Criteria is the standard against which it was measured.',
            topicTag: 'GRC M14: 5 Cs of Audit',
          },
          {
            id: 'q-grc-m14-2',
            prompt: 'Why should an auditor immediately check authentication logs upon discovering that 3 terminated contractors still had active accounts?',
            options: [
              'To quantify actual Consequence/Effect—determining whether an administrative control failure escalated into an active security breach',
              'To secretly delete the accounts themselves without telling IAM',
              'Because auditors own system administration',
              'To skip writing the finding',
            ],
            answerIndex: 0,
            explanation: 'Checking whether lingering accounts were actually used establishes real impact (control deficiency vs. active unauthorized access incident), while preserving auditor independence.',
            topicTag: 'GRC M14: Audit Investigation',
          },
          {
            id: 'q-grc-m14-3',
            prompt: 'Which metric is the strongest Key Risk Indicator (KRI) for an Audit & Risk Committee dashboard?',
            options: [
              'Total number of raw firewall packets blocked this month (412 million)',
              'Percentage of Tier-1 Crown Jewel systems with unpatched CISA-KEV vulnerabilities past the 14-day SLA threshold',
              'Number of coffee cups consumed by the SOC',
              'Total lines of policy text written in 2026',
            ],
            answerIndex: 1,
            explanation: 'A true KRI measures exposure on critical business assets relative to an actionable risk tolerance threshold, unlike vanity volume counters.',
            topicTag: 'GRC M14: KRIs vs Vanity Metrics',
          },
          {
            id: 'q-grc-m14-4',
            prompt: 'To preserve CISA / IIA auditor independence, an internal IT auditor MUST NOT:',
            options: [
              'Recommend control objectives',
              'Design, implement, or operationally own the production controls they will subsequently audit',
              'Interview system administrators',
              'Review SOC 2 reports',
            ],
            answerIndex: 1,
            explanation: 'Auditors cannot audit their own operational work without impairing independence and objectivity.',
            topicTag: 'GRC M14: Auditor Independence',
          },
          {
            id: 'q-grc-m14-5',
            prompt: 'A Management Action Plan (MAP) returned by engineering in response to an audit finding is incomplete unless it specifies:',
            options: [
              'At least five buzzwords',
              'Concrete root-cause remediation steps, a single named accountable owner, and a realistic target completion date',
              'Blame assigned to a former employee',
              'An indefinite "TBD" timeline',
            ],
            answerIndex: 1,
            explanation: 'Remediation tracking requires specific root-cause action, a named accountable owner, and a firm due date.',
            topicTag: 'GRC M14: Remediation Governance',
          },
        ],
        socraticHints: [
          {
            keywords: ['5 cs', 'criteria', 'condition', 'cause', 'consequence'],
            guidance: 'Criteria = What SHOULD be true (the standard). Condition = What IS true (your sample facts). Cause = WHY the gap happened. Consequence = SO WHAT (business risk). Corrective Action = WHO fixes it by WHEN.',
          },
        ],
      },
    ],
  },
];
