// The languages of the site and the short texts its components need. Page content lives in src/content/docs/<key>/.
// key: the folder and URL prefix ('' for English at the root); lang: the language tag; changelog: the code of the
// translated CHANGELOG file in the mini-panel repository (translations/CHANGELOG.<code>.md).

export interface Locale {
	key: string;
	lang: string;
	label: string;
	changelog: string;
}

export const LOCALES: Locale[] = [
	{ key: 'root', lang: 'en', label: 'English', changelog: 'en' },
	{ key: 'vi', lang: 'vi', label: 'Tiếng Việt', changelog: 'vi' },
	{ key: 'zh', lang: 'zh-CN', label: '简体中文', changelog: 'zh' },
	{ key: 'ja', lang: 'ja', label: '日本語', changelog: 'ja' },
	{ key: 'ko', lang: 'ko', label: '한국어', changelog: 'ko' },
	{ key: 'de', lang: 'de', label: 'Deutsch', changelog: 'de' },
	{ key: 'fr', lang: 'fr', label: 'Français', changelog: 'fr' },
	{ key: 'es', lang: 'es', label: 'Español', changelog: 'es' },
	{ key: 'pt-br', lang: 'pt-BR', label: 'Português (Brasil)', changelog: 'pt' },
	{ key: 'id', lang: 'id', label: 'Bahasa Indonesia', changelog: 'id' },
	{ key: 'ru', lang: 'ru', label: 'Русский', changelog: 'ru' },
	{ key: 'tr', lang: 'tr', label: 'Türkçe', changelog: 'tr' },
	{ key: 'th', lang: 'th', label: 'ไทย', changelog: 'th' },
	{ key: 'fil', lang: 'fil', label: 'Filipino', changelog: 'fil' },
];

// The URL prefix of a language tag: '' for English, '/vi', '/zh', '/pt-br' ...
export function basePath(lang: string): string {
	const l = LOCALES.find((x) => x.lang === lang);
	return l && l.key !== 'root' ? '/' + l.key : '';
}

// The folder of the screenshots of a language tag (English has its own folder, 'en').
export function shotDir(lang: string): string {
	const l = LOCALES.find((x) => x.lang === lang);
	return l && l.key !== 'root' ? (l.key === 'pt-br' ? 'pt-BR' : l.key) : 'en';
}

export interface Texts {
	// Landing page hero
	label: string; news: string; copy: string; copied: string; note: string; shot: string;
	star: string; forum: string; sponsor: string; support: string; installs: string;
	// Footer
	community: string; telegram: string; vps: string; visits: string;
	// Changelog page; {file} is the name of the file
	source: string; failed: string;
	// Search and social tags
	homeTitle: string; docs: string; ogLocale: string;
}

