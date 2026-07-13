<template>
  <div class="fixed w-full z-50 top-4 px-4 sm:px-6 lg:px-8 flex justify-center pointer-events-none">
    <nav class="w-full max-w-5xl rounded-full transition-all duration-300 pointer-events-auto border bg-white/50 dark:bg-[#0c0c0e]/70 border-white dark:border-white/5 backdrop-blur-sm shadow-card" id="navbar">
      <div class="flex items-center justify-between h-14 px-6 md:px-8">
        <!-- Logo -->
        <div class="flex-shrink-0 cursor-pointer flex items-center gap-2">
          <div class="w-7 h-7 rounded-lg bg-brand flex items-center justify-center text-white font-bold text-lg font-display">T</div>
          <span class="font-bold font-display text-xl tracking-tight text-gray-900 dark:text-white">Taskify.</span>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 space-x-8">
          <a href="#home" class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm font-medium transition-colors">Products</a>
          <a href="#features" class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm font-medium transition-colors">Features</a>
          <a href="#team" class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm font-medium transition-colors">Team</a>
          <a href="#contact" class="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm font-medium transition-colors">Contact</a>
        </div>
        
        <div class="hidden md:flex items-center gap-4">
          <!-- Theme Toggle -->
          <button @click="toggleTheme" class="p-2 rounded-full text-gray-500 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:bg-gray-800/50 transition-all focus:outline-none" aria-label="Toggle Dark Mode">
            <svg class="w-4 h-4 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            <svg class="w-4 h-4 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
          </button>
          
          <a href="https://kms.jtifung.com" class="bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-brand dark:hover:bg-brand px-5 py-2 rounded-full text-sm font-semibold transition-all">
            Try Taskify free
          </a>
        </div>

        <!-- Mobile menu button -->
        <div class="flex md:hidden items-center gap-3">
          <button @click="toggleTheme" class="p-2 rounded-full text-gray-500 dark:text-gray-400 focus:outline-none">
            <svg class="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            <svg class="w-5 h-5 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
          </button>
          <button type="button" @click="toggleMobileMenu" class="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-300 focus:outline-none">
            <svg class="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu Dropdown (Floating Card) -->
      <div class="absolute top-[calc(100%+12px)] left-0 w-full md:hidden transition-all duration-400 origin-top pointer-events-auto" :class="mobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'">
        <div class="bg-white/95 dark:bg-[#0c0c0e]/95 backdrop-blur-xl border border-gray-100 dark:border-dark-border shadow-2xl rounded-[2rem] overflow-hidden">
          <div class="p-6 space-y-4 flex flex-col">
            <a href="#home" @click="mobileMenuOpen = false" class="text-gray-700 dark:text-gray-300 hover:text-brand dark:hover:text-white block text-base font-medium transition-colors">Products</a>
            <a href="#features" @click="mobileMenuOpen = false" class="text-gray-700 dark:text-gray-300 hover:text-brand dark:hover:text-white block text-base font-medium transition-colors">Features</a>
            <a href="#team" @click="mobileMenuOpen = false" class="text-gray-700 dark:text-gray-300 hover:text-brand dark:hover:text-white block text-base font-medium transition-colors">Team</a>
            <div class="h-px bg-gray-100 dark:bg-dark-border my-2"></div>
            <button class="w-full bg-brand text-white py-3 rounded-full text-sm font-semibold shadow-glow hover:bg-brand-light transition-all">Try Taskify free</button>
          </div>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const { toggleTheme } = useDarkMode();
const mobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};
</script>
