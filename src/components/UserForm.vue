<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useUserStore } from "../store/userStore";
import type { CreateUserDTO, UpdateUserDTO } from "../types/User";
import { useRoute, useRouter, RouterLink } from "vue-router";

const store = useUserStore();
const route = useRoute();
const router = useRouter();

const form = ref<CreateUserDTO>({ name: "", email: "" });
const isEdit = !!route.params.id;

onMounted(async () => {
  if (isEdit) {
    const user = await store.getUser(route.params.id as string);
    form.value = { name: user.name, email: user.email };
  }
});

async function save() {
  if (isEdit) {
    await store.updateUser(
      route.params.id as string,
      form.value as UpdateUserDTO
    );
  } else {
    await store.createUser(form.value);
  }
  router.push("/");
}
</script>

<template>
  <div
    class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8"
  >
    <div class="sm:mx-auto sm:w-full sm:max-w-md">
      <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
        {{ isEdit ? "Edit User" : "Create New User" }}
      </h2>
      <p class="mt-2 text-center text-sm text-gray-600">
        {{
          isEdit ? "Update user information" : "Add a new user to the system"
        }}
      </p>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form @submit.prevent="save" class="space-y-6">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700">
              Name
            </label>
            <div class="mt-1">
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Enter full name"
              />
            </div>
          </div>

          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">
              Email
            </label>
            <div class="mt-1">
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Enter email address"
              />
            </div>
          </div>

          <div class="flex space-x-3">
            <button
              type="submit"
              class="flex-1 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
            >
              {{ isEdit ? "Update User" : "Create User" }}
            </button>
            <RouterLink
              to="/users"
              class="flex-1 flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
            >
              Cancel
            </RouterLink>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
