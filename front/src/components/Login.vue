<template>
  <section class="flex justify-center items-center h-screen">
    <div id="container" class="w-full m-10 md:w-100 lg:w-100">
      <h2 class="text-2xl font-bold text-center mb-6 lg:text-4xl">Login</h2>
      <!-- Email -->
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div class="form-group">
          <label for="email" class="block text-xl font-medium mb-1"
            >Email *</label
          >
          <input
            type="email"
            id="email"
            v-model="email"
            placeholder="Email"
            required
            class="w-full border px-3 py-2 text-xl rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <!-- Password -->
        <div class="form-group">
          <label for="password" class="block text-xl font-medium mb-1"
            >Password *</label
          >
          <input
            type="password"
            id="password"
            v-model="password"
            placeholder="Password"
            required
            class="w-full border px-3 py-2 text-xl rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <button
          type="submit"
          class="w-full border font-semibold text-white text-xl py-3 mt-8 rounded-lg bg-green-600 hover:bg-green-500 transition cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import Swal from "sweetalert2";
import { useRouter } from 'vue-router'
import axios from 'axios';

const router = useRouter()
const email = ref("");
const password = ref("");

// ValidateFucn
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
};

// loginBtn
const handleLogin = async () => {
  if (!validateEmail(email.value)) {
    Swal.fire({ icon: "error", title: "อีเมลไม่ถูกต้อง", confirmButtonColor: "#ef4444" });
    return;
  }
  if (!password.value) {
    Swal.fire({ icon: "error", title: "รหัสผ่านว่าง", confirmButtonColor: "#ef4444" });
    return;
  }

  try {
    const res = await axios.post('http://localhost:5000/api/login', {
      email: email.value,
      password: password.value,
    });

    localStorage.setItem('user', JSON.stringify(res.data.user));

    Swal.fire({
      icon: "success",
      title: "Login สำเร็จ",
      text: `เข้าสู่ระบบด้วย Email: ${email.value}`,
      confirmButtonColor: "#22c55e",
    }).then(() => router.push('/deposit'));

  } catch (err) {
    Swal.fire({
      icon: "error",
      title: err.response?.data?.message || "เกิดข้อผิดพลาด",
      confirmButtonColor: "#ef4444",
    });
  }
};
</script>

<style lang="scss" scoped></style>
