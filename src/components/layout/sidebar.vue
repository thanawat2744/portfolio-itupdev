<template>
    <div class="sidebar">
        <ul class="item-list">
            <li v-for="item in menuItems" :key="item">
                <router-link :to="item.path">{{ item.name }}</router-link>
            </li>
        </ul>
    </div>
</template>

<script>


export default {
    name: 'Sidebar',
    data() {
        return {
            menuItems: [
                { name: 'Home', path: '/' },
                { name: 'Projects', path: '/projects' },
                { name: 'About', path: '/about' }
            ]
        }
    }
}
</script>

<style lang="scss" scope>
.sidebar {
    position: fixed;
    top: 50%;
    left: 4vw;
    width: auto;
}

.item-list {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
        padding: 12.5px 0;
        transform: translateY(50%) rotate(-90deg);
        transform-origin: left center;

        a {
            text-decoration: none;
            color: var(--white);
            font-size: 10px;

            &:hover {
                text-decoration: underline;
            }
        }
    }
}
</style>