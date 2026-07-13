export const teamMembers = [
    {
        id: 1,
        slug: 'siti-fadhila-naholo',
        name: 'Siti Fadhila Naholo',
        role: 'Project Manager',
        image: '/images/dila.jpeg',
        bio: 'Saya adalah Siti Fadhila Naholo, Project Manager di MK OpenSource. Saya memiliki pengalaman 1 tahun di Universitas Merdeka Malang dan terus belajar untuk menjadi lebih baik.',
        expertise: ['Strategic Planning', 'Product Vision', 'Team Leadership'],
        social: {
            twitter: '#',
            linkedin: '#',
            email: 'fadhila@taskify.com'
        },
        achievements: [
            'Founded 3 successful tech startups',
            'Featured in Forbes 30 Under 30',
            'Speaker at global tech conferences'
        ]
    },
    {
        id: 2,
        slug: 'alif-bima-pradana',
        name: 'Alif Bima Pradana',
        role: 'Fullstack Developer',
        image: '/images/alif.jpeg',
        bio: 'Saya adalah Alif Bima Pradana, Fullstack Developer di MK OpenSource. Saya memiliki pengalaman 3 tahun di Dunia freelance dan terus belajar untuk menjadi lebih baik.',
        expertise: ['Laravel', 'Inertia.js', 'Livewire', 'Nuxt.js', 'Next.js', 'Vue.js', 'Node.js','React.js'],
        social: {
            twitter: '#',
            linkedin: '#',
            email: 'alif67916@gmail.com'
        },
        achievements: [
            'Contributed to major open-source projects',
            'Website KSL UNG (Universitas Negeri Gorontalo)',
            'Instalasi Linux ubuntu 24.04 LTS'
        ]
    },
    {
        id: 3,
        slug: 'regita-cahyani-majid',
        name: 'Regita Cahyani Majid',
        role: 'UI/UX Designer',
        image: '/images/rgita.png',
        bio: 'Saya adalah Regita Cahyani Majid, UI/UX Designer di MK OpenSource. Saya memiliki pengalaman 3 tahun di Dunia freelance dan terus belajar untuk menjadi lebih baik.',
        expertise: ['Figma', 'Adobe XD', 'canva'],
        social: {
            twitter: '#',
            linkedin: '#',
            email: 'regita@taskify.com'
        },
        achievements: [
            'Contributed to major open-source projects',
            '10+ years of development experience',
            'AWS Certified Solutions Architect'
        ]
    },
    {
        id: 4,
        slug: 'aura-iftitah',
        name: 'Aura Iftitah',
        role: 'UI/UX Designer',
        image: '/images/cewek.jpg',
        bio: 'Saya adalah Aura Iftita, UI/UX Designer di MK OpenSource. Saya memiliki pengalaman 3 tahun di Dunia freelance dan terus belajar untuk menjadi lebih baik.',
        expertise: ['Figma', 'Adobe XD', 'canva'],
        social: {
            twitter: '#',
            linkedin: '#',
            email: 'aura@taskify.com'
        },
        achievements: [
            'Award-winning designer',
            'Built design systems for Fortune 500',
            'Mentor at design bootcamps'
        ]
    },
        {
        id: 5,
        slug: 'zulkarnain-hunto',
        name: 'Zulkarnain Hunto',
        role: 'QA Tester',
        image: '/images/person.png',
        bio: 'Saya adalah Zulkarnain Hunto, QA Tester di MK OpenSource. Saya memiliki pengalaman 3 tahun di Dunia freelance dan terus belajar untuk menjadi lebih baik.',
        expertise: ['Figma', 'Adobe XD', 'canva'],
        social: {
            twitter: '#',
            linkedin: '#',
            email: 'aura@taskify.com'
        },
        achievements: [
            'Award-winning designer',
            'Built design systems for Fortune 500',
            'Mentor at design bootcamps'
        ]
    },
];

export const getTeamMemberById = (id: number) => {
    return teamMembers.find(member => member.id === id);
};

export const getTeamMemberBySlug = (slug: string) => {
    return teamMembers.find(member => member.slug === slug);
};
