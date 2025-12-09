<template>
  <div>
    <h1 class="text-4xl font-black mb-12 uppercase tracking-tighter">The Palette</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      
      <div v-for="product in products" :key="product.id" class="group cursor-pointer">
        <div class="bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 aspect-[3/4] flex flex-col p-3">
          
          <div class="h-[75%] w-full relative" :style="{ backgroundColor: product.hex }">
             <div class="absolute inset-0 bg-white opacity-10 mix-blend-overlay"></div>
          </div>

          <div class="h-[25%] flex flex-col justify-end pb-2 pl-1">
            <h3 class="text-2xl font-black leading-none uppercase">{{ product.name }}</h3>
            <div class="flex justify-between items-end mt-1">
               <span class="text-sm font-bold text-gray-400">{{ product.code }}</span>
               <span class="font-bold text-black">${{ product.price }}</span>
            </div>
          </div>
        </div>
        
        <button class="w-full mt-4 border-2 border-black py-2 font-bold uppercase hover:bg-black hover:text-white transition-colors">
          Add to Cart
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Mock Data - In a real app, fetch this from your Laravel API
const products = ref([
    { id: 1, name: 'Classic Blue', code: '19-4052', price: 24, hex: '#0F4C81' },
    { id: 2, name: 'Living Coral', code: '16-1546', price: 28, hex: '#FF6F61' },
    { id: 3, name: 'Ultra Violet', code: '18-3838', price: 32, hex: '#5F4B8B' },
    { id: 4, name: 'Greenery', code: '15-0343', price: 22, hex: '#88B04B' },
    { id: 5, name: 'Rose Quartz', code: '13-1520', price: 26, hex: '#F7CAC9' },
    { id: 6, name: 'Serenity', code: '15-3919', price: 26, hex: '#92A8D1' },
]);
</script>