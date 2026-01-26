<template>
    <section>
        <h1>Projects</h1>
        <ProjectCard v-for="item in projects" :key="item.title" :project="item" />
    </section>
</template>

<script>
import { projects } from '../data/projects'
import ProjectCard from '../components/project/ProjectCard.vue'


export default {
    name: 'Projects',
    components: {
        ProjectCard
    },
    data() {
        return {
            projects
        }
    }
}
</script>