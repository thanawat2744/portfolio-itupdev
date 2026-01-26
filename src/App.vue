<template>
  <v-app>
    <Header />
    <router-view />
    <!-- <Footer /> -->
  </v-app>
</template>

<script setup>
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
</script>