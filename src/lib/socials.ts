export type Social = {
	href: string;
	icon: string;
	label: string;
	hover: string;
};

export const socials: Social[] = [
	{
		href: 'https://github.com/toykam',
		icon: 'bi:github',
		label: 'GitHub',
		hover: 'hover:text-white'
	},
	{
		href: 'https://x.com/dev_toykam',
		icon: 'ri:twitter-x-fill',
		label: 'X (Twitter)',
		hover: 'hover:text-white'
	},
	{
		href: 'mailto:kabirtoyyib19@gmail.com',
		icon: 'logos:google-gmail',
		label: 'Email',
		hover: 'hover:text-red-400'
	},
	{
		href: 'https://www.linkedin.com/in/abdul-kabir-toyyib-61187a177/',
		icon: 'skill-icons:linkedin',
		label: 'LinkedIn',
		hover: 'hover:text-blue-500'
	}
];
