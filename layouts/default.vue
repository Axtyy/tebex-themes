<template>
    <div class="layout">
        <Header />

        <main class="layout__main">
            <slot />
        </main>

        <Footer />

        <CartSidebar />
        <PackageModal />
        <LoginModal />
    </div>
</template>

<style lang="scss" scoped>
.layout {
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 100vh;

    &__main {
        flex: 1;
        width: 100%;
    }
}
</style>
