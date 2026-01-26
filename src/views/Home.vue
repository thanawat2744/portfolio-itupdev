<template>
    <section>
        <v-container>
            <v-btn color="light">Hello Vuetify 3</v-btn>
        </v-container>
        <Intro />
    </section>
</template>''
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