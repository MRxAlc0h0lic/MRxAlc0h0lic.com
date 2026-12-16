// Project data configuration file
// Used to manage data for the project display page

export interface Project {
	id: string;
	title: string;
	description: string;
	image: string;
	category: "web" | "mobile" | "desktop" | "other";
	techStack: string[];
	status: "completed" | "in-progress" | "planned";
	liveDemo?: string;
	sourceCode?: string;
	visitUrl?: string;
	startDate: string;
	endDate?: string;
	featured?: boolean;
	tags?: string[];
	showImage?: boolean;
}

export const projectsData: Project[] = [
	{
		id: "abs0lut-t00ls",
		title: "Abs0lut T00ls",
		description:
			"Cybersecurity hardware brand and full-stack storefront with bilingual B2B/B2C architecture, featuring custom RF/wireless multi-tool hardware concepts.",
		image: "",
		category: "web",
		techStack: ["Vite", "Node.js", "JavaScript", "RF / Wireless"],
		status: "in-progress",
		visitUrl: "https://mrxalc0h0lic.github.io/Abs0lut_T00ls/",
		startDate: "",
		featured: true,
		tags: ["Cybersecurity", "Hardware", "E-commerce", "Bilingual"],
		showImage: false,
	},
	{
		id: "esp32-bluetooth-a2dp-receiver",
		title: "ESP32 Bluetooth A2DP Audio Receiver",
		description:
			"Embedded audio hardware prototype: an ESP32 Bluetooth A2DP receiver driving a MAX98357A I2S DAC/amplifier, with hardware GPIO controls, built in PlatformIO.",
		image: "",
		category: "other",
		techStack: ["C++", "PlatformIO", "ESP32", "I2S"],
		status: "completed",
		startDate: "",
		featured: true,
		tags: ["Embedded", "Audio", "Hardware"],
		showImage: false,
	},
	{
		id: "financial-accounting-erp",
		title: "Financial Accounting ERP System",
		description:
			"Bilingual (Arabic/English) web ERP with multi-company setup, customizable Chart of Accounts, double-entry ledger validation, and automated financial statements.",
		image: "",
		category: "web",
		techStack: ["Web", "Arabic / English (RTL)", "Accounting"],
		status: "in-progress",
		startDate: "",
		featured: true,
		tags: ["ERP", "Accounting", "Bilingual"],
		showImage: false,
	},
	{
		id: "eye-appreciation-portal",
		title: "EYE Appreciation Portal",
		description:
			"Automated static site generator with a Python build pipeline that produces custom leadership and member appreciation pages.",
		image: "",
		category: "web",
		techStack: ["Python", "HTML", "CSS"],
		status: "completed",
		visitUrl: "https://mrxalc0h0lic.github.io/EYE-Appreciation/",
		startDate: "",
		featured: true,
		tags: ["Python", "Static Site", "Automation"],
		showImage: false,
	},
];

// Get project statistics
export const getProjectStats = () => {
	const total = projectsData.length;
	const completed = projectsData.filter(
		(p) => p.status === "completed",
	).length;
	const inProgress = projectsData.filter(
		(p) => p.status === "in-progress",
	).length;
	const planned = projectsData.filter((p) => p.status === "planned").length;

	return {
		total,
		byStatus: {
			completed,
			inProgress,
			planned,
		},
	};
};

// Get projects by category
export const getProjectsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return projectsData;
	}
	return projectsData.filter((p) => p.category === category);
};

// Get featured projects
export const getFeaturedProjects = () => {
	return projectsData.filter((p) => p.featured);
};

// Get all tech stacks
export const getAllTechStack = () => {
	const techSet = new Set<string>();
	projectsData.forEach((project) => {
		project.techStack.forEach((tech) => {
			techSet.add(tech);
		});
	});
	return Array.from(techSet).sort();
};
