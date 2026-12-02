// First aid course for driving licence applicants (Nothelferkurs / cours de
// premiers secours / corso di primo soccorso). Rules follow the ASTRA/OFROU
// instructions of 30 October 2026, in force from 1 January 2027.

// Publish the official recognition claims only once ASTRA's written approval
// has arrived. Until then they show in dev only, so the draft can be reviewed.
export const ASTRA_RECOGNISED = false;

export const drivingLicenceCourse = {
  slug: "driving-licence",
  minPrice: 100,
  maxPrice: 150,
  hours: 10,
  maximumParticipants: 12,
  validityYears: 6,
};

type Language = "en" | "fr" | "de" | "it";

interface DrivingLicenceCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  heroImageLabel: string;
  factsLabel: string;
  facts: { value: string; label: string }[];
  ctaDates: string;
  ctaWhatsApp: string;
  ctaCall: string;
  whatsAppMessage: string;
  recognitionTitle: string;
  recognition: string;
  whoTitle: string;
  who: string[];
  scheduleTitle: string;
  schedule: string[];
  contentTitle: string;
  contentIntro: string;
  content: string[];
  practiceTitle: string;
  practice: string[];
  photoAlt: string;
  whyTitle: string;
  why: string[];
  groupsTitle: string;
  groups: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  closingTitle: string;
  closing: string;
  tagline: string;
  trainingTeaserTitle: string;
  trainingTeaser: string;
  trainingTeaserLink: string;
  enquiryCourseName: string;
}

