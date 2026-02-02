<script setup lang="ts">
import { initMap } from '@/map'

const mapRef = useTemplateRef('mapRef')

onMounted(() => {
  initMap(mapRef.value!)
})
</script>

<template>
  <div class="map" ref="mapRef"></div>
  aaa
</template>

<style scoped>
.map {
  position: fixed;
  inset: 0;
}
</style>
