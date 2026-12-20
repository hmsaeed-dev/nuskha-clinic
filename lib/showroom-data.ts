export type ShowroomStepId = "opd" | "archive" | "analytics" | "registration";
export type ShortcutKeyId = "save" | "repeat" | "add" | "esc" | "help";
export type ArchLayerId = "offline" | "sql" | "backup";

export const SHOWROOM_IMAGES = {
	opd: "/images/opd-screen.png",
	archive: "/images/patients-screen.png",
	analytics: "/images/analytics.png",
	registration: "/images/patient-reg.png",
	localVault: "/images/settings.png",
} as const;

export interface ShowroomChapter {
	id: ShowroomStepId;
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
		kicker: "01 · OPD WORKSPACE",
		kickerColor: "accent",
		title: "Three panes. Zero tab switching.",
		description:
			"Patient queue, visit history, and active prescription stay side by side.",
		image: SHOWROOM_IMAGES.opd,
		alt: "Nuskha OPD Workspace screen with patient queue, visit history, and active remedy prescription form",
		bullets: [
			{
				icon: "medication",
				text: "Structured potencies (200C, 30C)",
				accentColor: "accent",
				highlightCode: ["200C", "30C"],
			},
			{
				icon: "trending",
				text: "One-tap outcome status tracking",
				accentColor: "primary",
			},
		],
	},
	{
		id: "archive",
		kicker: "02 · PATIENT ARCHIVE",
		kickerColor: "primary",
		title: "Every chronic case in seconds.",
		description:
			"Find any patient by name, phone, or locality with full remedy timelines.",
		image: SHOWROOM_IMAGES.archive,
		alt: "Patient Archive screen showing chronic filters, remedy summary chips, and complete visit timeline",
		bullets: [
			{
				icon: "filter",
				text: "Filter chronic (3+ visits) and recent cases",
				accentColor: "accent",
			},
			{
				icon: "receipt",
				text: "Consultations and paid fees at a glance",
				accentColor: "primary",
			},
		],
	},
	{
		id: "analytics",
		kicker: "03 · PRACTICE ANALYTICS",
		kickerColor: "accent",
		title: "Know your clinic’s numbers.",
		description:
			"Track patient volume, collected fees, pending dues, and top remedies locally.",
		image: SHOWROOM_IMAGES.analytics,
		alt: "Practice Analytics screen showing patients seen, revenue and dues, improvement rate, and top prescribed remedies",
		bullets: [
			{
				icon: "payments",
				text: "Clear split of fees paid vs. pending dues",
				accentColor: "accent",
			},
			{
				icon: "verified",
				text: "Clinical improvement rate across visits",
				accentColor: "primary",
			},
		],
	},
	{
		id: "registration",
		kicker: "04 · REGISTRATION",
		kickerColor: "primary",
		title: "Walk-in to OPD in one step.",
		description:
			"Capture guardian relations, locality, token, and fee together.",
		image: SHOWROOM_IMAGES.registration,
		alt: "New Patient Registration modal with relation toggles, age, locality, today's token number, and consultation fee",
		bullets: [
			{
				icon: "ticket",
				text: "Automatic daily queue tokens (#01)",
				accentColor: "accent",
				highlightCode: ["#01"],
			},
			{
				icon: "login",
				text: "Saves and opens today’s OPD view instantly",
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
		dosage: "3 drops · Twice daily",
		tone: "primary",
	},
	{
		name: "Nux Vomica",
		potency: "30C",
		dosage: "4 pills · At bedtime",
		tone: "accent",
	},
];

export const ADDED_REMEDY: RemedyItem = {
	name: "Arnica Montana",
	potency: "30C",
	dosage: "4 pills · Twice daily",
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
		patient: "Saeedullah Khan · Visit 6",
		status: "Saved · Next ready",
		feedbackLead: "Ctrl + Enter",
		feedbackBody:
			"saves Visit 6 and immediately focuses the search bar for your next patient.",
		extraRx: false,
	},
	{
		id: "repeat",
		keyLabel: "Alt + R",
		caption: "Repeat Rx",
		patient: "Saeedullah Khan · Visit 6",
		status: "Previous Rx repeated",
		feedbackLead: "Alt + R",
		feedbackBody:
			"copies Bryonia Alba 200C and Nux Vomica 30C from the previous visit in one keystroke.",
		extraRx: false,
	},
	{
		id: "add",
		keyLabel: "Alt + A",
		caption: "Add remedy",
		patient: "Saeedullah Khan · Visit 6",
		status: "Remedy row added",
		feedbackLead: "Alt + A",
		feedbackBody:
			"appends a new remedy row ready for potency and dosage entry.",
		extraRx: true,
	},
	{
		id: "esc",
		keyLabel: "Esc",
		caption: "Dismiss",
		patient: "Saeedullah Khan · Visit 6",
		status: "Overlay dismissed",
		feedbackLead: "Esc",
		feedbackBody:
			"closes any open registration modal or shortcut drawer without losing OPD context.",
		extraRx: false,
	},
	{
		id: "help",
		keyLabel: "?",
		caption: "All keys",
		patient: "Saeedullah Khan · Visit 6",
		status: "Shortcut sheet open",
		feedbackLead: "?",
		feedbackBody:
			"opens the quick-reference keyboard shortcut overlay anytime during consultation.",
		extraRx: false,
		showSheet: true,
	},
];