export const TEXTS: Record<string, Texts> = {
	en: {
		label: 'See what changed in', news: 'What’s new', copy: 'Copy the install command', copied: 'Copied',
		note: 'Run as root, then open the setup link the installer prints to create an administrator account.',
		shot: 'The Monitoring page of Mini Panel', star: 'Star on GitHub', forum: 'Community forum', sponsor: 'Sponsor Mini Panel',
		support: 'Support Mini Panel', installs: 'Recorded installations:',
		community: 'Mini Panel community', telegram: 'Join us on Telegram', vps: 'VPS sponsored by', visits: 'Total visits',
		source: 'Source: {file} on GitHub', failed: 'The changelog could not be loaded. Read it on GitHub:',
		homeTitle: 'Mini Panel – Lightweight VPS control panel written in Go', docs: 'Documentation', ogLocale: 'en_US',
	},
	vi: {
		label: 'Xem thay đổi của bản', news: 'Có gì mới', copy: 'Sao chép lệnh cài đặt', copied: 'Đã sao chép',
		note: 'Chạy với quyền root, rồi mở liên kết thiết lập mà bộ cài in ra để tạo tài khoản quản trị.',
		shot: 'Trang Giám sát của Mini Panel', star: 'Star trên GitHub', forum: 'Diễn đàn cộng đồng', sponsor: 'Tài trợ Mini Panel',
		support: 'Ủng hộ Mini Panel', installs: 'Lượt cài đặt được ghi nhận:',
		community: 'Cộng đồng Mini Panel', telegram: 'Tham gia nhóm Telegram', vps: 'VPS được tài trợ bởi', visits: 'Tổng lượt truy cập',
		source: 'Nguồn: {file} trên GitHub', failed: 'Không tải được nhật ký thay đổi. Xem trực tiếp trên GitHub:',
		homeTitle: 'Mini Panel – Bảng điều khiển VPS gọn nhẹ viết bằng Go', docs: 'Tài liệu', ogLocale: 'vi_VN',
	},
	'zh-CN': {
		label: '查看更新内容：', news: '更新内容', copy: '复制安装命令', copied: '已复制',
		note: '以 root 身份运行，然后打开安装程序输出的设置链接，创建管理员账户。',
		shot: 'Mini Panel 的监控页面', star: '在 GitHub 上点 Star', forum: '社区论坛', sponsor: '赞助 Mini Panel',
		support: '支持 Mini Panel', installs: '已记录的安装次数：',
		community: 'Mini Panel 社区', telegram: '加入 Telegram 群组', vps: 'VPS 赞助商：', visits: '总访问量',
		source: '来源：GitHub 上的 {file}', failed: '无法加载更新日志。请在 GitHub 上查看：',
		homeTitle: 'Mini Panel – 用 Go 编写的轻量级 VPS 控制面板', docs: '文档', ogLocale: 'zh_CN',
	},
	ja: {
		label: '変更内容を見る:', news: '新機能', copy: 'インストールコマンドをコピー', copied: 'コピーしました',
		note: 'root として実行し、インストーラーが表示するセットアップリンクを開いて管理者アカウントを作成します。',
		shot: 'Mini Panel の監視ページ', star: 'GitHub でスターを付ける', forum: 'コミュニティフォーラム', sponsor: 'Mini Panel を支援する',
		support: 'Mini Panel をサポート', installs: '記録されたインストール数:',
		community: 'Mini Panel コミュニティ', telegram: 'Telegram グループに参加', vps: 'VPS 提供:', visits: '総訪問数',
		source: 'ソース: GitHub 上の {file}', failed: '変更履歴を読み込めませんでした。GitHub でご覧ください:',
		homeTitle: 'Mini Panel – Go 製の軽量 VPS コントロールパネル', docs: 'ドキュメント', ogLocale: 'ja_JP',
	},
	ko: {
		label: '변경 사항 보기:', news: '새로운 소식', copy: '설치 명령 복사', copied: '복사됨',
		note: 'root로 실행한 다음 설치 프로그램이 출력하는 설정 링크를 열어 관리자 계정을 만드세요.',
		shot: 'Mini Panel 모니터링 페이지', star: 'GitHub에서 Star 누르기', forum: '커뮤니티 포럼', sponsor: 'Mini Panel 후원하기',
		support: 'Mini Panel 지원하기', installs: '기록된 설치 수:',
		community: 'Mini Panel 커뮤니티', telegram: 'Telegram 그룹 참여', vps: 'VPS 후원:', visits: '총 방문 수',
		source: '출처: GitHub의 {file}', failed: '변경 내역을 불러오지 못했습니다. GitHub에서 확인하세요:',
		homeTitle: 'Mini Panel – Go로 작성된 가벼운 VPS 컨트롤 패널', docs: '문서', ogLocale: 'ko_KR',
	},
	de: {
		label: 'Änderungen ansehen in', news: 'Neuigkeiten', copy: 'Installationsbefehl kopieren', copied: 'Kopiert',
		note: 'Als root ausführen und dann den vom Installer ausgegebenen Einrichtungslink öffnen, um ein Administratorkonto anzulegen.',
		shot: 'Die Überwachungsseite von Mini Panel', star: 'Auf GitHub mit Stern markieren', forum: 'Community-Forum', sponsor: 'Mini Panel sponsern',
		support: 'Mini Panel unterstützen', installs: 'Erfasste Installationen:',
		community: 'Mini-Panel-Community', telegram: 'Telegram-Gruppe beitreten', vps: 'VPS gesponsert von', visits: 'Besuche insgesamt',
		source: 'Quelle: {file} auf GitHub', failed: 'Das Änderungsprotokoll konnte nicht geladen werden. Lies es auf GitHub:',
		homeTitle: 'Mini Panel – Schlankes VPS-Control-Panel in Go', docs: 'Dokumentation', ogLocale: 'de_DE',
	},
	fr: {
		label: 'Voir les changements de', news: 'Nouveautés', copy: 'Copier la commande d’installation', copied: 'Copié',
		note: 'Exécutez-la en root, puis ouvrez le lien de configuration affiché par l’installateur pour créer un compte administrateur.',
		shot: 'La page Surveillance de Mini Panel', star: 'Mettre une étoile sur GitHub', forum: 'Forum de la communauté', sponsor: 'Parrainer Mini Panel',
		support: 'Soutenir Mini Panel', installs: 'Installations enregistrées :',
		community: 'Communauté Mini Panel', telegram: 'Rejoindre le groupe Telegram', vps: 'VPS offert par', visits: 'Visites au total',
		source: 'Source : {file} sur GitHub', failed: 'Le journal des modifications n’a pas pu être chargé. Lisez-le sur GitHub :',
		homeTitle: 'Mini Panel – Panneau de contrôle VPS léger écrit en Go', docs: 'Documentation', ogLocale: 'fr_FR',
	},
	es: {
		label: 'Ver los cambios de', news: 'Novedades', copy: 'Copiar el comando de instalación', copied: 'Copiado',
		note: 'Ejecútelo como root y abra el enlace de configuración que imprime el instalador para crear una cuenta de administrador.',
		shot: 'La página de Monitorización de Mini Panel', star: 'Dar una estrella en GitHub', forum: 'Foro de la comunidad', sponsor: 'Patrocinar Mini Panel',
		support: 'Apoyar Mini Panel', installs: 'Instalaciones registradas:',
		community: 'Comunidad de Mini Panel', telegram: 'Únase al grupo de Telegram', vps: 'VPS patrocinado por', visits: 'Visitas totales',
		source: 'Fuente: {file} en GitHub', failed: 'No se pudo cargar el registro de cambios. Léalo en GitHub:',
		homeTitle: 'Mini Panel – Panel de control VPS ligero escrito en Go', docs: 'Documentación', ogLocale: 'es_ES',
	},
	'pt-BR': {
		label: 'Ver o que mudou na', news: 'Novidades', copy: 'Copiar o comando de instalação', copied: 'Copiado',
		note: 'Execute como root e abra o link de configuração exibido pelo instalador para criar uma conta de administrador.',
		shot: 'A página de Monitoramento do Mini Panel', star: 'Dar uma estrela no GitHub', forum: 'Fórum da comunidade', sponsor: 'Patrocinar o Mini Panel',
		support: 'Apoiar o Mini Panel', installs: 'Instalações registradas:',
		community: 'Comunidade Mini Panel', telegram: 'Entre no grupo do Telegram', vps: 'VPS patrocinado por', visits: 'Total de visitas',
		source: 'Fonte: {file} no GitHub', failed: 'Não foi possível carregar o registro de alterações. Leia no GitHub:',
		homeTitle: 'Mini Panel – Painel de controle de VPS leve escrito em Go', docs: 'Documentação', ogLocale: 'pt_BR',
	},
	id: {
		label: 'Lihat perubahan di', news: 'Yang baru', copy: 'Salin perintah instalasi', copied: 'Tersalin',
		note: 'Jalankan sebagai root, lalu buka tautan penyiapan yang dicetak installer untuk membuat akun administrator.',
		shot: 'Halaman Pemantauan Mini Panel', star: 'Beri bintang di GitHub', forum: 'Forum komunitas', sponsor: 'Sponsori Mini Panel',
		support: 'Dukung Mini Panel', installs: 'Instalasi tercatat:',
		community: 'Komunitas Mini Panel', telegram: 'Gabung grup Telegram', vps: 'VPS disponsori oleh', visits: 'Total kunjungan',
		source: 'Sumber: {file} di GitHub', failed: 'Catatan perubahan tidak dapat dimuat. Baca di GitHub:',
		homeTitle: 'Mini Panel – Panel kontrol VPS ringan yang ditulis dengan Go', docs: 'Dokumentasi', ogLocale: 'id_ID',
	},
	ru: {
		label: 'Что изменилось в', news: 'Что нового', copy: 'Скопировать команду установки', copied: 'Скопировано',
		note: 'Запустите от root, затем откройте ссылку настройки, которую выводит установщик, чтобы создать учётную запись администратора.',
		shot: 'Страница мониторинга Mini Panel', star: 'Поставить звезду на GitHub', forum: 'Форум сообщества', sponsor: 'Спонсировать Mini Panel',
		support: 'Поддержать Mini Panel', installs: 'Зарегистрировано установок:',
		community: 'Сообщество Mini Panel', telegram: 'Вступить в группу Telegram', vps: 'VPS предоставлен:', visits: 'Всего посещений',
		source: 'Источник: {file} на GitHub', failed: 'Не удалось загрузить список изменений. Читайте его на GitHub:',
		homeTitle: 'Mini Panel – лёгкая панель управления VPS на Go', docs: 'Документация', ogLocale: 'ru_RU',
	},
	tr: {
		label: 'Şu sürümdeki değişikliklere bakın:', news: 'Yenilikler', copy: 'Kurulum komutunu kopyala', copied: 'Kopyalandı',
		note: 'root olarak çalıştırın, ardından yönetici hesabı oluşturmak için yükleyicinin yazdırdığı kurulum bağlantısını açın.',
		shot: 'Mini Panel İzleme sayfası', star: 'GitHub’da yıldızla', forum: 'Topluluk forumu', sponsor: 'Mini Panel’e sponsor ol',
		support: 'Mini Panel’i destekle', installs: 'Kaydedilen kurulumlar:',
		community: 'Mini Panel topluluğu', telegram: 'Telegram grubuna katıl', vps: 'VPS sponsoru:', visits: 'Toplam ziyaret',
		source: 'Kaynak: GitHub’daki {file}', failed: 'Değişiklik günlüğü yüklenemedi. GitHub’da okuyun:',
		homeTitle: 'Mini Panel – Go ile yazılmış hafif VPS kontrol paneli', docs: 'Dokümantasyon', ogLocale: 'tr_TR',
	},
	th: {
		label: 'ดูการเปลี่ยนแปลงในรุ่น', news: 'มีอะไรใหม่', copy: 'คัดลอกคำสั่งติดตั้ง', copied: 'คัดลอกแล้ว',
		note: 'เรียกใช้ในฐานะ root แล้วเปิดลิงก์ตั้งค่าที่ตัวติดตั้งแสดงเพื่อสร้างบัญชีผู้ดูแลระบบ',
		shot: 'หน้าการตรวจสอบของ Mini Panel', star: 'ติดดาวบน GitHub', forum: 'ฟอรัมชุมชน', sponsor: 'เป็นผู้สนับสนุน Mini Panel',
		support: 'ร่วมสนับสนุน Mini Panel', installs: 'จำนวนการติดตั้งที่บันทึกไว้:',
		community: 'ชุมชน Mini Panel', telegram: 'เข้าร่วมกลุ่ม Telegram', vps: 'VPS สนับสนุนโดย', visits: 'จำนวนผู้เข้าชมทั้งหมด',
		source: 'แหล่งที่มา: {file} บน GitHub', failed: 'โหลดบันทึกการเปลี่ยนแปลงไม่ได้ อ่านได้บน GitHub:',
		homeTitle: 'Mini Panel – แผงควบคุม VPS น้ำหนักเบาที่เขียนด้วย Go', docs: 'เอกสาร', ogLocale: 'th_TH',
	},
	fil: {
		label: 'Tingnan ang mga pagbabago sa', news: 'Ano ang bago', copy: 'Kopyahin ang install command', copied: 'Nakopya',
		note: 'Patakbuhin bilang root, pagkatapos ay buksan ang setup link na ipi-print ng installer para gumawa ng administrator account.',
		shot: 'Ang Monitoring page ng Mini Panel', star: 'Mag-star sa GitHub', forum: 'Community forum', sponsor: 'I-sponsor ang Mini Panel',
		support: 'Suportahan ang Mini Panel', installs: 'Mga naitalang installation:',
		community: 'Mini Panel community', telegram: 'Sumali sa Telegram group', vps: 'VPS na sinponsoran ng', visits: 'Kabuuang bisita',
		source: 'Pinagmulan: {file} sa GitHub', failed: 'Hindi ma-load ang changelog. Basahin ito sa GitHub:',
		homeTitle: 'Mini Panel – Magaan na VPS control panel na isinulat sa Go', docs: 'Dokumentasyon', ogLocale: 'fil_PH',
	},
};

