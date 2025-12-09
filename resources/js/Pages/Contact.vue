<template>
  <div class="max-w-xl mx-auto">
    <h1 class="text-4xl font-black mb-8 uppercase text-center">Get in Touch</h1>
    
    <form class="bg-white p-8 shadow-xl border-t-8 border-black">
      <div class="space-y-6">
        <div>
          <label class="block text-xs font-bold uppercase tracking-widest mb-2">Name</label>
          <input type="text" class="w-full bg-gray-100 border-b-2 border-gray-300 p-3 focus:outline-none focus:border-black transition-colors" placeholder="Jane Doe">
        </div>
        
        <div>
          <label class="block text-xs font-bold uppercase tracking-widest mb-2">Email</label>
          <input type="email" class="w-full bg-gray-100 border-b-2 border-gray-300 p-3 focus:outline-none focus:border-black transition-colors" placeholder="jane@example.com">
        </div>
        
        <div>
          <label class="block text-xs font-bold uppercase tracking-widest mb-2">Message</label>
          <textarea rows="4" class="w-full bg-gray-100 border-b-2 border-gray-300 p-3 focus:outline-none focus:border-black transition-colors"></textarea>
        </div>

        <button class="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">
          Send Message
        </button>
      </div>
    </form>
  </div>
</template>