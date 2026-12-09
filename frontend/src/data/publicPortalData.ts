export interface AnnouncementItem {
  id: string;
  categoryEn: string;
  categoryTl: string;
  tone: 'emerald' | 'amber' | 'blue' | 'slate';
  titleEn: string;
  titleTl: string;
  bodyEn: string;
  bodyTl: string;
  timestamp: string;
  sourceEn: string;
  sourceTl: string;
}

export interface LegalSection {
  id: string;
  headingEn: string;
  headingTl: string;
  paragraphsEn: string[];
  paragraphsTl: string[];
}

export interface LegalDocumentItem {
  slug: 'terms' | 'privacy' | 'storage' | 'verification' | 'eligibility' | 'issuance';
  docNumber: number;
  shortLabelEn: string;
  shortLabelTl: string;
  titleEn: string;
  titleTl: string;
  categoryEn: string;
  categoryTl: string;
  summaryEn: string;
  summaryTl: string;
  highlightsEn: string[];
  highlightsTl: string[];
  version: string;
  lastUpdated: string;
  readTimeEn: string;
  readTimeTl: string;
  preparedBy: string;
  sections: LegalSection[];
}

export const PUBLIC_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'boss-renewal-2026',
    categoryEn: 'Renewal Schedule',
    categoryTl: 'Iskedyul ng Renewal',
    tone: 'emerald',
    titleEn: 'Annual Business Permit Renewal (BOSS) & Zero-Penalty Filing Window',
    titleTl: 'Taunang Business Permit Renewal (BOSS) at Zero-Penalty Filing Window',
    bodyEn:
      'All registered commercial establishments and MSMEs may now submit annual business permit renewals online via GovServe without visiting City Hall. Renewals filed within the statutory window qualify for automatic tax assessment and zero surcharge penalties.',
    bodyTl:
      'Lahat ng nakarehistrong negosyo at MSME ay maaari nang magsumite ng taunang business permit renewal online sa GovServe nang hindi na kailangang pumila sa City Hall. Ang mga maagang magre-renew ay walang multa o surcharge.',
    timestamp: 'Dec 3, 2026, 8:30 AM',
    sourceEn: 'BPLO Official Broadcast',
    sourceTl: 'Opisyal na Abiso ng BPLO',
  },
  {
    id: 'obo-bfp-inspection-notice',
    categoryEn: 'Inspection Notice',
    categoryTl: 'Abiso sa Inspeksyon',
    tone: 'amber',
    titleEn: 'Mandatory OBO Structural & BFP Fire Safety Inspection Scheduling',
    titleTl: 'Mandatoryong Iskedyul ng OBO Structural at BFP Fire Safety Inspection',
    bodyEn:
      'Applicants with Building Permit filings under "For Technical Inspection" status must confirm their digital site inspection slot through the Citizen Portal. Please ensure signed architectural blueprints and Engineer PRC credentials are ready on-site.',
    bodyTl:
      'Ang lahat ng aplikante ng Building Permit na nasa status na "For Technical Inspection" ay kinakailangang kumpirmahin ang kanilang site inspection slot sa Citizen Portal. Ihanda ang pirmadong blueprints at PRC credentials ng inhinyero.',
    timestamp: 'Dec 2, 2026, 2:15 PM',
    sourceEn: 'Office of the Building Official (OBO)',
    sourceTl: 'Tanggapan ng Building Official (OBO)',
  },
  {
    id: 'mtop-franchise-clusters',
    categoryEn: 'Franchise Advisory',
    categoryTl: 'Abiso sa Prangkisa',
    tone: 'blue',
    titleEn: 'MTOP Tricycle & Public Transport Franchise Cluster Renewal Guidelines',
    titleTl: 'Mga Gabay sa Renewal ng Prangkisa ng Traysikel at Transportasyon (MTOP)',
    bodyEn:
      'Operators under District 1–6 TODA clusters can now process annual MTOP renewals, route amendments, and special trip clearances digitally. Duplicate chassis or engine serial records are automatically cross-checked against the LTO municipal registry.',
    bodyTl:
      'Ang mga operator sa ilalim ng District 1–6 TODA clusters ay maaari nang magproseso online ng taunang MTOP renewal, route amendment, at special trip clearance. Awtomatikong sinusuri ang engine at chassis serial numbers laban sa LTO registry.',
    timestamp: 'Nov 30, 2026, 10:00 AM',
    sourceEn: 'Municipal Transport & Franchising Office',
    sourceTl: 'Tanggapan ng Prangkisa at Transportasyon',
  },
  {
    id: 'qr-epermit-ai-ocr',
    categoryEn: 'System Advisory',
    categoryTl: 'Abiso ng Sistema',
    tone: 'slate',
    titleEn: '24/7 AI Document Pre-Screening & Tamper-Proof QR E-Permit Verification Live',
    titleTl: '24/7 AI Document Pre-Screening at Tamper-Proof QR E-Permit Verification',
    bodyEn:
      'GovServe now performs automated OCR readability validation and forensic seal verification on uploaded DTI, SEC, Barangay Clearance, and blueprint documents. Official released permits include a public QR code verifiable anytime via /track.',
    bodyTl:
      'Awtomatiko nang sinusuri ng GovServe AI ang kalinawan at integridad ng mga in-upload na DTI, SEC, Barangay Clearance, at blueprint. Bawat aprubadong e-permit ay may opisyal na QR code na puwedeng i-verify anumang oras sa /track.',
    timestamp: 'Nov 28, 2026, 4:45 PM',
    sourceEn: 'GovServe Digital Governance Desk',
    sourceTl: 'GovServe Digital Governance Desk',
  },
];

