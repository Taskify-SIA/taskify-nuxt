<template>
  <div>
    <!-- Main Content with padding for fixed navbar -->
    <main class="pt-20">
      <!-- Background Blobs -->
      <div class="blob bg-purple-200 dark:bg-purple-900 w-64 h-64 md:w-96 md:h-96 rounded-full fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-0"></div>
      <div class="blob bg-blue-100 dark:bg-blue-900 w-64 h-64 md:w-[30rem] md:h-[30rem] rounded-full fixed bottom-0 right-0 translate-x-1/3 translate-y-1/3 z-0"></div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <!-- Back Button -->
        <NuxtLink 
          to="/#team" 
          class="inline-flex items-center gap-2 text-brand dark:text-brand-light hover:underline mb-6 md:mb-8 group text-sm md:text-base"
        >
          <svg class="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          Kembali ke Tim
        </NuxtLink>

        <div v-if="member" class="grid lg:grid-cols-3 gap-8 lg:gap-12 reveal">
          <!-- Left Column - Image & Social -->
          <div class="lg:col-span-1">
            <div class="lg:sticky lg:top-24">
              <div class="relative overflow-hidden rounded-3xl aspect-square mb-6 shadow-2xl mx-auto max-w-sm lg:max-w-none">
                <img :src="member.image" :alt="member.name" class="w-full h-full object-cover">
              </div>
              
              <!-- Social Links -->
              <div class="flex gap-4 justify-center">
                <a :href="member.social.twitter" class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-brand hover:text-white transition-all">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a :href="member.social.linkedin" class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-brand hover:text-white transition-all">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a :href="`mailto:${member.social.email}`" class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-brand hover:text-white transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Right Column - Bio Data -->
          <div class="lg:col-span-2">
            <div class="bg-white dark:bg-dark-card rounded-3xl p-6 md:p-8 shadow-card dark:border dark:border-gray-800">
              <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-2">{{ member.name }}</h1>
              <p class="text-xl text-brand dark:text-brand-light font-semibold mb-6">{{ member.role }}</p>
              
              <!-- Bio -->
              <div class="mb-8">
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Tentang</h2>
                <p class="text-gray-600 dark:text-gray-400 leading-relaxed text-base md:text-lg">{{ member.bio }}</p>
              </div>

              <!-- Expertise -->
              <div class="mb-8">
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Keahlian</h2>
                <div class="flex flex-wrap gap-3">
                  <span 
                    v-for="skill in member.expertise" 
                    :key="skill"
                    class="px-4 py-2 bg-brand-50 dark:bg-brand-dark/30 border border-brand-100 dark:border-brand-dark text-brand dark:text-brand-light rounded-full text-sm font-semibold"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>

              <!-- Achievements -->
              <div>
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Pencapaian</h2>
                <ul class="space-y-3">
                  <li 
                    v-for="(achievement, index) in member.achievements" 
                    :key="index"
                    class="flex items-start gap-3"
                  >
                    <div class="w-6 h-6 rounded-full bg-brand flex items-center justify-center text-white flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <span class="text-gray-600 dark:text-gray-400 text-base md:text-lg">{{ achievement }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Contact CTA -->
            <div class="mt-8 bg-gradient-to-r from-brand to-brand-light rounded-3xl p-6 md:p-8 text-white text-center">
              <h3 class="text-2xl font-bold mb-2">Tertarik bekerjasama?</h3>
              <p class="mb-6 opacity-90 text-sm md:text-base">Jangan ragu untuk menghubungi {{ member.name }}</p>
              <a 
                :href="`mailto:${member.social.email}`"
                class="inline-block bg-white text-brand px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                Kirim Email
              </a>
            </div>
          </div>
        </div>

        <!-- 404 State -->
        <div v-else class="text-center py-20">
          <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">Team Member Tidak Ditemukan</h1>
          <p class="text-gray-600 dark:text-gray-400 mb-8">Member yang Anda cari tidak ada dalam database kami.</p>
          <NuxtLink to="/#team" class="inline-block bg-brand text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-light transition-all">
            Kembali ke Tim
          </NuxtLink>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { getTeamMemberById } from '~/data/team';
import { useSEO } from '~/composables/useSEO';

const route = useRoute();
const memberId = parseInt(route.params.id as string);
const member = getTeamMemberById(memberId);

// Initialize theme and scroll reveal
const { initializeTheme } = useDarkMode();
const { setupScrollReveal } = useScrollReveal();
const { setSEOMeta } = useSEO();

onMounted(() => {
  initializeTheme();
  setupScrollReveal();
});

// Set SEO meta tags
if (member) {
  setSEOMeta(
    `${member.name} - ${member.role}`,
    member.bio,
    `/images/team/${member.id}.jpg`,
    `https://your-domain.com/team/${member.id}`
  );
} else {
  setSEOMeta(
    'Team Member Not Found',
    'Team member profile not found',
    '/images/og-not-found.jpg',
    'https://your-domain.com/team/not-found'
  );
}
</script>
