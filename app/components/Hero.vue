<template>
  <section id="home" class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[url('/herro.jpg')] bg-cover bg-center bg-no-repeat transition-colors duration-300">
    <!-- Overlay for readability over image -->
    <div class="absolute inset-0 z-0 bg-white/60 dark:bg-[#050505]/80 backdrop-blur-[4px]"></div>
    
    <div class="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
      <div class="flex flex-col items-center text-center reveal">
        
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-gray-900 dark:text-white leading-[1.05] mb-6 max-w-4xl">
          Kelola pekerjaan <br class="hidden md:block">
          Anda <span class="gradient-text">seperti profesional</span>
        </h1>
        
        <p class="text-sm md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl leading-relaxed">
          Platform all-in-one untuk manajemen tugas, klien, dan proyek tanpa kekacauan. Dari konsep awal hingga eksekusi akhir, kami mendukung Anda.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <a href="https://kms.jtifung.com" class="w-full sm:w-auto bg-brand hover:bg-brand-light text-white px-8 py-4 rounded-full font-semibold shadow-glow transition-all transform hover:-translate-y-1">
            Coba gratis
          </a>
          <button class="w-full sm:w-auto text-gray-700 dark:text-gray-300 hover:text-brand dark:hover:text-brand-light font-semibold transition-all flex items-center justify-center gap-2 group">
            <div class="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center group-hover:border-brand dark:group-hover:border-brand-light transition-colors">
              <svg class="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            Lihat cara kerjanya
          </button>
        </div>

        <!-- Premium Dashboard Mockup Visualization -->
        <div class="relative w-full flex justify-center reveal delay-200">
          <!-- Main Dashboard Card -->
          <div class="relative w-full bg-white/80 backdrop-blur-md dark:bg-[#0c0c0e]/90 rounded-[32px] md:rounded-[40px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-card-dark border border-white/50 dark:border-dark-border overflow-hidden p-3 md:p-6">
            <div class="bg-gray-50 dark:bg-dark-card rounded-2xl md:rounded-3xl border border-gray-100 dark:border-dark-border overflow-hidden flex flex-col h-[400px] md:h-[500px]">
              
              <!-- Topbar mockup -->
              <div class="h-16 border-b border-gray-100 dark:border-dark-border flex items-center justify-between px-6 bg-white dark:bg-[#0A0A0C]">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 rounded bg-brand flex items-center justify-center text-white text-xs font-bold font-display">T</div>
                  <span class="font-bold text-sm dark:text-white">Taskify</span>
                </div>
                <div class="flex-1 max-w-md mx-8 hidden md:block">
                  <div class="h-9 bg-gray-50 dark:bg-dark-card rounded-full border border-gray-100 dark:border-dark-border flex items-center px-4">
                    <svg class="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <span class="text-xs text-gray-400 ml-2">Search...</span>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center"><svg class="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg></div>
                  <div class="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center text-xs font-bold">AL</div>
                </div>
              </div>

              <div class="flex flex-1 overflow-hidden">
                <!-- Sidebar -->
                <div class="w-48 hidden md:flex flex-col gap-2 p-4 border-r border-gray-100 dark:border-dark-border bg-white dark:bg-[#0A0A0C]">
                  <div class="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Menu</div>
                  <div class="flex items-center gap-3 px-3 py-2 bg-brand/10 dark:bg-brand/20 text-brand dark:text-brand-light rounded-lg text-sm font-medium"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> Home</div>
                  <div class="flex items-center gap-3 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-sm font-medium"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg> Clients</div>
                  <div class="flex items-center gap-3 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-sm font-medium"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg> Projects</div>
                </div>
                
                <!-- Content -->
                <div class="flex-1 p-6 md:p-8 bg-gray-50 dark:bg-[#0c0c0e]">
                  <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-6">Overview</h3>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div class="bg-white dark:bg-dark-card p-4 rounded-2xl border border-gray-100 dark:border-dark-border shadow-sm">
                      <div class="text-xs text-gray-500 mb-1">Total Projects</div>
                      <div class="text-2xl font-bold dark:text-white">455</div>
                    </div>
                    <div class="bg-white dark:bg-dark-card p-4 rounded-2xl border border-gray-100 dark:border-dark-border shadow-sm">
                      <div class="text-xs text-gray-500 mb-1">Active Projects</div>
                      <div class="text-2xl font-bold dark:text-white">55</div>
                    </div>
                    <div class="bg-white dark:bg-dark-card p-4 rounded-2xl border border-gray-100 dark:border-dark-border shadow-sm hidden md:block">
                      <div class="text-xs text-gray-500 mb-1">Completed</div>
                      <div class="text-2xl font-bold dark:text-white">400</div>
                    </div>
                    <div class="bg-brand text-white p-4 rounded-2xl shadow-glow hidden md:block">
                      <div class="text-xs opacity-80 mb-1">Total Hours</div>
                      <div class="text-2xl font-bold">600hrs</div>
                    </div>
                  </div>

                  <div class="bg-white dark:bg-dark-card p-5 rounded-2xl border border-gray-100 dark:border-dark-border shadow-sm h-48">
                    <div class="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-4">Earnings Over Time</div>
                    <div class="flex items-end gap-2 h-24">
                      <div class="w-1/6 bg-gray-200 dark:bg-gray-700 h-[40%] rounded-t-md"></div>
                      <div class="w-1/6 bg-gray-200 dark:bg-gray-700 h-[60%] rounded-t-md"></div>
                      <div class="w-1/6 bg-gray-200 dark:bg-gray-700 h-[80%] rounded-t-md"></div>
                      <div class="w-1/6 bg-brand h-[100%] rounded-t-md"></div>
                      <div class="w-1/6 bg-gray-200 dark:bg-gray-700 h-[50%] rounded-t-md"></div>
                      <div class="w-1/6 bg-gray-200 dark:bg-gray-700 h-[30%] rounded-t-md"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Gradient Fade Out at Bottom -->
    <div class="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white dark:from-dark-bg to-transparent z-20"></div>
  </section>
</template>

<script setup lang="ts">
</script>
