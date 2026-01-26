<template>
    <section>
        <v-container>
            <v-btn variant="outlined">
                Button
            </v-btn>
        </v-container>
        <Intro />
    </section>
</template>
<script>
import Intro from '@/components/home/Intro.vue'


export default {
    name: 'Projects',
    components: {
        Intro
    },
    data() {
        return {
        }
    }
}
</script>