const en: DrivingLicenceCopy = {
  metaTitle: "First aid course for driving licence applicants in Switzerland",
  metaDescription:
    "10-hour weekend first aid course for your Swiss learner's permit, taught in English, French, German or Italian. Small groups of up to 12, CHF 100–150.",
  eyebrow: "Learner driver first aid course",
  title: "First aid course for driving licence applicants",
  subtitle: "Your first step towards your Swiss driving licence",
  intro:
    "Knowing how to react in an emergency is more than a requirement for your driving licence. It is a life-saving skill that stays with you for life. Swiss Defibrillator offers practical, interactive first aid courses for driving licence applicants in Switzerland, taught in English, French, German or Italian.",
  heroImageLabel: "Car with a Swiss learner driver L plate",
  factsLabel: "Course facts",
  facts: [
    { value: "10 hours", label: "over one weekend" },
    { value: "Max. 12", label: "participants per course" },
    { value: "70%", label: "hands-on practice" },
    { value: "4 languages", label: "English, French, German, Italian" },
    { value: "CHF 100–150", label: "per participant, confirmation included" },
  ],
  ctaDates: "Request course dates",
  ctaWhatsApp: "WhatsApp us",
  ctaCall: "Call us",
  whatsAppMessage:
    "Hello, I would like information about the next first aid course for driving licence applicants.",
  recognitionTitle: "Officially recognised",
  recognition:
    "Our first aid courses for driving licence applicants are recognised by the Swiss Federal Roads Office (FEDRO / ASTRA / OFROU / USTRA) and meet the Swiss training and quality assurance requirements. After the course, your attendance is officially confirmed. The confirmation is valid throughout Switzerland for six years from the end of the course.",
  whoTitle: "Who needs this course?",
  who: [
    "You need a recognised first aid course before you can obtain a learner's permit for a car (category B, B1) or a motorcycle (A, A1).",
    "You do not need it if you already hold a licence in one of these categories. Some medical and healthcare professionals are also exempt.",
    "Your course confirmation stays valid for six years, so you can take the course well before you apply.",
  ],
  scheduleTitle: "How the weekend works",
  schedule: [
    "Saturday: 5 hours of training",
    "Sunday: 5 hours of training",
    "Breaks included, with a longer break in the middle of each day",
    "In person, in a small group of up to 12 participants",
    "Taught in English, French, German or Italian",
  ],
  contentTitle: "What you will learn",
  contentIntro:
    "You will gain the knowledge and practical skills you need to respond effectively in an emergency, especially at a road traffic accident.",
  content: [
    "Recognising and assessing emergency situations",
    "Personal safety and securing the scene of an accident",
    "Correct behaviour at road traffic accidents, including on the motorway",
    "Alerting the emergency services (144, 112)",
    "Assessing injured or unconscious persons",
    "Checking consciousness and breathing",
    "Recovery position",
    "Cardiopulmonary resuscitation (CPR)",
    "Using an automated external defibrillator (AED)",
    "Choking and airway obstruction",
    "Severe bleeding and wound care",
    "Recognising and managing shock",
    "First aid for burns, fractures and other injuries",
    "Emergency rescue from a vehicle when necessary",
    "Psychological support for injured persons",
    "Practical exercises and realistic emergency scenarios",
  ],
  practiceTitle: "Learn by doing",
  practice: [
    "About 70% of the course is practical training with professional resuscitation manikins, training defibrillators and first aid equipment.",
    "In a small group, every participant practises the essential life-saving techniques and gets individual guidance in a friendly, supportive atmosphere.",
    "No previous first aid knowledge is required.",
  ],
  photoAlt:
    "Monica Aleman leading a training session at a board of sticky notes",
  whyTitle: "Why choose Swiss Defibrillator?",
  why: [
    "Specialised in first aid and BLS-AED training since 2014",
    "Experienced instructor with a Swiss adult education qualification (SVEB/FSEA)",
    "Courses in English, French, German and Italian",
    "Modern, professional training equipment",
    "Small groups and personal instruction",
    "Convenient weekend courses",
    "Dynamic, interactive and practical teaching",
  ],
  groupsTitle: "Driving schools, schools and private groups",
  groups: [
    "We also organise dedicated courses for driving schools, international schools, educational institutions, apprentices and private groups.",
    "Training can take place at your premises, provided the facilities meet the requirements. The larger the group, the lower the price per participant.",
  ],
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      question: "When should I take the first aid course?",
      answer:
        "Before you apply for your learner's permit. The confirmation is valid for six years from the end of the course, so you can take it early.",
    },
    {
      question: "Do I need any first aid knowledge beforehand?",
      answer:
        "No. The course starts from the basics, and most of the time is spent practising with the instructor's guidance.",
    },
    {
      question: "Which languages are the courses taught in?",
      answer:
        "English, French, German and Italian. Tell us which language you prefer when you ask for course dates.",
    },
    {
      question: "What do I receive at the end of the course?",
      answer:
        "Once you have attended the full 10 hours, your participation is officially confirmed. You need this confirmation for your learner's permit.",
    },
    {
      question: "Can we book a course for a group?",
      answer:
        "Yes. We organise courses for driving schools, schools, apprentices and private groups, also at your premises. Group discounts depend on the number of participants.",
    },
  ],
  closingTitle: "Course dates and registration",
  closing:
    "Would you like to join our next first aid course? Contact us for upcoming dates, training locations, available places, course languages and group bookings.",
  tagline: "Learn first aid. Gain confidence. Save lives.",
  trainingTeaserTitle: "Getting your driving licence?",
  trainingTeaser:
    "Take the 10-hour first aid course required for your learner's permit, in a small group over one weekend, in English, French, German or Italian.",
  trainingTeaserLink: "First aid course for driving licence applicants",
  enquiryCourseName: "First aid course for driving licence applicants",
};

