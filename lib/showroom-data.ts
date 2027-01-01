export type ShowroomStepId = "opd" | "archive" | "analytics" | "registration";
export type ShortcutKeyId = "save" | "repeat" | "add" | "esc" | "help";

export const SHOWROOM_IMAGES = {
	opd: "/images/app-opd.png",
	archive: "/images/app-search.png",
	analytics: "/images/app-analytics.png",
	registration: "/images/app-registration.png",
} as const;

export interface ShowroomChapter {
	id: ShowroomStepId;
	shortLabel: string;
	kicker: string;
	kickerColor: "accent" | "primary";
	title: string;
	description: string;
	image: string;
	alt: string;
	bullets: {
		icon:
			| "medication"
			| "trending"
			| "filter"
			| "receipt"
			| "payments"
			| "verified"
			| "ticket"
			| "login";
		text: string;
		accentColor: "accent" | "primary";
		highlightCode?: string[];
	}[];
}

export const SHOWROOM_CHAPTERS: ShowroomChapter[] = [
	{
		id: "opd",
		shortLabel: "OPD",
		kicker: "01 · OPD WORKSPACE",
		kickerColor: "accent",
		title: "History and prescription, side by side.",
		description:
			"Read every past visit while you write today’s, without changing screens.",
		image: SHOWROOM_IMAGES.opd,
		alt: "OPD screen with past visits on the left and today’s consultation, remedies and fee on the right",
		bullets: [
			{
				icon: "medication",
				text: "Potency picked from a list (200C, 30C)",
				accentColor: "accent",
				highlightCode: ["200C", "30C"],
			},
			{
				icon: "trending",
				text: "Mark improved, no change or decline in one tap",
				accentColor: "primary",
			},
		],
	},
	{
		id: "archive",
		shortLabel: "Search",
		kicker: "02 · PATIENT ARCHIVE",
		kickerColor: "primary",
		title: "Any patient in a few keystrokes.",
		description:
			"Search by name, guardian, phone, record number or area.",
		image: SHOWROOM_IMAGES.archive,
		alt: "Patient search listing matches with guardian, age, area, phone and last visit date",
		bullets: [
			{
				icon: "filter",
				text: "Similar names told apart by guardian and area",
				accentColor: "accent",
			},
			{
				icon: "receipt",
				text: "Print a patient’s full history when they need it",
				accentColor: "primary",
			},
		],
	},
	{
		id: "analytics",
		shortLabel: "Analytics",
		kicker: "03 · PRACTICE ANALYTICS",
		kickerColor: "accent",
		title: "Know your clinic’s numbers.",
		description:
			"See patients, fees, dues and outcomes by day, week, month or year.",
		image: SHOWROOM_IMAGES.analytics,
		alt: "Analytics for one month: patients seen, fees and dues, improvement rate and most prescribed remedy",
		bullets: [
			{
				icon: "payments",
				text: "Fees paid and fees still due, kept apart",
				accentColor: "accent",
			},
			{
				icon: "verified",
				text: "Share of visits where the patient improved",
				accentColor: "primary",
			},
		],
	},
	{
		id: "registration",
		shortLabel: "Registration",
		kicker: "04 · REGISTRATION",
		kickerColor: "primary",
		title: "Walk-in to OPD in one step.",
		description:
			"Guardian, area, token and fee go in one short form.",
		image: SHOWROOM_IMAGES.registration,
		alt: "New patient form with guardian, age, area, today’s token number and consultation fee",
		bullets: [
			{
				icon: "ticket",
				text: "Daily token numbers given automatically (#01)",
				accentColor: "accent",
				highlightCode: ["#01"],
			},
			{
				icon: "login",
				text: "Saves and opens the consultation",
				accentColor: "primary",
			},
		],
	},
];

export interface RemedyItem {
	name: string;
	potency: string;
	dosage: string;
	tone: "primary" | "accent";
}

export const BASE_REMEDIES: RemedyItem[] = [
	{
		name: "Bryonia Alba",
		potency: "200C",
		dosage: "Drops (Water)",
		tone: "primary",
	},
	{
		name: "Nux Vomica",
		potency: "30C",
		dosage: "Pills (Globules)",
		tone: "accent",
	},
];

export const ADDED_REMEDY: RemedyItem = {
	name: "Arnica Montana",
	potency: "30C",
	dosage: "Pills (Globules)",
	tone: "accent",
};

