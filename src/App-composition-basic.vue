<script setup>
import {onMounted, ref} from 'vue';
import axios from 'axios';
  const name = "Barik";
  const link = "https://google.com";
  const tasks = ref(["Task A", "Task B", "Task C"]);
  const newTask = ref("");
  const count = ref(0);
  const status = false;

  function incrementCount()  {
    count.value++
  }

  function addTask() {
    if(newTask.value.trim() !== '') {
      tasks.value.push(newTask.value);
      newTask.value = '';
    }
  }

  function deleteTask(index) {
    if(index > tasks.value.length || index < 0)
      return;
    tasks.value.splice(index, 1);
  }

  onMounted(function () {
    axios.get('https://jsonplaceholder.typicode.com/todos/')
    .then(function(response){
      const data = response.data;
      tasks.value = data.map((task) => task.title);
    })
    .catch(function(error) {
      console.log(error);
    })
  })

</script>

<template>
  <h1> Hello {{ name }}</h1>
  <h1 v-if="status"> User is active</h1>
  <h1 v-else> User is inactive</h1>

  <ul>
    <li v-for="(task, index) in tasks" :key="task"> 
      <span>{{ task }}</span>
      <button @click="deleteTask(index)">Delete</button>
    </li>
  </ul>
  <a v-bind:href="link"> Google</a>

  <button v-on:click="incrementCount"> {{ count }}</button>

  <br>
  <form @submit.prevent="addTask">
    <label for="newTask">Add Task</label>
    <input type="text" id="newTask" v-model="newTask"/>
    <button type="submit">Submit</button>
  </form>
</template>

<style scoped>

</style> 
