<template>
  <div class="flex size-full items-center justify-center p-spacer">
    <div class="grid gap-y-spacer rounded-lg bg-surface p-spacer text-center text-on-surface shadow-lg">
      <h1 class="text-2xl text-brand-main">{{ $t('page-not-found') }}</h1>

      <p>{{ $t('page-not-found-reason') }}</p>

      <router-link class="text-brand-accent underline" to="/">{{ $t('back-to-home') }}</router-link>
    </div>
  </div>
</template>

<fluent locale="en">
page-not-found = Page not found
page-not-found-reason = The link may be broken, or the page may have been moved.
back-to-home = Back to home
</fluent>

<fluent locale="fil">
page-not-found = Hindi nahanap ang pahina
page-not-found-reason = Maaaring sira ang link o nailipat na ang pahina.
back-to-home = Bumalik sa home
</fluent>
