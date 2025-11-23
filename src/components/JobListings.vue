<template>
    <!-- Browse Jobs -->
    <section class="bg-green-50 px-4 py-10">
      <div class="container-xl lg:container m-auto">
        <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
          Browse Jobs
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <job-listing v-for="job in jobs.slice(0, limit || jobs.length)" :job="job" :key="job.title"/>
        </div>
      </div>
    </section>
    <section v-if="showMoreBtn" class="m-auto max-w-lg my-10 px-6">
      <RouterLink
        to="/jobs"
        class="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
        >View All Jobs</RouterLink
      >
    </section>
</template>

<script setup>
    import jobData from "@/jobs.json";
    import { defineProps, ref } from "vue";
    import JobListing from "./JobListing.vue";
    import { RouterLink } from "vue-router";

    defineProps({
        limit:{
            type:Number,
            default: 10
        },
        showMoreBtn:{
            type: Boolean,
            default: true
        }
    });

    const jobs = ref(jobData);

</script>

<style lang="scss" scoped>

</style>
