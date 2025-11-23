<script >
import {ref} from 'vue';

  export default {
    setup(){
      const name = "Barik";
      const link = "https://google.com";
      const tasks = ["Task A", "Task B", "Task C"];
      const count = ref(0);
      const status = false;

      function incrementCount()  {
        count.value++
      }
      return {
        name,
        link,
        tasks,
        count,
        status,
        incrementCount
      }
    }
  }
</script>

<template>
  <h1> Hello {{ name }}</h1>
  <h1 v-if="status"> User is active</h1>
  <h1 v-else> User is inactive</h1>

  <ul>
    <li v-for="task in tasks" :key="task"> {{ task }}</li>
  </ul>
  <a v-bind:href="link"> Google</a>

  <button v-on:click="incrementCount"> {{ count }}</button>
</template>

<style scoped>

</style> 
