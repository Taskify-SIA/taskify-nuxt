export const useDarkMode = () => {
    const isDark = ref(false);

    const toggleTheme = () => {
        const html = document.documentElement;
        if (html.classList.contains('dark')) {
            html.classList.remove('dark');
            localStorage.theme = 'light';
            isDark.value = false;
        } else {
            html.classList.add('dark');
            localStorage.theme = 'dark';
            isDark.value = true;
        }
    };

    const initializeTheme = () => {
        if (typeof window !== 'undefined') {
            if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
                isDark.value = true;
            } else {
                document.documentElement.classList.remove('dark');
                isDark.value = false;
            }
        }
    };

    onMounted(() => {
        initializeTheme();
    });

    return {
        isDark,
        toggleTheme,
        initializeTheme
    };
};