export interface ShortcutDefinition {
	id: ShortcutKeyId;
	keyLabel: string;
	caption: string;
	patient: string;
	status: string;
	feedbackLead: string;
	feedbackBody: string;
	extraRx: boolean;
	showSheet?: boolean;
}

export const SHORTCUT_DEFINITIONS: ShortcutDefinition[] = [
	{
		id: "save",
		keyLabel: "Ctrl + Enter",
		caption: "Save & next",
		patient: "Ayesha Siddiqui · Visit 5",
		status: "Saved · Next ready",
		feedbackLead: "Ctrl + Enter",
		feedbackBody:
			"saves the visit and moves to search, ready for the next patient.",
		extraRx: false,
	},
	{
		id: "repeat",
		keyLabel: "Alt + R",
		caption: "Repeat Rx",
		patient: "Ayesha Siddiqui · Visit 5",
		status: "Previous Rx repeated",
		feedbackLead: "Alt + R",
		feedbackBody:
			"copies Bryonia Alba 200C and Nux Vomica 30C from the last visit.",
		extraRx: false,
	},
	{
		id: "add",
		keyLabel: "Alt + A",
		caption: "Add remedy",
		patient: "Ayesha Siddiqui · Visit 5",
		status: "Remedy row added",
		feedbackLead: "Alt + A",
		feedbackBody:
			"adds a remedy row, ready for the name and potency.",
		extraRx: true,
	},
	{
		id: "esc",
		keyLabel: "Esc",
		caption: "Dismiss",
		patient: "Ayesha Siddiqui · Visit 5",
		status: "Popup closed",
		feedbackLead: "Esc",
		feedbackBody:
			"closes whatever popup is open and leaves the visit as it was.",
		extraRx: false,
	},
	{
		id: "help",
		keyLabel: "?",
		caption: "All keys",
		patient: "Ayesha Siddiqui · Visit 5",
		status: "Shortcut sheet open",
		feedbackLead: "?",
		feedbackBody:
			"opens the full list of shortcuts.",
		extraRx: false,
		showSheet: true,
	},
];

export const COMPARISON_ROWS = [
	{
		label: "Finding a patient",
		paper: "Turning pages by hand",
		cloud: "Stops when the internet does",
		nuskha: "Results as you type, on your own PC",
		nuskhaIcon: "check" as const,
	},
	{
		label: "Past remedies",
		paper: "Spread across notebooks",
		cloud: "General forms, not made for potencies",
		nuskha: "Beside today’s prescription",
		nuskhaIcon: "check" as const,
	},
	{
		label: "Unpaid fees",
		paper: "Worked out at the end of the day",
		cloud: "Kept on separate billing screens",
		nuskha: "Paid and due in one view",
		nuskhaIcon: "check" as const,
	},
	{
		label: "Your records",
		paper: "One copy, easily lost",
		cloud: "On someone else’s server",
		nuskha: "On your PC, backed up daily",
		nuskhaIcon: "verified" as const,
	},
];

export const FAQ_ITEMS = [
	{
		question: "Can I download Nuskha today?",
		answer: "Not yet. It is still being tested, and the download will be on this page when it is released.",
	},
	{
		question: "Does Nuskha need the internet?",
		answer: "No. The app and its database both run on your Windows PC.",
	},
	{
		question: "Can I search symptoms in Urdu?",
		answer: "Yes. The Medicines tab recognises selected phrases in Urdu and Roman Urdu and searches the English book entries. The reference books need to be loaded on the PC first.",
	},
	{
		question: "Does a lookup change the prescription?",
		answer: "No. The library has no access to the open patient. You decide what to enter in OPD.",
	},
	{
		question: "Where is patient data stored?",
		answer: "In a Microsoft SQL Server database on your own computer. Nuskha does not send patient records anywhere.",
	},
	{
		question: "How are records backed up?",
		answer: "Nuskha makes one backup a day and keeps the last 14. Press Ctrl + Shift + B for an extra one, or choose a USB drive for second copies. Backups are not encrypted, so keep them somewhere safe.",
	},
	{
		question: "Can I print prescriptions?",
		answer: "Yes. You can print a prescription slip for a visit, or a patient’s full history.",
	},
	{
		question: "Does it support more than one doctor?",
		answer: "Nuskha is built for one doctor on one PC. Sharing between a doctor and receptionist, and between branches, is planned.",
	},
	{
		question: "What will setup need?",
		answer: "Windows 10 or 11 and Microsoft SQL Server; the free Express edition is enough. Nuskha asks for the database details the first time it opens, then sets up its own tables.",
	},
];
