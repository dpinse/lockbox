/** Set at build time; the default is in vite.config.ts. */
export const CONTACT: string = import.meta.env.VITE_CONTACT_EMAIL;

export const POLICIES = [
	{ href: '/privacy', label: 'Privacy' },
	{ href: '/terms', label: 'Terms' },
	{ href: '/accessibility', label: 'Accessibility' },
	{ href: '/security', label: 'Report a security problem' }
];
