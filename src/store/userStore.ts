import { defineStore } from "pinia";
import { userApi } from "../services/api";
import type { User, CreateUserDTO, UpdateUserDTO } from "../types/User";


export const useUserStore = defineStore("users", {
state: () => ({
users: [] as User[],
loading: false,
currentUser: null as User | null,
searchQuery: "",
currentPage: 1,
pageSize: 10,
totalUsers: 0,
}),


actions: {
async fetchUsers(page = 1, search = "") {
this.loading = true;
this.currentPage = page;
this.searchQuery = search;

const params: any = { page, limit: this.pageSize };
if (search) {
params.search = search;
}

const res = await userApi.list(params);
this.users = res.data;
this.loading = false;

// MockAPI might not return total count, so we'll estimate
this.totalUsers = Math.max(this.users.length * page, this.users.length);
},

async getUser(id: string) {
this.loading = true;
const res = await userApi.get(id);
this.currentUser = res.data;
this.loading = false;
return res.data;
},

async createUser(userData: CreateUserDTO) {
this.loading = true;
const res = await userApi.create(userData);
this.loading = false;
// Refresh the list to get updated data
await this.fetchUsers(this.currentPage, this.searchQuery);
return res.data;
},

async updateUser(id: string, userData: UpdateUserDTO) {
this.loading = true;
const res = await userApi.update(id, userData);
this.loading = false;
// Refresh the list to get updated data
await this.fetchUsers(this.currentPage, this.searchQuery);
return res.data;
},

async deleteUser(id: string) {
this.loading = true;
await userApi.delete(id);
this.loading = false;
// Refresh the list to get updated data
await this.fetchUsers(this.currentPage, this.searchQuery);
}
}
});