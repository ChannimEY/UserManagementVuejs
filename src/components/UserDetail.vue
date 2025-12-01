<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useUserStore } from "../store/userStore";
import { useRoute, RouterLink } from "vue-router";
import type { User } from "../types/User";

const store = useUserStore();
const route = useRoute();
const user = ref<User | null>(null);

onMounted(async () => {
  user.value = await store.getUser(route.params.id as string);
});
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="bg-white shadow-sm rounded-lg overflow-hidden">
        <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h3 class="text-lg leading-6 font-medium text-gray-900">
              User Details
            </h3>
            <RouterLink
              to="/users"
              class="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <svg
                class="-ml-1 mr-1 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                ></path>
              </svg>
              Back to Users
            </RouterLink>
          </div>
        </div>

        <div v-if="user" class="px-4 py-5 sm:p-6">
          <div class="flex items-center space-x-6 mb-6">
            <div v-if="user.avatar" class="flex-shrink-0">
              <img
                :src="user.avatar"
                :alt="user.name"
                class="w-24 h-24 rounded-full shadow-sm"
              />
            </div>
            <div v-else class="flex-shrink-0">
              <div
                class="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center shadow-sm"
              >
                <span class="text-2xl font-bold text-gray-600">{{
                  user.name.charAt(0).toUpperCase()
                }}</span>
              </div>
            </div>
            <div>
              <h1 class="text-2xl font-bold text-gray-900">{{ user.name }}</h1>
              <p v-if="user.email" class="text-gray-600">{{ user.email }}</p>
            </div>
          </div>

          <dl class="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div class="sm:col-span-1">
              <dt class="text-sm font-medium text-gray-500">Full Name</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ user.name }}</dd>
            </div>
            <div v-if="user.email" class="sm:col-span-1">
              <dt class="text-sm font-medium text-gray-500">Email Address</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ user.email }}</dd>
            </div>
            <div class="sm:col-span-1">
              <dt class="text-sm font-medium text-gray-500">User ID</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ user.id }}</dd>
            </div>
            <div class="sm:col-span-1">
              <dt class="text-sm font-medium text-gray-500">Created At</dt>
              <dd class="mt-1 text-sm text-gray-900">
                {{ new Date(user.createdAt).toLocaleDateString() }}
              </dd>
            </div>
          </dl>

          <div class="mt-8 flex space-x-3">
            <RouterLink
              :to="`/edit/${user.id}`"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Edit User
            </RouterLink>
          </div>
        </div>

        <div v-else class="px-4 py-5 sm:p-6 text-center">
          <div class="text-gray-500">Loading user details...</div>
        </div>
      </div>
    </div>
  </div>
</template>
