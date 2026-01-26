<template>
    <div class="card">
        <img :src="project.image" />
        <h3>{{ project.title }}</h3>
        <p>{{ project.description }}</p>
        <small>{{ project.tech.join(', ') }}</small>
        <a :href="project.demo" target="_blank">Live Demo</a>
    </div>
</template>

<script>
export default {
    name: "ProjectCard",
    props: {
        project: {
            type: Object,
            required: true
        }
    }
}
</script>