<template>
  <section id="team" class="py-24 bg-gray-50 dark:bg-gray-900/50 relative transition-colors duration-300">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center max-w-2xl mx-auto mb-16 reveal">
        <span class="text-brand dark:text-brand-light font-semibold text-sm tracking-widest uppercase mb-2 block">Our Experts</span>
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Bertemu Para Visioner</h2>
        <p class="text-gray-600 dark:text-gray-400">Orang-orang di balik teknologi yang mengubah cara Anda bekerja. Kami adalah gabungan dari desain, teknologi, dan strategi.</p>
      </div>

      <!-- Team Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        
        <!-- Team Card -->
        <NuxtLink 
          v-for="(member, index) in teamMembers" 
          :key="member.id"
          :to="`/team/${member.id}`"
          class="group bg-white dark:bg-dark-card rounded-3xl p-4 shadow-card hover:shadow-xl dark:shadow-none dark:border dark:border-gray-800 transition-all duration-300 hover:-translate-y-2 reveal cursor-pointer"
          :style="`transition-delay: ${index * 100}ms;`"
        >
          <div class="relative overflow-hidden rounded-2xl aspect-square mb-4">
            <img :src="member.image" :alt="member.name" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <div class="flex gap-3 text-white">
                <!-- Social Icons -->
                <a :href="member.social.twitter" class="hover:text-brand-light transition" @click.stop><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                <a :href="member.social.linkedin" class="hover:text-brand-light transition" @click.stop><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
              </div>
            </div>
          </div>
          <div class="text-center">
            <h3 class="text-lg font-bold text-gray-900 dark:text-gray-100">{{ member.name }}</h3>
            <p class="text-sm text-brand dark:text-brand-light font-medium mt-1">{{ member.role }}</p>
          </div>
        </NuxtLink>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { teamMembers } from '~/data/team';
</script>
