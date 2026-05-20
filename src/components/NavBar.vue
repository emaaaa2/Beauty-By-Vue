<template>
    <nav class="relative bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 shadow-lg border-b border-pink-100">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="relative flex h-16 items-center justify-between">
                <!-- Mobile menu button -->
                <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
                    <button 
                        type="button" 
                        @click="toggleMobileMenu"
                        class="relative inline-flex items-center justify-center rounded-lg p-2 text-pink-600 hover:bg-pink-100 hover:text-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200"
                        aria-label="Toggle menu"
                        :aria-expanded="mobileMenuOpen"
                    >
                        <span class="sr-only">Open main menu</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
                            aria-hidden="true" class="size-6 transition-transform duration-200"
                            :class="{ 'rotate-90': mobileMenuOpen }">
                            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" stroke-linecap="round"
                                stroke-linejoin="round" v-show="!mobileMenuOpen" />
                            <path d="M6 18 18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" v-show="mobileMenuOpen" />
                        </svg>
                    </button>
                </div>

                <!-- Logo and desktop navigation -->
                <div class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                    <div class="flex shrink-0 items-center space-x-3">
                        <!-- Beauty-themed logo -->
                        <div class="relative">
                            <div class="absolute -inset-1 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full blur opacity-70"></div>
                            <div class="relative bg-white rounded-full p-1.5 shadow-lg">
                                <svg class="h-8 w-8 text-pink-500" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 13c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z"/>
                                </svg>
                            </div>
                        </div>
                        <!-- Brand name -->
                        <div class="flex flex-col">
                            <span class="text-xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                                Glow Beauty
                            </span>
                            <span class="text-xs text-pink-400 -mt-1">Your Beauty Journey</span>
                        </div>
                    </div>
                    <div class="hidden sm:ml-8 sm:block">
                        <div class="flex space-x-1">
                            <router-link 
                                v-for="item in navItems" 
                                :key="item.path"
                                :to="item.path" 
                                custom
                                v-slot="{ isActive, navigate }"
                            >
                                <button 
                                    @click="navigate"
                                    @keyup.enter="navigate"
                                    class="relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                                        focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-pink-50"
                                    :class="[
                                        isActive 
                                            ? 'bg-pink-500 text-white shadow-md' 
                                            : 'text-pink-700 hover:bg-pink-100 hover:text-pink-800'
                                    ]"
                                    :aria-current="isActive ? 'page' : undefined"
                                >
                                    {{ item.name }}
                                    <span v-if="isActive" 
                                        class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-pink-400 rounded-full 
                                            sm:hidden lg:block"
                                    ></span>
                                </button>
                            </router-link>
                        </div>
                    </div>
                </div>

                <!-- Right section - shopping cart / user menu -->
                <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0 space-x-3">
                    <!-- Shopping cart icon -->
                    <button 
                        class="relative rounded-full bg-white p-2 text-pink-600 hover:text-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 shadow-sm hover:shadow-md"
                        aria-label="Shopping cart"
                    >
                        <span class="sr-only">View cart</span>
                        <svg class="size-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" 
                                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                        </svg>
                        <span class="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-pink-500 text-white text-xs flex items-center justify-center">
                            0
                        </span>
                    </button>

                    <!-- User icon -->
                    <button 
                        class="relative rounded-full bg-white p-2 text-pink-600 hover:text-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all duration-200 shadow-sm hover:shadow-md"
                        aria-label="User menu"
                    >
                        <span class="sr-only">User menu</span>
                        <svg class="size-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" 
                                d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile menu panel -->
        <Transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
        >
            <div v-if="mobileMenuOpen" 
                id="mobile-menu" 
                class="sm:hidden absolute top-16 inset-x-0 z-50 bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 shadow-xl rounded-b-2xl border-b border-pink-100"
            >
                <div class="space-y-1 px-2 pb-3 pt-2">
                    <router-link 
                        v-for="item in navItems"
                        :key="item.path"
                        :to="item.path"
                        @click="mobileMenuOpen = false"
                        class="block rounded-lg px-3 py-2 text-base font-medium transition-all duration-200"
                        :class="[$route.path === item.path ? 'bg-pink-500 text-white shadow-md' : 'text-pink-700 hover:bg-pink-100 hover:text-pink-800']"
                    >
                        {{ item.name }}
                    </router-link>
                </div>
            </div>
        </Transition>
    </nav>
</template>

<script>
export default {
    name: "NavBar",
    data() {
        return {
            mobileMenuOpen: false,
            navItems: [
                { name: "Home", path: "/" },
                { name: "Products", path: "/products" },
                { name: "Add Product", path: "/addProduct" }
            ]
        }
    },
    methods: {
        toggleMobileMenu() {
            this.mobileMenuOpen = !this.mobileMenuOpen;
        },
        handleResize() {
            if (window.innerWidth >= 640 && this.mobileMenuOpen) {
                this.mobileMenuOpen = false;
            }
        }
    },
    mounted() {
        window.addEventListener('resize', this.handleResize);
    },
    beforeUnmount() {
        window.removeEventListener('resize', this.handleResize);
    }
}
</script>

<style scoped>
@reference "tailwindcss";
</style>