const fr: DrivingLicenceCopy = {
  metaTitle: "Cours de premiers secours pour le permis de conduire en Suisse",
  metaDescription:
    "Cours de premiers secours (cours de sauveteur) de 10 heures sur un week-end pour votre permis d'élève conducteur, en français, anglais, allemand ou italien. Max. 12 personnes, CHF 100–150.",
  eyebrow: "Cours de sauveteur pour élèves conducteurs",
  title: "Cours de premiers secours pour le permis de conduire",
  subtitle: "Votre première étape vers le permis de conduire suisse",
  intro:
    "Savoir réagir en cas d'urgence est bien plus qu'une condition pour obtenir votre permis de conduire : c'est une compétence qui peut sauver des vies et qui vous accompagnera toute votre vie. Swiss Defibrillator propose des cours de premiers secours pratiques et interactifs destinés aux candidats au permis de conduire en Suisse, en français, anglais, allemand ou italien.",
  heroImageLabel: "Voiture avec la plaque L d'élève conducteur suisse",
  factsLabel: "Informations sur le cours",
  facts: [
    { value: "10 heures", label: "sur un week-end" },
    { value: "Max. 12", label: "participants par cours" },
    { value: "70 %", label: "d'exercices pratiques" },
    { value: "4 langues", label: "français, anglais, allemand, italien" },
    { value: "CHF 100–150", label: "par personne, attestation comprise" },
  ],
  ctaDates: "Demander les dates",
  ctaWhatsApp: "Écrire sur WhatsApp",
  ctaCall: "Nous appeler",
  whatsAppMessage:
    "Bonjour, je souhaite des informations sur le prochain cours de premiers secours pour le permis de conduire.",
  recognitionTitle: "Reconnu officiellement",
  recognition:
    "Nos cours de premiers secours pour les candidats au permis de conduire sont reconnus par l'Office fédéral des routes (OFROU / ASTRA / USTRA / FEDRO) et répondent aux exigences suisses en matière de formation et d'assurance qualité. À la fin du cours, votre participation est confirmée officiellement. L'attestation est valable dans toute la Suisse pendant six ans à compter de la fin du cours.",
  whoTitle: "Qui doit suivre ce cours ?",
  who: [
    "Un cours de premiers secours reconnu est obligatoire pour obtenir le permis d'élève conducteur pour une voiture (catégorie B, B1) ou une moto (A, A1).",
    "Il n'est pas nécessaire si vous êtes déjà titulaire d'un permis de l'une de ces catégories. Certains professionnels de la médecine et de la santé en sont également dispensés.",
    "L'attestation reste valable six ans : vous pouvez donc suivre le cours bien avant de déposer votre demande.",
  ],
  scheduleTitle: "Déroulement du week-end",
  schedule: [
    "Samedi : 5 heures de formation",
    "Dimanche : 5 heures de formation",
    "Pauses comprises, avec une pause plus longue au milieu de chaque journée",
    "En présentiel, en petit groupe de 12 participants au maximum",
    "En français, anglais, allemand ou italien",
  ],
  contentTitle: "Ce que vous apprendrez",
  contentIntro:
    "Vous acquerrez les connaissances et les gestes pratiques nécessaires pour réagir efficacement en cas d'urgence, en particulier lors d'un accident de la route.",
  content: [
    "Reconnaître et évaluer une situation d'urgence",
    "Assurer sa propre sécurité et sécuriser le lieu de l'accident",
    "Bon comportement lors d'un accident de la route, y compris sur l'autoroute",
    "Alerter les secours (144, 112)",
    "Évaluer l'état d'une personne blessée ou inconsciente",
    "Contrôler l'état de conscience et la respiration",
    "Position latérale de sécurité",
    "Réanimation cardio-pulmonaire (RCP)",
    "Utilisation d'un défibrillateur automatisé externe (AED)",
    "Étouffement et obstruction des voies respiratoires",
    "Hémorragies graves et soins des plaies",
    "Reconnaître et prendre en charge un état de choc",
    "Premiers secours en cas de brûlures, fractures et autres blessures",
    "Sauvetage d'urgence hors d'un véhicule si nécessaire",
    "Soutien psychologique aux personnes blessées",
    "Exercices pratiques et mises en situation réalistes",
  ],
  practiceTitle: "Apprendre en pratiquant",
  practice: [
    "Environ 70 % du cours est consacré à la pratique, avec des mannequins de réanimation professionnels, des défibrillateurs d'entraînement et du matériel de premiers secours.",
    "En petit groupe, chaque participant s'exerce aux gestes qui sauvent et bénéficie d'un accompagnement individuel, dans une ambiance conviviale et bienveillante.",
    "Aucune connaissance préalable en premiers secours n'est requise.",
  ],
  photoAlt:
    "Monica Aleman anime une formation devant un tableau couvert de post-it",
  whyTitle: "Pourquoi choisir Swiss Defibrillator ?",
  why: [
    "Spécialisés dans les formations premiers secours et BLS-AED depuis 2014",
    "Formatrice expérimentée, titulaire d'un certificat suisse de formatrice d'adultes (FSEA/SVEB)",
    "Cours en français, anglais, allemand et italien",
    "Matériel de formation professionnel et moderne",
    "Petits groupes et suivi personnalisé",
    "Cours pratiques le week-end",
    "Enseignement dynamique, interactif et pratique",
  ],
  groupsTitle: "Auto-écoles, écoles et groupes privés",
  groups: [
    "Nous organisons également des cours dédiés pour les auto-écoles, les écoles internationales, les établissements de formation, les apprentis et les groupes privés.",
    "La formation peut avoir lieu dans vos locaux, s'ils répondent aux exigences. Plus le groupe est grand, plus le prix par participant est bas.",
  ],
  faqTitle: "Questions fréquentes",
  faqs: [
    {
      question: "Quand dois-je suivre le cours de premiers secours ?",
      answer:
        "Avant de demander votre permis d'élève conducteur. L'attestation est valable six ans à compter de la fin du cours : vous pouvez donc le suivre à l'avance.",
    },
    {
      question: "Faut-il des connaissances en premiers secours ?",
      answer:
        "Non. Le cours part des bases et la plus grande partie du temps est consacrée à la pratique, avec l'accompagnement de la formatrice.",
    },
    {
      question: "Dans quelles langues les cours sont-ils donnés ?",
      answer:
        "En français, anglais, allemand et italien. Indiquez la langue souhaitée lorsque vous demandez les dates.",
    },
    {
      question: "Que reçoit-on à la fin du cours ?",
      answer:
        "Après avoir suivi l'intégralité des 10 heures, votre participation est confirmée officiellement. Cette attestation est nécessaire pour votre permis d'élève conducteur.",
    },
    {
      question: "Peut-on réserver un cours pour un groupe ?",
      answer:
        "Oui. Nous organisons des cours pour les auto-écoles, les écoles, les apprentis et les groupes privés, également dans vos locaux. Les rabais de groupe dépendent du nombre de participants.",
    },
  ],
  closingTitle: "Dates et inscription",
  closing:
    "Vous souhaitez participer à notre prochain cours de premiers secours ? Contactez-nous pour connaître les prochaines dates, les lieux de formation, les places disponibles, les langues des cours et les réservations de groupe.",
  tagline:
    "Apprenez les premiers secours. Gagnez en assurance. Sauvez des vies.",
  trainingTeaserTitle: "Vous passez votre permis de conduire ?",
  trainingTeaser:
    "Suivez le cours de premiers secours de 10 heures exigé pour le permis d'élève conducteur, en petit groupe sur un week-end, en français, anglais, allemand ou italien.",
  trainingTeaserLink: "Cours de premiers secours pour le permis",
  enquiryCourseName: "Cours de premiers secours pour le permis de conduire",
};