export function textsFor(lang: string): Texts {
	return TEXTS[lang] ?? TEXTS.en;
}

// The names of the sidebar groups; the pages inside take the title of their own translated page.
export const GROUPS: Record<string, Record<string, string>> = {
	Tools: { ja: 'ツール', ko: '도구', de: 'Werkzeuge', fr: 'Outils', es: 'Herramientas', 'pt-BR': 'Ferramentas', id: 'Alat', ru: 'Инструменты', tr: 'Araçlar', th: 'เครื่องมือ', fil: 'Mga tool' },
	'Getting started': { ja: 'はじめに', ko: '시작하기', de: 'Erste Schritte', fr: 'Premiers pas', es: 'Primeros pasos', 'pt-BR': 'Primeiros passos', id: 'Memulai', ru: 'Начало работы', tr: 'Başlarken', th: 'เริ่มต้นใช้งาน', fil: 'Pagsisimula' },
	Websites: { ja: 'ウェブサイト', ko: '웹사이트', de: 'Websites', fr: 'Sites web', es: 'Sitios web', 'pt-BR': 'Sites', id: 'Situs web', ru: 'Сайты', tr: 'Web siteleri', th: 'เว็บไซต์', fil: 'Mga website' },
	Email: { ja: 'メール', ko: '이메일', de: 'E-Mail', fr: 'E-mail', es: 'Correo', 'pt-BR': 'E-mail', id: 'Email', ru: 'Почта', tr: 'E-posta', th: 'อีเมล', fil: 'Email' },
	Monitoring: { ja: '監視', ko: '모니터링', de: 'Überwachung', fr: 'Surveillance', es: 'Monitorización', 'pt-BR': 'Monitoramento', id: 'Pemantauan', ru: 'Мониторинг', tr: 'İzleme', th: 'การตรวจสอบ', fil: 'Monitoring' },
	Firewall: { ja: 'ファイアウォール', ko: '방화벽', de: 'Firewall', fr: 'Pare-feu', es: 'Cortafuegos', 'pt-BR': 'Firewall', id: 'Firewall', ru: 'Брандмауэр', tr: 'Güvenlik duvarı', th: 'ไฟร์วอลล์', fil: 'Firewall' },
	Services: { ja: 'サービス', ko: '서비스', de: 'Dienste', fr: 'Services', es: 'Servicios', 'pt-BR': 'Serviços', id: 'Layanan', ru: 'Службы', tr: 'Hizmetler', th: 'บริการ', fil: 'Mga serbisyo' },
	Security: { ja: 'セキュリティ', ko: '보안', de: 'Sicherheit', fr: 'Sécurité', es: 'Seguridad', 'pt-BR': 'Segurança', id: 'Keamanan', ru: 'Безопасность', tr: 'Güvenlik', th: 'ความปลอดภัย', fil: 'Seguridad' },
	'Account settings': { ja: 'アカウント設定', ko: '계정 설정', de: 'Kontoeinstellungen', fr: 'Paramètres du compte', es: 'Ajustes de la cuenta', 'pt-BR': 'Configurações da conta', id: 'Pengaturan akun', ru: 'Настройки учётной записи', tr: 'Hesap ayarları', th: 'การตั้งค่าบัญชี', fil: 'Mga setting ng account' },
};
