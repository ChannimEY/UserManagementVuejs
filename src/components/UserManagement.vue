<script setup lang="ts">
import UserList from "./UserList.vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">User Management</h1>
            <p class="mt-2 text-gray-600">Manage your users efficiently</p>
          </div>

        </div>
      </div>
      <UserList />
    </div>
  </div>
</template>
