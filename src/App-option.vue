<script >
  export default {
    data(){
      return {
        name: "Barik",
        status: false,
        tasks: ["Task A", "Task B", "Task C"],
        gLink: 'http://google.com',
        count: 0,
      }
    },
    methods: {
      incrementCount () {
        this.count++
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
