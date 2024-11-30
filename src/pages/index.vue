<script setup lang="ts">

</script>

<template>
  <div text-center>
    index
  </div>
</template>

<style lang="scss">
@use 'sass:map';

@forward '~/styles/_var' with (
  $test: 2
);

@use '~/styles/_var' as *;

// $test: map.get($colors, 'white');
/** Page */
@debug $test;
@debug $test2;

[text-center] {
  text-align: center;
}
</style>
