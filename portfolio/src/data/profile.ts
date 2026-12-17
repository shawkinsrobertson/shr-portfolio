// Plain facts about the site and its owner, with no asset or framework imports. The app (src/data/site.ts)
// and the build-time discovery plugin (plugins/discovery.ts) both read it, so there is one copy to keep current.
export interface Profile {
	/** Canonical origin, no trailing slash. Used for the sitemap, llms.txt, and canonical links. */
	siteUrl: string;
	name: string;
	title: string;
	location: string;
	email: string;
	linkedin: string;
	github: string;
	business: string;
	personal: string;
	resumePath: string;
}

export const profile: Profile = {
	siteUrl: 'https://seamusrobertson.me',
	name: 'Seamus Robertson',
	title: 'Front-End Developer',
	location: 'Seattle, WA',
	email: 'shrobertson@proton.me',
	linkedin: 'https://www.linkedin.com/in/seamushrobertson/',
	github: 'https://github.com/shawkinsrobertson',
	business: `I'm a front end web developer with a background in healthcare driven to create elegant, accessible products that foster human relationships. I'm currently building AI-integrated health tools for managing diabetes and the every day.`,
	personal: `I believe in we're all a little stronger and a little wiser than we think. I've spent the last eight years in healthcare breaking down overly-complicated ideas into invitations for people to learn more about themselves and the last twenty years hacking Type 1 Diabetes, most recently with open-source AID systems. I'm at home in the Pacific Northwest and am happiest hiking in the rain with a thermos of coffee.`,
	resumePath: '/resume/seamus-robertson-resume.pdf',
};