const de: DrivingLicenceCopy = {
  metaTitle: "Nothelferkurs für den Führerausweis in der Schweiz",
  metaDescription:
    "Nothelferkurs für den Lernfahrausweis: 10 Stunden an einem Wochenende, auf Deutsch, Französisch, Englisch oder Italienisch. Kleine Gruppen bis 12 Personen, CHF 100–150.",
  eyebrow: "Nothelferkurs für Lernfahrende",
  title: "Nothelferkurs für den Führerausweis",
  subtitle: "Ihr erster Schritt zum Schweizer Führerausweis",
  intro:
    "Im Notfall richtig zu reagieren ist mehr als eine Voraussetzung für den Führerausweis: Es ist eine lebensrettende Fähigkeit, die Sie Ihr Leben lang begleitet. Swiss Defibrillator bietet praxisnahe, interaktive Nothelferkurse für Führerausweis-Anwärterinnen und -Anwärter in der Schweiz an, auf Deutsch, Französisch, Englisch oder Italienisch.",
  heroImageLabel: "Auto mit Schweizer L-Schild für Lernfahrende",
  factsLabel: "Kursinformationen",
  facts: [
    { value: "10 Stunden", label: "an einem Wochenende" },
    { value: "Max. 12", label: "Teilnehmende pro Kurs" },
    { value: "70 %", label: "praktische Übungen" },
    {
      value: "4 Sprachen",
      label: "Deutsch, Französisch, Englisch, Italienisch",
    },
    { value: "CHF 100–150", label: "pro Person, inkl. Kursbestätigung" },
  ],
  ctaDates: "Kursdaten anfragen",
  ctaWhatsApp: "WhatsApp schreiben",
  ctaCall: "Anrufen",
  whatsAppMessage:
    "Guten Tag, ich möchte Informationen zum nächsten Nothelferkurs für den Führerausweis.",
  recognitionTitle: "Offiziell anerkannt",
  recognition:
    "Unsere Nothelferkurse für Führerausweis-Anwärterinnen und -Anwärter sind vom Bundesamt für Strassen (ASTRA / OFROU / USTRA / FEDRO) anerkannt und erfüllen die Schweizer Anforderungen an Ausbildung und Qualitätssicherung. Nach dem Kurs wird Ihre Teilnahme offiziell bestätigt. Die Bestätigung ist in der ganzen Schweiz sechs Jahre ab Kursende gültig.",
  whoTitle: "Wer braucht diesen Kurs?",
  who: [
    "Für den Lernfahrausweis für Auto (Kategorie B, B1) oder Motorrad (A, A1) brauchen Sie einen anerkannten Nothelferkurs.",
    "Wenn Sie bereits einen Führerausweis einer dieser Kategorien besitzen, entfällt der Kurs. Auch gewisse Fachpersonen aus Medizin und Gesundheitswesen sind davon befreit.",
    "Die Kursbestätigung ist sechs Jahre gültig. Sie können den Kurs also schon lange vor dem Gesuch besuchen.",
  ],
  scheduleTitle: "So läuft das Wochenende ab",
  schedule: [
    "Samstag: 5 Stunden Kurs",
    "Sonntag: 5 Stunden Kurs",
    "Pausen inbegriffen, mit einer längeren Pause in der Mitte jedes Tages",
    "Präsenzkurs in einer kleinen Gruppe mit höchstens 12 Teilnehmenden",
    "Auf Deutsch, Französisch, Englisch oder Italienisch",
  ],
  contentTitle: "Das lernen Sie",
  contentIntro:
    "Sie erwerben das Wissen und die praktischen Fähigkeiten, um in einem Notfall wirksam zu helfen, insbesondere bei einem Verkehrsunfall.",
  content: [
    "Notfallsituationen erkennen und beurteilen",
    "Eigenschutz und Absichern der Unfallstelle",
    "Richtiges Verhalten bei Verkehrsunfällen, auch auf der Autobahn",
    "Rettungsdienste alarmieren (144, 112)",
    "Verletzte oder bewusstlose Personen beurteilen",
    "Bewusstsein und Atmung überprüfen",
    "Seitenlagerung",
    "Herz-Lungen-Wiederbelebung (Reanimation)",
    "Einsatz eines automatisierten externen Defibrillators (AED)",
    "Ersticken und Atemwegsverlegung",
    "Starke Blutungen und Wundversorgung",
    "Schock erkennen und richtig handeln",
    "Erste Hilfe bei Verbrennungen, Knochenbrüchen und anderen Verletzungen",
    "Notfallrettung aus einem Fahrzeug, wenn nötig",
    "Psychologische Betreuung von Verletzten",
    "Praktische Übungen und realistische Notfallszenarien",
  ],
  practiceTitle: "Lernen durch Üben",
  practice: [
    "Rund 70 % des Kurses sind praktische Übungen mit professionellen Reanimationspuppen, AED-Trainingsgeräten und Erste-Hilfe-Material.",
    "In der kleinen Gruppe üben alle Teilnehmenden die wichtigsten lebensrettenden Massnahmen und erhalten persönliche Anleitung in einer freundlichen, unterstützenden Atmosphäre.",
    "Vorkenntnisse in Erster Hilfe sind nicht nötig.",
  ],
  photoAlt: "Monica Aleman leitet einen Kurs an einer Wand voller Haftnotizen",
  whyTitle: "Warum Swiss Defibrillator?",
  why: [
    "Seit 2014 spezialisiert auf Erste-Hilfe- und BLS-AED-Kurse",
    "Erfahrene Kursleiterin mit SVEB-Zertifikat (Ausbilderin in der Erwachsenenbildung)",
    "Kurse auf Deutsch, Französisch, Englisch und Italienisch",
    "Modernes, professionelles Kursmaterial",
    "Kleine Gruppen und persönliche Betreuung",
    "Praktische Wochenendkurse",
    "Lebendiger, interaktiver und praxisnaher Unterricht",
  ],
  groupsTitle: "Fahrschulen, Schulen und private Gruppen",
  groups: [
    "Wir organisieren auch eigene Kurse für Fahrschulen, internationale Schulen, Bildungsinstitutionen, Lernende und private Gruppen.",
    "Der Kurs kann bei Ihnen vor Ort stattfinden, sofern die Räumlichkeiten die Anforderungen erfüllen. Je grösser die Gruppe, desto tiefer der Preis pro Person.",
  ],
  faqTitle: "Häufige Fragen",
  faqs: [
    {
      question: "Wann sollte ich den Nothelferkurs besuchen?",
      answer:
        "Bevor Sie den Lernfahrausweis beantragen. Die Bestätigung ist sechs Jahre ab Kursende gültig, Sie können den Kurs also frühzeitig besuchen.",
    },
    {
      question: "Brauche ich Vorkenntnisse in Erster Hilfe?",
      answer:
        "Nein. Der Kurs beginnt bei den Grundlagen, und den grössten Teil der Zeit üben Sie selbst unter Anleitung der Kursleiterin.",
    },
    {
      question: "In welchen Sprachen finden die Kurse statt?",
      answer:
        "Auf Deutsch, Französisch, Englisch und Italienisch. Nennen Sie uns Ihre bevorzugte Sprache, wenn Sie die Kursdaten anfragen.",
    },
    {
      question: "Was erhalte ich am Ende des Kurses?",
      answer:
        "Wenn Sie die vollen 10 Stunden besucht haben, wird Ihre Teilnahme offiziell bestätigt. Diese Bestätigung brauchen Sie für den Lernfahrausweis.",
    },
    {
      question: "Können wir einen Kurs für eine Gruppe buchen?",
      answer:
        "Ja. Wir organisieren Kurse für Fahrschulen, Schulen, Lernende und private Gruppen, auch bei Ihnen vor Ort. Der Gruppenrabatt richtet sich nach der Anzahl Teilnehmender.",
    },
  ],
  closingTitle: "Kursdaten und Anmeldung",
  closing:
    "Möchten Sie an unserem nächsten Nothelferkurs teilnehmen? Kontaktieren Sie uns für die nächsten Daten, Kursorte, freien Plätze, Kurssprachen und Gruppenbuchungen.",
  tagline: "Erste Hilfe lernen. Sicherheit gewinnen. Leben retten.",
  trainingTeaserTitle: "Sie machen den Führerausweis?",
  trainingTeaser:
    "Besuchen Sie den 10-stündigen Nothelferkurs für den Lernfahrausweis, in einer kleinen Gruppe an einem Wochenende, auf Deutsch, Französisch, Englisch oder Italienisch.",
  trainingTeaserLink: "Nothelferkurs für den Führerausweis",
  enquiryCourseName: "Nothelferkurs für den Führerausweis",
};

