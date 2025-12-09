<template>
  <div class="flex flex-col gap-12">
    <section class="bg-white p-4 shadow-xl max-w-4xl mx-auto w-full aspect-video flex flex-col relative">
      <div class="flex-grow bg-[#FFBE98] flex items-center justify-center relative overflow-hidden">
        <h1 class="text-9xl text-white font-black opacity-50 mix-blend-overlay">PEACH</h1>
      </div>
      
      <div class="h-1/3 pt-6 px-2">
        <h2 class="text-5xl font-black uppercase">Peach Fuzz</h2>
        <div class="flex justify-between items-end mt-2">
          <p class="text-gray-500 font-bold tracking-widest">13-1023 TCX</p>
          <router-link to="/products" class="bg-black text-white px-8 py-3 font-bold uppercase hover:bg-gray-800">
            Shop The Collection
          </router-link>
        </div>
      </div>
    </section>

    <div class="text-center max-w-2xl mx-auto mt-8">
      <h3 class="text-2xl font-bold mb-4">Color is Life.</h3>
      <p class="text-gray-600">We translate the world's trending colors into high-pigment cosmetics. Wear the code.</p>
    </div>
  </div>
</template>