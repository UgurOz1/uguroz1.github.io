export const site = {
  name: 'Uğur Özcan',
  title: 'Uğur Özcan — Mobil uygulama ve oyun geliştiricisi',
  description: 'Uğur Özcan’ın mobil uygulamaları, oyunları ve açık kaynak projeleri.',
  email: 'uguro9319@gmail.com',
  cv: '/cv/ugur-ozcan-cv.pdf',
  github: 'https://github.com/UgurOz1',
};

export type StoreLink = { label: 'App Store' | 'Google Play'; url: string };

export type App = {
  name: string;
  category: string;
  tagline: string;
  about: string;
  icon: string;
  tint: string;
  platforms: string[];
  soon?: boolean;
  links: StoreLink[];
  code: { file: string; stack: string[]; flow: string[]; points: string[] };
};

export const apps: App[] = [
  {
    name: 'VocaLearn',
    category: 'Eğitim',
    tagline: 'İngilizce kelimeyi kalıcı öğren',
    about: 'Quizler, mini oyunlar, günlük görevler ve aralıklı tekrar ile A1’den C2’ye kelime pratiği.',
    icon: '/img/vocalearn-icon.jpg',
    tint: '#8b7cff',
    platforms: ['iOS', 'Android'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/tr/app/vocalearn-i-ngilizce-pratik/id6758516433?l=tr' },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.uguroz.vocalearn&hl=tr' },
    ],
    code: {
      file: 'vocalearn/mimari.md',
      stack: ['React Native', 'Firebase Auth', 'Firestore', 'AdMob', 'RevenueCat'],
      flow: ['React Native arayüzü', 'Öğrenme modülleri: quiz, kelime listesi, aralıklı tekrar', 'Firebase Auth ve Firestore'],
      points: [
        'Firestore ile cihazlar arasında gerçek zamanlı senkronizasyon',
        'Modüler öğrenme yapısı: quiz, kelime listesi, günlük plan',
        'Günde en fazla bir akıllı hatırlatma bildirimi',
        'Durum yönetimi ve veri kalıcılığı performans için optimize edildi',
      ],
    },
  },
  {
    name: 'Focusly',
    category: 'Verimlilik',
    tagline: 'Pomodoro ile odaklan',
    about: 'Çalışmanı 25 dakikalık seanslara böl, molalarını takip et, gününü verimli geçir.',
    icon: '/img/focusly-icon.jpg',
    tint: '#3fb950',
    platforms: ['iOS'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/tr/app/focusly-pomodoro-timer/id6758460411?l=tr' },
    ],
    code: {
      file: 'focusly/mimari.md',
      stack: ['React Native', 'Expo'],
      flow: ['Zamanlayıcı: 25 dakika odak', 'Mola', 'Yeni seans'],
      points: [
        'Pomodoro döngüsü: odak seansı, ardından mola',
        'Abonelik modelinden reklam destekli modele geçildi',
        'iOS 15.1 ve üzeri cihazları destekler',
      ],
    },
  },
  {
    name: 'Boomlet',
    category: 'Bulmaca oyunu',
    tagline: 'Tek dokunuş, koca bir zincir',
    about: 'Her bölümde tek dokunuş hakkın var: tahtadaki tüm balonları tek zincirde patlat.',
    icon: '/img/boomlet-icon.jpg',
    tint: '#f0386b',
    platforms: ['iOS', 'Android'],
    soon: true,
    links: [],
    code: {
      file: 'boomlet/mimari.md',
      stack: ['Unity 6', 'C#', 'URP 2D', 'Firebase', 'AdMob'],
      flow: ['Simülasyon çekirdeği: saf C#, Unity’den bağımsız', 'Unity görünüm katmanı', 'Firebase, AdMob, Game Center'],
      points: [
        'Oyun kuralları görüntü katmanından ayrı ve testlerle doğrulanıyor',
        'Çözücü ve bölüm üretici her bölümün çözülebilirliğini ve zorluğunu ölçüyor (C#, Python)',
        'Uygulama içi satın alma ve Game Center sıralaması',
        'Unity Build Automation ile iOS bulut derlemesi',
      ],
    },
  },
];

export const stack = [
  'TypeScript', 'React Native', 'Expo', 'Unity', 'C#', 'React', 'Firebase', 'Next.js',
  'PostgreSQL', 'Prisma', 'Docker', 'Python', 'Flask', 'OpenCV', 'Java',
];

export type Project = { name: string; repo: string; url?: string; tech: string[]; wip: boolean; about: string };

export const projects: Project[] = [
  { name: 'nexora', repo: 'nexora', tech: ['TypeScript', 'Next.js', 'PostgreSQL', 'Docker'], wip: true, about: 'Şirketlerin ekip, proje ve görev yönettiği çok kiracılı SaaS platformu. Organizasyon bazlı yetkilendirme ve veri izolasyonu.' },
  { name: 'VocaLearn Web', repo: 'vocalearnweb', url: 'https://vocalearnapp.com', tech: ['TypeScript', 'React', 'Vite'], wip: false, about: 'VocaLearn’ün tanıtım sitesi.' },
  { name: 'El İşareti Tanıma', repo: 'el_isareti_tanima', tech: ['Python', 'OpenCV', 'MediaPipe'], wip: false, about: 'Webcam görüntüsünden gerçek zamanlı el işareti tanıma.' },
  { name: 'TechBlog', repo: 'TechBlog', tech: ['Python', 'Flask'], wip: false, about: 'Üyelik, yazı yönetimi ve yönetici paneli olan blog.' },
  { name: 'Restoran Menü', repo: 'restoran-App', tech: ['TypeScript', 'React', 'Zustand'], wip: false, about: 'Kategorili menü ve kalıcı sepet.' },
  { name: 'gramerApp', repo: 'gramerApp', tech: ['TypeScript', 'Expo'], wip: true, about: 'Expo ile mobil gramer uygulaması.' },
];
