<template>
  <section id="home" class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <!-- Grid Lines Background -->
    <div class="absolute inset-0 z-0 opacity-10 dark:opacity-5">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    </div>
    
    <!-- Background Blobs -->
    <div class="blob bg-purple-500 dark:bg-purple-900 w-96 h-96 rounded-full absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-0"></div>
    <div class="blob bg-blue-300 dark:bg-blue-900 w-[30rem] h-[30rem] rounded-full absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 delay-1000 z-0"></div>

    <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        <!-- Text Content -->
        <div class="text-center lg:text-left reveal">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-dark/30 border border-brand-100 dark:border-brand-dark text-brand dark:text-brand-light text-xs font-semibold mb-6 tracking-wide uppercase">
            <span class="w-2 h-2 rounded-full bg-brand dark:bg-brand-light animate-pulse"></span>
            V 2.0 Kini Tersedia
          </div>
          <h1 class="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white leading-[1.1] mb-6">
            Kelola Tugas dengan <br>
            <span class="gradient-text">Elegansi & Fokus.</span>
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
            Platform manajemen tugas yang dirancang untuk tim visioner. Sederhanakan alur kerja Anda dengan antarmuka yang bersih, intuitif, dan mewah.
          </p>
          
          <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a href="https://kms.jtifung.com" class="w-full sm:w-auto bg-brand hover:bg-brand-light text-white px-8 py-4 rounded-2xl font-semibold shadow-glow transition-all transform hover:-translate-y-1">
              Coba sekarang
            </a>
            <button class="w-full sm:w-auto bg-white dark:bg-transparent dark:text-white dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-semibold transition-all flex items-center justify-center gap-2 group">
              <svg class="w-5 h-5 text-gray-400 dark:text-gray-300 group-hover:text-brand transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Lihat Demo
            </button>
          </div>

          <div class="mt-10 flex items-center justify-center lg:justify-start gap-6 text-gray-400 dark:text-gray-500">
            <p class="text-sm font-medium">Dipercaya oleh:</p>
            <div class="flex gap-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <!-- Placeholder Logo Icons using text for simplicity/reliability -->
              <span class="font-bold text-gray-800 dark:text-gray-300 text-lg">Acme.</span>
              <span class="font-bold text-gray-800 dark:text-gray-300 text-lg">Global.</span>
              <span class="font-bold text-gray-800 dark:text-gray-300 text-lg">Stark.</span>
            </div>
          </div>
        </div>

        <!-- Premium Dashboard Mockup Visualization -->
        <div class="relative lg:h-[600px] flex items-center justify-center reveal delay-200">
          <!-- Decorative backdrops -->
          <div class="absolute w-[90%] h-[90%] bg-brand rounded-[40px] opacity-10 rotate-3 top-0 right-0"></div>
          
          <!-- Main Dashboard Card -->
          <div class="relative w-full max-w-lg bg-white dark:bg-dark-card rounded-[32px] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
            <!-- Sidebar & Topbar mockup -->
            <div class="flex h-[400px] md:h-[500px]">
              <!-- Sidebar -->
              <div class="w-20 bg-gray-50 dark:bg-gray-800/50 border-r border-gray-100 dark:border-gray-700 flex flex-col items-center py-6 gap-6">
                <div class="w-8 h-8 rounded-lg bg-brand text-white flex items-center justify-center font-bold">T</div>
                <div class="w-8 h-8 rounded-lg bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-gray-400"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg></div>
                <div class="w-8 h-8 rounded-lg text-gray-300 dark:text-gray-600"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div>
              </div>
              <!-- Content -->
              <div class="flex-1 p-6 md:p-8">
                <div class="flex justify-between items-center mb-8">
                  <div>
                    <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100">Project Alpha</h3>
                    <p class="text-xs text-gray-400 dark:text-gray-500">Update terakhir 2 jam lalu</p>
                  </div>
                  <div class="flex -space-x-2">
                    <div class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 border-2 border-white dark:border-gray-800"></div>
                    <div class="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-500 border-2 border-white dark:border-gray-800"></div>
                    <div class="w-8 h-8 rounded-full bg-brand text-white text-[10px] flex items-center justify-center border-2 border-white dark:border-gray-800 font-bold">+3</div>
                  </div>
                </div>

                <!-- Chart Mockup -->
                <div class="flex gap-4 mb-6">
                  <div class="w-2/3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4 h-32 relative overflow-hidden">
                    <div class="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">Progress Mingguan</div>
                    <div class="flex items-end gap-2 h-16 mt-2">
                      <div class="w-1/5 bg-brand/20 h-[40%] rounded-t-sm"></div>
                      <div class="w-1/5 bg-brand/40 h-[60%] rounded-t-sm"></div>
                      <div class="w-1/5 bg-brand/60 h-[80%] rounded-t-sm"></div>
                      <div class="w-1/5 bg-brand h-[50%] rounded-t-sm relative">
                        <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 dark:bg-white text-white dark:text-gray-900 text-[10px] px-2 py-1 rounded">50%</div>
                      </div>
                      <div class="w-1/5 bg-brand/30 h-[30%] rounded-t-sm"></div>
                    </div>
                  </div>
                  <div class="w-1/3 bg-brand text-white rounded-2xl p-4 flex flex-col justify-between shadow-lg shadow-brand/30">
                    <div class="text-xs opacity-80">Pending</div>
                    <div class="text-3xl font-bold">12</div>
                    <div class="w-full bg-white/20 h-1 rounded-full mt-2"><div class="w-2/3 bg-white h-full rounded-full"></div></div>
                  </div>
                </div>

                <!-- List Mockup -->
                <div class="space-y-3">
                  <div class="flex items-center p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-50 dark:border-gray-700 shadow-sm">
                    <div class="w-5 h-5 rounded-full border-2 border-gray-200 dark:border-gray-600 mr-3"></div>
                    <div class="flex-1 h-2 bg-gray-100 dark:bg-gray-700 rounded"></div>
                    <div class="w-12 h-2 bg-gray-100 dark:bg-gray-700 rounded ml-4"></div>
                  </div>
                  <div class="flex items-center p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-50 dark:border-gray-700 shadow-sm">
                    <div class="w-5 h-5 rounded-full border-2 border-brand flex items-center justify-center"><div class="w-2.5 h-2.5 bg-brand rounded-full"></div></div>
                    <div class="flex-1 h-2 bg-gray-100 dark:bg-gray-700 rounded"></div>
                    <div class="w-12 h-2 bg-gray-100 dark:bg-gray-700 rounded ml-4"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Floating Card Notification -->
          <div class="absolute bottom-10 -left-6 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-black/50 flex items-center gap-4 animate-bounce" style="animation-duration: 3s;">
            <div class="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <div>
              <p class="text-sm font-bold text-gray-800 dark:text-gray-100">Tugas Selesai</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">Design System v1.0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
