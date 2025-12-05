<template>
  <nav class="fixed w-full z-50 transition-all duration-300 glass-panel" id="navbar">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <div class="flex-shrink-0 cursor-pointer flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-xl">T</div>
          <span class="font-bold text-xl tracking-tight text-gray-900 dark:text-white">Task<span class="text-brand dark:text-brand-light">ify</span>.</span>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <div class="flex items-baseline space-x-6">
            <a href="#home" class="text-gray-600 dark:text-gray-300 hover:text-brand dark:hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">Beranda</a>
            <a href="#features" class="text-gray-600 dark:text-gray-300 hover:text-brand dark:hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">Fitur</a>
            <a href="#team" class="text-gray-600 dark:text-gray-300 hover:text-brand dark:hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">Tim Kami</a>
            <a href="#contact" class="text-gray-600 dark:text-gray-300 hover:text-brand dark:hover:text-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">Kontak</a>
          </div>
        
          <!-- Divider -->
          <div class="h-6 w-px bg-gray-200 dark:bg-gray-700"></div>

          <!-- Theme Toggle & CTA -->
          <div class="flex items-center gap-4">
            <button @click="toggleTheme" class="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-all focus:outline-none" aria-label="Toggle Dark Mode">
              <!-- Sun Icon (Show in Dark Mode) -->
              <svg class="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              <!-- Moon Icon (Show in Light Mode) -->
              <svg class="w-5 h-5 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
            </button>

            <a href="https://taskify-opensource.vercel.app/" class="bg-brand hover:bg-brand-light text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-brand/20 transition-all transform hover:-translate-y-0.5">
              Mulai Sekarang
            </a>
          </div>
        </div>

        <!-- Mobile menu button -->
        <div class="-mr-2 flex md:hidden items-center gap-4">
          <button @click="toggleTheme" class="p-2 rounded-full text-gray-500 dark:text-gray-400 focus:outline-none">
            <!-- Sun Icon (Show in Dark Mode) -->
            <svg class="w-6 h-6 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            <!-- Moon Icon (Show in Light Mode) -->
            <svg class="w-6 h-6 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
          </button>
          <button type="button" @click="toggleMobileMenu" class="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-brand dark:text-gray-300 focus:outline-none">
            <svg class="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div class="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 absolute w-full transition-colors duration-300" :class="{ 'hidden': !mobileMenuOpen }" id="mobile-menu">
      <div class="px-4 pt-2 pb-3 space-y-1 sm:px-3">
        <a href="#home" class="text-gray-700 dark:text-gray-300 hover:text-brand block px-3 py-2 rounded-md text-base font-medium">Beranda</a>
        <a href="#features" class="text-gray-700 dark:text-gray-300 hover:text-brand block px-3 py-2 rounded-md text-base font-medium">Fitur</a>
        <a href="#team" class="text-gray-700 dark:text-gray-300 hover:text-brand block px-3 py-2 rounded-md text-base font-medium">Tim Kami</a>
        <button class="w-full mt-4 bg-brand text-white px-6 py-3 rounded-xl text-sm font-semibold">Mulai Sekarang</button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const { toggleTheme } = useDarkMode();
const mobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

// Navbar Scroll Effect
onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      const navbar = document.getElementById('navbar');
      if (navbar) {
        if (window.scrollY > 20) {
          navbar.classList.add('shadow-sm');
          if (document.documentElement.classList.contains('dark')) {
            navbar.style.background = 'rgba(15, 23, 42, 0.9)';
          } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
          }
        } else {
          navbar.classList.remove('shadow-sm');
          navbar.style.background = '';
        }
      }
    });
  }
});
</script>
