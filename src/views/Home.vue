<template>
    <div class="bg-black">
        <Sidebar />
        <section class="section-intro">
            <v-container>
                <Intro />
            </v-container>
        </section>
    </div>
</template>
<script>
import Intro from '@/components/home/Intro.vue'
import Sidebar from '@/components/layout/sidebar.vue'


export default {
    name: 'Projects',
    components: {
        Intro,
        Sidebar
    },
    data() {
        return {
        }
    }
}
</script>

<style lang="scss" scoped>
.section-intro {
    height: calc(100vh - 60px);
    display: flex;
    align-items: center;
}
</style>