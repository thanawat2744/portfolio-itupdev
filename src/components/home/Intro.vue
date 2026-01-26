<template>
    <section class="intro">
        <v-container>
            <v-row>
                <v-col cols="11" offset="1">
                    <div class="box-text h-title">portfolio</div>
                    <div class="box-text">
                        <div class="txt">THANAWAT</div>
                        <div class="txt">LORHANA</div>
                    </div>
                    <div class="box-text">
                        <div class="txt txt-sub">FRONT-END</div>
                        <div class="d-flex align-center px-7">
                            <v-divider class="opacity-100 rounded" :thickness="3" color="orange" vertical style="height: 34px;"></v-divider>
                        </div>
                        <div class="txt txt-sub">HTML EDITOR</div>
                    </div>
                </v-col>
            </v-row>
        </v-container>
    </section>
</template>

<script>
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default {
    name: "Intro",
    props: {
    },
    mounted() {
        // gsap.to('.h-title', {
        //     x: 200,
        //     duration: 3,
        //     backgroundColor: "#abffad",
        //     repeat: true,
        //     ease: "power2.out"
        // });
    }
}
</script>

<style lang="scss" scope>
.box-text {
    font-size: 64px;
    line-height: 1.1em;
    display: flex;
    align-items: center;
    text-transform: uppercase;
    & + .box-text {
        margin-top: 39px;
    }
}
</style>