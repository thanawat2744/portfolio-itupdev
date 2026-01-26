<template>
    <header class="bg-black">
        <v-container>
            <v-row class="justify-space-between align-center">
                <v-col cols="auto">
                    <v-row class="align-center" no-gutters>
                        <v-col cols="auto">
                            <div class="text">
                                <a class="link" href="mailto:thanawat2744@gmail.com">THANAWAT2744@GMAIL.COM</a>
                            </div>
                        </v-col>
                        <v-col cols="auto" class="d-flex align-center px-1">
                            <div class="dot dot-small"></div>
                        </v-col>
                        <v-col cols="auto">
                            <div class="text">
                                TEL. <a class="link" href="tel:+0929616639">092-9616639</a>
                            </div>
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="auto">
                    <v-btn class="btn-menu" color="white" variant="text">MENU <v-icon class="icon-bar"></v-icon></v-btn>
                    <!-- <button class="button" role="button">MENU</button> -->
                </v-col>
            </v-row>
        </v-container>
        <!-- <nav>
            <router-link to="/">Home</router-link>
            <router-link to="/projects">Projects</router-link>
            <router-link to="/about">About</router-link>
        </nav> -->
    </header>
</template>

<style lang="scss" scoped>
header {
    .text {
        font-size: 13px;
        color: var(--white);
        line-height: 1em;

        .link {
            color: var(--white);
            display: inline-block;
            text-decoration: none;
        }
    }
}

.btn-menu {
    font-size: 16px;
    .icon-bar {
        position: relative;
        margin-left: 3px;
        &:before,
        &:after {
            content: '';
            position: absolute;
            width: 100%;
            height: 2px;
            background-color: currentColor;
            left: 0;
            transition: all .3s;
        }
        &:before {
            top: 25%;
        }
        &:after {
            width: 50%;
            bottom: 30%;
        }
    }
}

.button {
    all: unset;
    width: 100px;
    height: 30px;
    font-size: 16px;
    background: transparent;
    border: none;
    position: relative;
    color: #f0f0f0;
    cursor: pointer;
    z-index: 1;
    padding: 10px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    &::after,
    &::before {
        content: '';
        position: absolute;
        bottom: 0;
        right: 0;
        z-index: -99999;
        transition: all .4s;
    }
    &::before {
        transform: translate(0%, 0%);
        width: 100%;
        height: 100%;
        background: #28282d;
        border-radius: 10px;
    }
    
    &::after {
        transform: translate(10px, 10px);
        width: 35px;
        height: 35px;
        background: #ffffff15;
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
        border-radius: 50px;
    }
    
    &:hover::before {
        transform: translate(5%, 20%);
        width: 110%;
        height: 110%;
    }
    
    &:hover::after {
        border-radius: 10px;
        transform: translate(0, 0);
        width: 100%;
        height: 100%;
    }
    
    &:active::after {
        transition: 0s;
        transform: translate(0, 5%);
    }
}


</style>