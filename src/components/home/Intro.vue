<template>
    <section class="intro">
        <div class="container">
            <h3 class="h-title box" ref="hTitle">Portfolio</h3>
            <h1 class="h-title text-large">
                <div>Thanawat</div>
                <div>Lorhana</div>
            </h1>
            <div class="text-bg">
                <div id="bg-txt1">Thanawat Thanawat</div>
                <div id="bg-txt2">Lorhana Lorhana</div>
                <div id="bg-txt3">FRONTEND FRONTEND</div>
                <div id="bg-txt4">HTMLEDITOR HTMLEDITOR</div>
            </div>
            <h2 class="h-title txt1">FRONT END</h2>
            <h2 class="h-title txt2">HTML EDITOR</h2>
        </div>
    </section>
</template>

<script>
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default {
    name: "Intro",
    props: {
        title: {
            type: String,
            default: "Welcome to My Portfolio"
        }
    },
    mounted() {
        gsap.to('.h-title', {
            x: 200,
            duration: 3,
            backgroundColor: "#abffad",
            repeat: true,
            ease: "power2.out"
        });
    }
}
</script>

<style lang="scss" scope>
.box {
    width: 100px;
    height: 100px;
    background: #4CAF50;
}
</style>