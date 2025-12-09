<template>
  <div class="min-h-screen bg-gray-50 font-sans text-gray-900">
    <nav class="bg-white border-b-4 border-black py-6 px-8 flex justify-between items-center sticky top-0 z-50">
      <div class="text-3xl font-black tracking-tighter uppercase">
        PANTONE <span class="text-gray-400">BEAUTY</span>
      </div>
      
      <div class="space-x-8 font-bold text-sm tracking-widest uppercase">
        <router-link to="/" class="hover:bg-black hover:text-white px-2 py-1 transition-colors">Home</router-link>
        <router-link to="/products" class="hover:bg-black hover:text-white px-2 py-1 transition-colors">Shop</router-link>
        <router-link to="/about" class="hover:bg-black hover:text-white px-2 py-1 transition-colors">About</router-link>
        <router-link to="/contact" class="hover:bg-black hover:text-white px-2 py-1 transition-colors">Contact</router-link>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto p-8">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <footer class="bg-black text-white text-center py-8 mt-12">
      <p class="text-xs tracking-widest">© 2024 PANTONE BEAUTY / COLOR OF THE YEAR</p>
    </footer>
  </div>
</template>

<style>
/* Simple Fade Transition */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>