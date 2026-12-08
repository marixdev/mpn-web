export const locales = {
	root: { label: 'English', lang: 'en' },
	vi: { label: 'Tiếng Việt', lang: 'vi' },
	zh: { label: '简体中文', lang: 'zh-CN' },
	ja: { label: '日本語', lang: 'ja' },
	ko: { label: '한국어', lang: 'ko' },
	de: { label: 'Deutsch', lang: 'de' },
	fr: { label: 'Français', lang: 'fr' },
	es: { label: 'Español', lang: 'es' },
	'pt-br': { label: 'Português (Brasil)', lang: 'pt-BR' },
	id: { label: 'Bahasa Indonesia', lang: 'id' },
	ru: { label: 'Русский', lang: 'ru' },
	tr: { label: 'Türkçe', lang: 'tr' },
	th: { label: 'ไทย', lang: 'th' },
	fil: { label: 'Filipino', lang: 'fil' },
};

export function localePath(lang) {
	const entry = Object.entries(locales).find(([, locale]) => locale.lang === lang);
	return entry && entry[0] !== 'root' ? '/' + entry[0] : '';
}