export const ARCH_STATES: Record<
	ArchLayerId | "backupDone",
	{
		title: string;
		target: string;
		desc: string;
		endpoint: string;
		cloudText: string;
		accentBar?: boolean;
	}
> = {
	offline: {
		title: "Zero-Wi-Fi OPD",
		target: "OPD",
		desc: "Search patients, repeat remedies, and record fees with zero internet.",
		endpoint: "OFFLINE",
		cloudText: "0 bytes sent to cloud",
	},
	sql: {
		title: "Local SQL Vault",
		target: ".mdf",
		desc: "Encrypted local database running directly on your clinic workstation.",
		endpoint: "127.0.0.1",
		cloudText: "Localhost SQL Server only",
	},
	backup: {
		title: "Local Snapshot",
		target: ".bak",
		desc: "One-click local export to your clinic drive or USB.",
		endpoint: "OFFLINE",
		cloudText: "0 bytes sent to cloud",
	},
	backupDone: {
		title: "Snapshot Saved",
		target: "Backup.bak",
		desc: "Nuskha_2026.bak written to your local drive with zero cloud upload.",
		endpoint: "SAVED LOCAL",
		cloudText: "42 MB written · 0 uploaded",
		accentBar: true,
	},
};

export const COMPARISON_ROWS = [
	{
		label: "Offline speed",
		paper: "Manual page flipping",
		cloud: "Stalls when Wi-Fi drops",
		nuskha: "0 ms local SQL search",
		nuskhaIcon: "check" as const,
	},
	{
		label: "Potency history",
		paper: "Scattered notebooks",
		cloud: "Awkward generic forms",
		nuskha: "Inline beside your Rx pad",
		nuskhaIcon: "check" as const,
	},
	{
		label: "Dues tracking",
		paper: "End-of-day guesswork",
		cloud: "Multi-click billing tabs",
		nuskha: "Paid & pending in one view",
		nuskhaIcon: "check" as const,
	},
	{
		label: "Ownership & cost",
		paper: "No searchable backup",
		cloud: "Monthly per-doctor fees",
		nuskha: "100% local PC ownership",
		nuskhaIcon: "verified" as const,
	},
];

export const FAQ_ITEMS = [
	{
		question: "Does Nuskha need internet?",
		answer: "No. It runs 100% locally on your Windows PC with zero Wi-Fi required.",
	},
	{
		question: "Where is patient data stored?",
		answer: "Inside a local SQL Server database (NuskhaDB) on your own computer.",
		monoToken: "NuskhaDB",
	},
	{
		question: "How do I back up records?",
		answer: "Press Ctrl + Shift + B anytime to export a timestamped .bak file.",
		monoTokens: ["Ctrl + Shift + B", ".bak"],
	},
	{
		question: "Does it support multiple doctors?",
		answer: "Built for single-PC clinics today. Multi-branch sync is on our Stage 03 roadmap.",
	},
	{
		question: "What does setup require?",
		answer: "Windows 10 or 11. The installer guides you through local database and clinic setup.",
	},
];