const it: DrivingLicenceCopy = {
  metaTitle: "Corso di primo soccorso per la licenza di condurre in Svizzera",
  metaDescription:
    "Corso di primo soccorso (corso soccorritori) di 10 ore in un weekend per la licenza per allievo conducente, in italiano, francese, tedesco o inglese. Max. 12 persone, CHF 100–150.",
  eyebrow: "Corso soccorritori per allievi conducenti",
  title: "Corso di primo soccorso per la licenza di condurre",
  subtitle: "Il vostro primo passo verso la licenza di condurre svizzera",
  intro:
    "Saper reagire in un'emergenza è molto più di un requisito per la licenza di condurre: è una competenza che salva vite e vi accompagnerà per tutta la vita. Swiss Defibrillator offre corsi di primo soccorso pratici e interattivi per i candidati alla licenza di condurre in Svizzera, in italiano, francese, tedesco o inglese.",
  heroImageLabel: "Auto con la targa L svizzera per allievi conducenti",
  factsLabel: "Informazioni sul corso",
  facts: [
    { value: "10 ore", label: "in un weekend" },
    { value: "Max. 12", label: "partecipanti per corso" },
    { value: "70%", label: "esercitazioni pratiche" },
    { value: "4 lingue", label: "italiano, francese, tedesco, inglese" },
    { value: "CHF 100–150", label: "a persona, attestato incluso" },
  ],
  ctaDates: "Richiedere le date",
  ctaWhatsApp: "Scriveteci su WhatsApp",
  ctaCall: "Chiamateci",
  whatsAppMessage:
    "Buongiorno, vorrei informazioni sul prossimo corso di primo soccorso per la licenza di condurre.",
  recognitionTitle: "Riconosciuto ufficialmente",
  recognition:
    "I nostri corsi di primo soccorso per i candidati alla licenza di condurre sono riconosciuti dall'Ufficio federale delle strade (USTRA / ASTRA / OFROU / FEDRO) e soddisfano i requisiti svizzeri in materia di formazione e garanzia della qualità. Al termine del corso la vostra partecipazione viene confermata ufficialmente. L'attestato è valido in tutta la Svizzera per sei anni dalla fine del corso.",
  whoTitle: "Chi deve seguire questo corso?",
  who: [
    "Per ottenere la licenza per allievo conducente per un'auto (categoria B, B1) o una moto (A, A1) serve un corso di primo soccorso riconosciuto.",
    "Non è necessario se siete già titolari di una licenza di una di queste categorie. Anche alcuni professionisti della medicina e della sanità ne sono esonerati.",
    "L'attestato resta valido sei anni: potete quindi seguire il corso con largo anticipo rispetto alla domanda.",
  ],
  scheduleTitle: "Come si svolge il weekend",
  schedule: [
    "Sabato: 5 ore di formazione",
    "Domenica: 5 ore di formazione",
    "Pause incluse, con una pausa più lunga a metà di ogni giornata",
    "In presenza, in un piccolo gruppo di massimo 12 partecipanti",
    "In italiano, francese, tedesco o inglese",
  ],
  contentTitle: "Cosa imparerete",
  contentIntro:
    "Acquisirete le conoscenze e le competenze pratiche necessarie per intervenire in modo efficace in un'emergenza, in particolare in caso di incidente stradale.",
  content: [
    "Riconoscere e valutare le situazioni di emergenza",
    "Protezione personale e messa in sicurezza del luogo dell'incidente",
    "Comportamento corretto in caso di incidente stradale, anche in autostrada",
    "Allertare i servizi di soccorso (144, 112)",
    "Valutare le persone ferite o prive di coscienza",
    "Controllare lo stato di coscienza e la respirazione",
    "Posizione laterale di sicurezza",
    "Rianimazione cardiopolmonare (RCP)",
    "Uso di un defibrillatore automatico esterno (AED)",
    "Soffocamento e ostruzione delle vie aeree",
    "Emorragie gravi e cura delle ferite",
    "Riconoscere e gestire lo stato di shock",
    "Primo soccorso in caso di ustioni, fratture e altre lesioni",
    "Estrazione d'emergenza da un veicolo, se necessario",
    "Sostegno psicologico alle persone ferite",
    "Esercitazioni pratiche e scenari di emergenza realistici",
  ],
  practiceTitle: "Imparare facendo",
  practice: [
    "Circa il 70% del corso è dedicato alla pratica, con manichini di rianimazione professionali, defibrillatori da addestramento e materiale di primo soccorso.",
    "In un piccolo gruppo ogni partecipante si esercita nelle manovre salvavita essenziali e riceve indicazioni individuali, in un'atmosfera cordiale e accogliente.",
    "Non sono richieste conoscenze di primo soccorso.",
  ],
  photoAlt:
    "Monica Aleman conduce una formazione davanti a una lavagna piena di post-it",
  whyTitle: "Perché scegliere Swiss Defibrillator?",
  why: [
    "Specializzati in corsi di primo soccorso e BLS-AED dal 2014",
    "Istruttrice esperta con certificato svizzero di formatrice per adulti (FSEA/SVEB)",
    "Corsi in italiano, francese, tedesco e inglese",
    "Materiale didattico moderno e professionale",
    "Piccoli gruppi e insegnamento personalizzato",
    "Comodi corsi nel weekend",
    "Insegnamento dinamico, interattivo e pratico",
  ],
  groupsTitle: "Scuole guida, scuole e gruppi privati",
  groups: [
    "Organizziamo anche corsi dedicati per scuole guida, scuole internazionali, istituti di formazione, apprendisti e gruppi privati.",
    "La formazione può svolgersi presso la vostra sede, se i locali soddisfano i requisiti. Più il gruppo è numeroso, più il prezzo per partecipante è basso.",
  ],
  faqTitle: "Domande frequenti",
  faqs: [
    {
      question: "Quando devo seguire il corso di primo soccorso?",
      answer:
        "Prima di richiedere la licenza per allievo conducente. L'attestato è valido sei anni dalla fine del corso, quindi potete seguirlo in anticipo.",
    },
    {
      question: "Servono conoscenze di primo soccorso?",
      answer:
        "No. Il corso parte dalle basi e la maggior parte del tempo è dedicata alla pratica, con la guida dell'istruttrice.",
    },
    {
      question: "In quali lingue si tengono i corsi?",
      answer:
        "In italiano, francese, tedesco e inglese. Indicateci la lingua che preferite quando richiedete le date.",
    },
    {
      question: "Cosa ricevo alla fine del corso?",
      answer:
        "Dopo aver frequentato tutte le 10 ore, la vostra partecipazione viene confermata ufficialmente. Questo attestato vi serve per la licenza per allievo conducente.",
    },
    {
      question: "Possiamo prenotare un corso per un gruppo?",
      answer:
        "Sì. Organizziamo corsi per scuole guida, scuole, apprendisti e gruppi privati, anche presso la vostra sede. Gli sconti di gruppo dipendono dal numero di partecipanti.",
    },
  ],
  closingTitle: "Date e iscrizione",
  closing:
    "Desiderate partecipare al nostro prossimo corso di primo soccorso? Contattateci per conoscere le prossime date, i luoghi del corso, i posti disponibili, le lingue dei corsi e le prenotazioni di gruppo.",
  tagline: "Imparate il primo soccorso. Acquisite sicurezza. Salvate vite.",
  trainingTeaserTitle: "State per prendere la licenza di condurre?",
  trainingTeaser:
    "Seguite il corso di primo soccorso di 10 ore richiesto per la licenza per allievo conducente, in un piccolo gruppo in un weekend, in italiano, francese, tedesco o inglese.",
  trainingTeaserLink: "Corso di primo soccorso per la licenza",
  enquiryCourseName: "Corso di primo soccorso per la licenza di condurre",
};

const copy: Record<Language, DrivingLicenceCopy> = { en, fr, de, it };

export const getDrivingLicenceCopy = (language?: string): DrivingLicenceCopy =>
  copy[language as Language] ?? copy.en;
