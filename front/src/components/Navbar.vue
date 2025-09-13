<template>
  <div>
  <nav>
    <div id="mobile-menu" class="bg-white shadow-lg fixed w-full z-50">
      <div class="max-w-[94%] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16 items-center">

          <!-- Hamburger menu -->
          <button @click="open = true" class="lg:hidden flex items-center">
            <svg
              class="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div class="text-xl font-bold flex-1 text-center lg:text-left">
            Clicknext
          </div>

          <button
            @click="logout"
            class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      <!-- Slide menu -->
      <transition name="slide">
        <div v-if="open" class="fixed inset-0 z-40 flex">
          <!-- overlay -->
          <div
            class="fixed inset-0"
            @click="open = false"
          ></div>

          <!-- menu -->
          <div
            class="relative bg-white w-64 h-full shadow-xl flex flex-col justify-between p-4"
          >
            <!-- Menu items -->
            <div>
              <h3 class="text-xl text-center font-bold mb-4">Clicknext</h3>
              <hr class="my-4" />
              <ul class="space-y-2 text-center">
                <li>
                  <router-link
                    @click="open = false"
                    to="/deposit"
                    :class="[
                      'block px-3 py-2 rounded text-xl hover:bg-gray-200',
                      route.path === '/deposit'
                        ? 'bg-gray-500 font-semibold text-white'
                        : '',
                    ]"
                  >
                    Deposit/Withdraw
                  </router-link>
                </li>
                <li>
                  <router-link
                    @click="open = false"
                    to="/transaction"
                    :class="[
                      'block px-3 py-2 rounded text-xl hover:bg-gray-200',
                      route.path === '/transaction'
                        ? 'bg-gray-500 font-semibold text-white'
                        : '',
                    ]"
                  >
                    Transaction
                  </router-link>
                </li>
              </ul>
            </div>

            <button
              @click="open = false"
              class="w-full bg-gray-300 py-2 rounded hover:bg-gray-400 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </transition>
    </div>

    <!-- Desktop Menu -->
    <div
      class="hidden lg:flex fixed top-16 left-0 w-64 h-full bg-white shadow-md flex-col p-4"
    >
      <ul class="space-y-2">
        <li>
          <router-link
            to="/deposit"
            :class="[
              'block px-3 py-2 rounded hover:bg-gray-200',
              route.path === '/deposit'
                ? 'bg-gray-500 font-semibold text-white'
                : '',
            ]"
            >Deposit/Withdraw</router-link
          >
        </li>
        <li>
          <router-link
            to="/transaction"
            :class="[
              'block px-3 py-2 rounded hover:bg-gray-200',
              route.path === '/transaction'
                ? 'bg-gray-500 font-semibold text-white'
                : '',
            ]"
            >Transaction</router-link
          >
        </li>
      </ul>
    </div>
  </nav>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import Swal from "sweetalert2";

const open = ref(false);
const router = useRouter();
const route = useRoute();

const logout = () => {
  Swal.fire({
    title: "ออกจากระบบ",
    text: "คุณต้องการออกจากระบบหรือไม่?",
    showCancelButton: true,
    confirmButtonColor: "#22c55e",
    cancelButtonColor: "#ef4444",
    confirmButtonText: "ยืนยัน",
    cancelButtonText: "ยกเลิก"
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("user");
      router.push("/");
    }
  });
};

</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from {
  transform: translateX(-100%);
}

.slide-enter-to {
  transform: translateX(0%);
}

.slide-leave-from {
  transform: translateX(0%);
}

.slide-leave-to {
  transform: translateX(-100%);
}
</style>