export const LEGAL_DOCUMENTS: LegalDocumentItem[] = [
  {
    slug: 'terms',
    docNumber: 1,
    shortLabelEn: 'Terms of Use',
    shortLabelTl: 'Mga Tuntunin',
    titleEn: 'Terms of Use',
    titleTl: 'Mga Tuntunin ng Paggamit',
    categoryEn: 'User Agreement',
    categoryTl: 'Kasunduan ng Gumagamit',
    summaryEn:
      'The rules every citizen applicant, business owner, and LGU evaluator agrees to when using GovServe Permits & Licensing Management.',
    summaryTl:
      'Ang mga patakaran na sinasang-ayunan ng bawat mamamayan, negosyante, at kawani ng LGU sa paggamit ng GovServe Permits & Licensing Management.',
    highlightsEn: [
      'Covers Citizen Portal filings, Business, Building, MTOP, and Barangay clearances',
      'Requires truthful declarations and authentic digital supporting documents',
      'Defines authorized LGU evaluator and administrator responsibilities',
      'Explains suspension rules for falsified or tampered permit submissions',
    ],
    highlightsTl: [
      'Saklaw ang Citizen Portal, Business, Building, MTOP, at Barangay clearances',
      'Kinakailangan ang tapat na deklarasyon at lehitimong digital na dokumento',
      'Itinatakda ang tungkulin ng mga awtorisadong LGU evaluator at admin',
      'Ipinaliliwanag ang parusa sa palsipikado o binagong dokumento',
    ],
    version: '1.0',
    lastUpdated: '2026-11-15',
    readTimeEn: '2 min read',
    readTimeTl: '2 minutong basa',
    preparedBy: 'GovServe Permits & Licensing Team',
    sections: [
      {
        id: 'section-1',
        headingEn: '1. Who can use GovServe Permits & Licensing',
        headingTl: '1. Sino ang maaaring gumamit ng GovServe Permits & Licensing',
        paragraphsEn: [
          'GovServe Permits & Licensing Management is the official local government digital portal for filing, evaluating, and issuing Business Permits, Building Permits, Franchise & Transport (MTOP) clearances, and Barangay Business Clearances.',
          'Citizen and business owner accounts may register directly through the portal. Accounts for BPLO evaluators, OBO engineers, MTOP officers, and system administrators are provisioned exclusively by authorized LGU administrators.',
        ],
        paragraphsTl: [
          'Ang GovServe Permits & Licensing Management ay opisyal na digital portal ng Lokal na Pamahalaan para sa paghahain, pagsusuri, at paglalabas ng Business Permit, Building Permit, Prangkisa (MTOP), at Barangay Clearance.',
          'Ang mga mamamayan at negosyante ay maaaring mag-rehistro nang direkta sa portal. Ang mga account para sa BPLO, OBO, MTOP, at System Admin ay ibinibigay lamang ng awtorisadong opisina ng LGU.',
        ],
      },
      {
        id: 'section-2',
        headingEn: '2. Your citizen & business registrant account',
        headingTl: '2. Ang iyong Citizen at Business account',
        paragraphsEn: [
          'You are responsible for maintaining the confidentiality of your registered email address, password, and 6-digit OTP verification codes. All permit applications filed under your authenticated session are legally attributed to your registrant profile.',
          'Repeated failed sign-in attempts trigger automated temporary lockouts to safeguard your business and personal records from unauthorized access.',
        ],
        paragraphsTl: [
          'Ikaw ang responsable sa seguridad ng iyong nakarehistrong email, password, at 6-digit OTP code. Lahat ng permit na isinumite sa iyong account ay nakatala sa iyong opisyal na profile.',
          'Ang paulit-ulit na maling pag-login ay awtomatikong magla-lock pansamantala upang protektahan ang iyong account laban sa hindi awtorisadong paggamit.',
        ],
      },
      {
        id: 'section-3',
        headingEn: '3. Truthful applications and authentic documents',
        headingTl: '3. Totoong impormasyon at lehitimong mga dokumento',
        paragraphsEn: [
          'Every applicant warrants that all uploaded DTI/SEC certificates, lease contracts, PRC dry-sealed blueprints, LTO OR/CR documents, and Barangay endorsements are genuine and unaltered.',
          'Submitting forged, recycled, or digitally altered files will trigger automated forensic alerts, immediate application hold or rejection, and possible administrative or criminal referral under municipal ordinances.',
        ],
        paragraphsTl: [
          'Pinatutunayan ng bawat aplikante na tunay at hindi binago ang lahat ng na-upload na DTI/SEC, kontrata ng upa, blueprint na may PRC seal, LTO OR/CR, at Barangay Clearance.',
          'Ang pagsusumite ng peke o binagong dokumento ay awtomatikong maa-alert sa Fraud Desk at maaaring magresulta sa pagkansela ng aplikasyon at legal na aksyon.',
        ],
      },
      {
        id: 'section-4',
        headingEn: '4. Service availability & regulatory compliance',
        headingTl: '4. Availability ng serbisyo at pagsunod sa batas',
        paragraphsEn: [
          'GovServe operates 24/7 for online filing and QR permit verification. Scheduled maintenance windows or statutory fee updates are published in advance through the Official Announcements feed.',
          'All digital workflows adhere to Republic Act No. 11032 (Ease of Doing Business and Efficient Government Service Delivery Act / ARTA) turnaround standards.',
        ],
        paragraphsTl: [
          'Bukas ang GovServe 24/7 para sa online filing at QR permit verification. Ang mga nakatakdang maintenance o pagbabago sa bayarin ay inaanunsyo sa Announcements page.',
          'Sumusunod ang lahat ng proseso sa Republic Act No. 11032 (Ease of Doing Business / ARTA) para sa mabilis at malinaw na serbisyo publiko.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    docNumber: 2,
    shortLabelEn: 'Privacy Notice',
    shortLabelTl: 'Abiso sa Privacy',
    titleEn: 'Privacy Notice',
    titleTl: 'Abiso sa Privacy ng Data',
    categoryEn: 'Data Privacy · RA 10173',
    categoryTl: 'Privacy ng Data · RA 10173',
    summaryEn:
      'How GovServe collects, processes, protects, and retains your personal and business permitting data in compliance with the Philippine Data Privacy Act of 2012.',
    summaryTl:
      'Paano kinokolekta, pinoproseso, pinoprotektahan, at iniingatan ng GovServe ang iyong personal at pang-negosyong impormasyon alinsunod sa Data Privacy Act of 2012.',
    highlightsEn: [
      'Full compliance with Republic Act No. 10173 (Data Privacy Act of 2012)',
      'Collects only information necessary for permitting, taxation, and inspection',
      'Protected via HTTPS encryption, role-based access control, and audit logs',
      'Details your rights as a data subject to access, correct, or inquire',
    ],
    highlightsTl: [
      'Ganap na pagsunod sa Republic Act No. 10173 (Data Privacy Act of 2012)',
      'Kinokolekta lamang ang data na kailangan para sa permit at inspeksyon',
      'Protektado ng HTTPS encryption, role-based access, at audit logs',
      'Nakasaad ang iyong karapatan na makita o itama ang iyong personal na data',
    ],
    version: '1.0',
    lastUpdated: '2026-11-15',
    readTimeEn: '2 min read',
    readTimeTl: '2 minutong basa',
    preparedBy: 'LGU Data Protection Office',
    sections: [
      {
        id: 'section-1',
        headingEn: '1. Information we collect',
        headingTl: '1. Mga impormasyong aming kinokolekta',
        paragraphsEn: [
          'When you register or file a permit application, GovServe collects identity details (full name, birth date, address, mobile number, email), business or property declarations (DTI/SEC number, capitalization, lot/building plans, vehicle plate/chassis), and uploaded supporting documents.',
          'System audit logs also record submission timestamps, evaluation milestones, and tamper-evident hashes strictly for regulatory accountability.',
        ],
        paragraphsTl: [
          'Kapag nag-rehistro o nag-file ng permit, kinokolekta ng GovServe ang iyong pangalan, tirahan, numero ng telepono, email, detalye ng negosyo o ari-arian, at mga dokumentong kinakailangan.',
          'Naitatala rin sa system audit logs ang oras ng pagsusumite at bawat hakbang ng pagsusuri para sa transparency.',
        ],
      },
      {
        id: 'section-2',
        headingEn: '2. Lawful purpose of processing',
        headingTl: '2. Legal na layunin ng pagproseso',
        paragraphsEn: [
          'Your personal and enterprise records are processed solely to evaluate permit eligibility, compute municipal fees and taxes, coordinate BPLO/OBO/BFP/MTOP inspections, and issue verifiable digital QR e-permits.',
          'GovServe never sells, rents, or discloses citizen data to unauthorized private third parties.',
        ],
        paragraphsTl: [
          'Ginagamit lamang ang iyong data upang suriin ang permit, kwentahin ang tamang buwis o bayarin, i-coordinate ang inspeksyon ng BPLO/OBO/BFP/MTOP, at maglabas ng QR e-permit.',
          'Hindi kailanman ibebenta o ibabahagi ng GovServe ang iyong data sa mga hindi awtorisadong pribadong partido.',
        ],
      },
      {
        id: 'section-3',
        headingEn: '3. Data security & your rights under RA 10173',
        headingTl: '3. Seguridad ng data at mga karapatan mo sa RA 10173',
        paragraphsEn: [
          'All transmissions are secured via TLS/HTTPS encryption. Only authorized LGU personnel assigned to your permitting department may inspect your uploaded dossier, and every view is logged.',
          'Under RA 10173, you have the right to be informed, access your records, request rectification of inaccurate details, and file privacy inquiries with the LGU Data Protection Officer.',
        ],
        paragraphsTl: [
          'Lahat ng pagpapadala ng data ay protektado ng HTTPS encryption. Ang mga awtorisadong evaluator lamang ang may akses sa iyong dossier at bawat pagsusuri ay naka-log.',
          'Sa ilalim ng RA 10173, may karapatan kang malaman, makita, at ipatama ang iyong personal na impormasyon sa pamamagitan ng LGU Data Protection Officer.',
        ],
      },
    ],
  },
  {
    slug: 'storage',
    docNumber: 3,
    shortLabelEn: 'Browser Storage',
    shortLabelTl: 'Browser Storage',
    titleEn: 'Browser Storage Notice',
    titleTl: 'Abiso sa Browser Storage',
    categoryEn: 'Session & Cookies',
    categoryTl: 'Session at Cookies',
    summaryEn:
      'Transparent disclosure of how GovServe uses essential browser storage (`sessionStorage` and `localStorage`) for login sessions, language preference, and draft forms.',
    summaryTl:
      'Malinaw na paliwanag kung paano ginagamit ng GovServe ang browser storage para sa iyong login session, piniling wika, at draft ng aplikasyon.',
    highlightsEn: [
      'No third-party advertising trackers or cross-site marketing cookies',
      'Stores active login session safely in sessionStorage for portal continuity',
      'Remembers your English/Filipino language and dashboard theme settings',
      'Allows you to clear stored preferences anytime via your browser settings',
    ],
    highlightsTl: [
      'Walang third-party advertising tracker o marketing cookies',
      'Iniimbak nang ligtas ang aktibong login session sa sessionStorage',
      'Tinatandaan ang piniling wika (English/Filipino) at theme preference',
      'Maaaring burahin anumang oras sa settings ng iyong browser',
    ],
    version: '1.0',
    lastUpdated: '2026-11-15',
    readTimeEn: '1 min read',
    readTimeTl: '1 minutong basa',
    preparedBy: 'GovServe Engineering Team',
    sections: [
      {
        id: 'section-1',
        headingEn: '1. Essential functional storage only',
        headingTl: '1. Mahahalagang functional storage lamang',
        paragraphsEn: [
          'GovServe uses strictly necessary browser storage keys to keep your authenticated session active while navigating permit forms, remember your English or Filipino language preference, and retain your chosen Admin dashboard theme.',
          'We do not deploy behavioral advertising pixels, social tracking beacons, or commercial analytics cookies.',
        ],
        paragraphsTl: [
          'Gumagamit lamang ang GovServe ng mahahalagang browser storage keys upang manatiling aktibo ang iyong session habang nagsasagot ng form, at matandaan ang piniling wika at theme.',
          'Hindi kami gumagamit ng anumang advertising trackers o commercial cookies.',
        ],
      },
      {
        id: 'section-2',
        headingEn: '2. Session expiration & shared devices',
        headingTl: '2. Pag-expire ng session sa pampublikong computer',
        paragraphsEn: [
          'If you access GovServe from a shared kiosk or public computer, always click "Sign Out" when finished so your local session tokens are cleared immediately.',
        ],
        paragraphsTl: [
          'Kung gumagamit ka ng pampublikong computer o kiosk, ugaliing pindutin ang "Sign Out" pagkatapos upang mabura agad ang iyong aktibong session.',
        ],
      },
    ],
  },
  {
    slug: 'verification',
    docNumber: 4,
    shortLabelEn: 'Document Verification',
    shortLabelTl: 'Beripikasyon',
    titleEn: 'Application & Document Verification Policy',
    titleTl: 'Patakaran sa Beripikasyon ng Dokumento',
    categoryEn: 'AI OCR & Integrity',
    categoryTl: 'AI OCR at Integridad',
    summaryEn:
      'Explains how uploaded permits, government IDs, DTI/SEC registrations, and architectural blueprints undergo automated AI OCR validation and forensic tampering checks.',
    summaryTl:
      'Nagpapaliwanag kung paano sinusuri ng AI OCR at forensic tampering check ang mga na-upload na ID, DTI/SEC, at blueprints.',
    highlightsEn: [
      'Minimum OCR confidence thresholds ensure scanned documents are legible',
      'Forensic tampering guard flags cloned seals, altered dates, or edited PDFs',
      'Human-in-the-loop review guarantees no citizen is rejected without oversight',
      'Every AI screening result is logged with a cryptographic SHA-256 audit hash',
    ],
    highlightsTl: [
      'Sinusuri ng OCR confidence threshold ang kalinawan ng bawat scanned file',
      'Nadedetect ng forensic guard ang pekeng selyo o binagong dokumento',
      'May human evaluator review upang matiyak ang patas na pagsusuri',
      'Bawat AI screening ay naka-record sa immutable SHA-256 audit trail',
    ],
    version: '1.0',
    lastUpdated: '2026-11-15',
    readTimeEn: '2 min read',
    readTimeTl: '2 minutong basa',
    preparedBy: 'AI Governance & Regulatory Desk',
    sections: [
      {
        id: 'section-1',
        headingEn: '1. Automated OCR & completeness screening',
        headingTl: '1. Awtomatikong OCR at pagsusuri ng kumpletong dokumento',
        paragraphsEn: [
          'Upon upload, GovServe runs Optical Character Recognition (OCR) to verify that applicant names, business trade names, plate/chassis numbers, and issuance dates match your submitted application fields.',
          'Blurry, cropped, or low-confidence scans below the municipal readability threshold are automatically flagged for re-upload or manual evaluator inspection.',
        ],
        paragraphsTl: [
          'Pagka-upload ng dokumento, sinusuri ng GovServe OCR kung tugma ang pangalan, pangalan ng negosyo, chassis number, at petsa sa inyong application form.',
          'Ang malabo o hindi mabasa nang malinaw na scan ay awtomatikong ipinapa-review sa human evaluator o ipinapa-reupload.',
        ],
      },
      {
        id: 'section-2',
        headingEn: '2. Forensic tampering & human oversight',
        headingTl: '2. Forensic tampering check at human oversight',
        paragraphsEn: [
          'Uploaded structural plans, PRC dry seals, and official clearances are screened for digital alteration anomalies. Any flagged dossier is escalated to the LGU Fraud & Risk Review Desk where an authorized municipal officer conducts final verification.',
          'Automated AI risk scores serve as decision-support tools; final denials or sanctions always involve documented human officer review.',
        ],
        paragraphsTl: [
          'Sinusuri ang mga blueprint, PRC dry seal, at clearance laban sa digital alteration. Ang anumang kahina-hinalang dokumento ay dumadaan sa masusing pagsusuri ng awtorisadong opisyal ng LGU.',
          'Ang AI score ay gabay lamang; ang pinal na desisyon ay laging may dokumentadong pagsusuri ng tao.',
        ],
      },
    ],
  },
  {
    slug: 'eligibility',
    docNumber: 5,
    shortLabelEn: 'Eligibility Policy',
    shortLabelTl: 'Patakaran sa Pagsusuri',
    titleEn: 'Permit Eligibility & Evaluation Policy',
    titleTl: 'Patakaran sa Kwalipikasyon at Pagsusuri ng Permit',
    categoryEn: 'Regulatory Compliance',
    categoryTl: 'Pagsunod sa Regulasyon',
    summaryEn:
      'Standards governing Business Permit, Building Permit, MTOP Franchise, and Barangay Clearance qualification, capitalization ceilings, and multi-office endorsements.',
    summaryTl:
      'Mga pamantayan sa kwalipikasyon at pagsusuri ng Business Permit, Building Permit, MTOP Prangkisa, at Barangay Clearance.',
    highlightsEn: [
      'Defines required clearances across BPLO, OBO, BFP, MTOP, and Barangay',
      'Explains fast-track renewal eligibility for compliant zero-violation businesses',
      'Outlines mandatory physical site inspections for high-risk or structural builds',
      'Guarantees transparent deficiency notices when additional documents are needed',
    ],
    highlightsTl: [
      'Itinatakda ang kinakailangang clearance sa BPLO, OBO, BFP, MTOP, at Barangay',
      'Ipinaliliwanag ang fast-track renewal para sa mga sumusunod sa regulasyon',
      'Nakasaad ang mandatory inspection para sa malalaking konstruksyon',
      'Malinaw na abiso kung may kulang pang dokumento na kailangang kumpletuhin',
    ],
    version: '1.0',
    lastUpdated: '2026-11-15',
    readTimeEn: '2 min read',
    readTimeTl: '2 minutong basa',
    preparedBy: 'BPLO & Regulatory Evaluation Committee',
    sections: [
      {
        id: 'section-1',
        headingEn: '1. Department-specific documentary requirements',
        headingTl: '1. Mga dokumentong kinakailangan kada departamento',
        paragraphsEn: [
          'Business Permits require valid DTI/SEC registration, Barangay Business Clearance, proof of address/lease, and BFP Fire Safety Inspection Certificate (FSIC) where applicable. Building Permits require PRC-signed architectural, structural, electrical, and sanitary plans.',
          'Franchise & Transport (MTOP) applications require active LTO OR/CR, TODA endorsement, and non-duplicate chassis verification.',
        ],
        paragraphsTl: [
          'Kinakailangan sa Business Permit ang DTI/SEC, Barangay Business Clearance, patunay ng lokasyon, at BFP FSIC. Sa Building Permit naman ay kinakailangan ang blueprints na may pirma ng lisensyadong inhinyero at arkitekto.',
          'Para sa MTOP Franchise, kailangan ang aktibong LTO OR/CR, TODA endorsement, at beripikasyon na walang kaparehong chassis number.',
        ],
      },
      {
        id: 'section-2',
        headingEn: '2. Deficiency curing & reconsideration',
        headingTl: '2. Pagkumpleto ng kulang na dokumento',
        paragraphsEn: [
          'If an evaluator identifies a missing clearance or technical discrepancy, your application status updates to "Action Required" with itemized instructions so you can upload corrected files without restarting from scratch.',
        ],
        paragraphsTl: [
          'Kung may makitang kulang na dokumento, mag-a-update ang status sa "Action Required" na may malinaw na gabay upang ma-upload agad ang kulang nang hindi na uulit mula umpisa.',
        ],
      },
    ],
  },
  {
    slug: 'issuance',
    docNumber: 6,
    shortLabelEn: 'E-Permit & QR Policy',
    shortLabelTl: 'E-Permit at QR',
    titleEn: 'E-Permit Issuance & QR Authenticity Policy',
    titleTl: 'Patakaran sa Paglalabas ng E-Permit at QR Code',
    categoryEn: 'Digital Permits & QR',
    categoryTl: 'Digital Permit at QR',
    summaryEn:
      'Rules governing the legal validity, cryptographic QR verification, annual renewal cycle, and revocation of official digital permits issued through GovServe.',
    summaryTl:
      'Mga patakaran tungkol sa legal na bisa, QR verification, taunang renewal, at pagbawi ng mga opisyal na e-permit mula sa GovServe.',
    highlightsEn: [
      'Digital E-Permits with official QR codes carry full municipal legal validity',
      'Anyone can verify permit authenticity live via the Public Tracker (/track)',
      'Covers mandatory display of business permits and validity expiration periods',
      'Explains immediate QR revocation if a permit is suspended or invalidated',
    ],
    highlightsTl: [
      'May ganap na legal na bisa ang mga digital E-Permit na may opisyal na QR code',
      'Puwedeng i-verify ng sinuman ang pagiging tunay ng permit sa /track',
      'Nakasaad ang patakaran sa pagpaskil ng permit at petsa ng validity',
      'Agarang pag-revoke ng QR code sakaling masuspinde o makansela ang permit',
    ],
    version: '1.0',
    lastUpdated: '2026-11-15',
    readTimeEn: '2 min read',
    readTimeTl: '2 minutong basa',
    preparedBy: 'Office of the Municipal Treasurer & BPLO',
    sections: [
      {
        id: 'section-1',
        headingEn: '1. Legal validity & QR verification',
        headingTl: '1. Legal na bisa at beripikasyon ng QR code',
        paragraphsEn: [
          'Each approved permit released via GovServe bears a unique Reference Code and cryptographically verifiable QR code linked directly to the live municipal registry.',
          'Inspectors, partner banks, suppliers, and citizens may scan the QR code or enter the reference number at /track to confirm real-time active status, business name, and validity period.',
        ],
        paragraphsTl: [
          'Bawat aprubadong permit mula sa GovServe ay may natatanging Reference Code at QR code na direktang nakakonekta sa live registry ng LGU.',
          'Maaaring i-scan ng mga inspector, bangko, o mamamayan ang QR code sa /track upang tiyakin na aktibo at tunay ang permit.',
        ],
      },
      {
        id: 'section-2',
        headingEn: '2. Renewal, amendments, and revocation',
        headingTl: '2. Renewal, pagbabago, at pagbawi ng permit',
        paragraphsEn: [
          'Business Permits and MTOP Franchises must be renewed annually according to municipal tax schedules. Material changes in business location, ownership, or transport route require an amendment filing.',
          'If a permit is revoked due to ordinance violation or discovered fraud, its public QR status immediately reflects "Revoked / Invalid".',
        ],
        paragraphsTl: [
          'Ang Business Permit at MTOP Franchise ay kailangang i-renew taon-taon. Ang pagbabago sa lokasyon, may-ari, o ruta ay nangangailangan ng amendment application.',
          'Kung mabawi ang permit dahil sa paglabag o pandaraya, agad na lalabas sa public QR tracker ang status na "Revoked / Invalid".',
        ],
      },
    ],
  },
];

