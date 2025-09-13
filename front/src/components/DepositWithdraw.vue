<template>
  <div>
  <Navbar />
  <section class="flex justify-center items-center h-screen">
    <div id="container" class="lg:ml-50 lg:mt-10">
      <div id="credit" class="text-center text-4xl font-semibold mb-10">
        <h1 class="lg:hidden">จำนวนเงินคงเหลือ <br>{{ formatNumber(balance) }} บาท</h1>
        <h1 class="hidden lg:block">จำนวนเงินคงเหลือ {{ formatNumber(balance) }} บาท</h1>
      </div>

      <div id="input" class="mb-10 mx-10">
        <label for="number" class="block text-2xl font-medium mb-1"
          >จำนวนเงิน *</label
        >
        <input
          type="number"
          id="number"
          v-model="number"
          placeholder="กรอกจำนวนเงิน"
          @input="checkNumber"
          :class="[
            'w-full border px-3 py-4 text-xl rounded-lg focus:outline-none focus:ring-2',
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-400'
          ]"
        />
        <p v-if="error" class="text-red-500 mt-1 text-lg">{{ error }}</p>
      </div>

      <div id="btn" class="flex justify-center items-center gap-4">
        <button @click="confirmDeposit" :disabled="!isValid" class="border px-6 py-3 rounded-lg bg-green-500 text-white text-2xl disabled:opacity-50 cursor-pointer">ฝาก</button>
        <button @click="confirmWithdraw" :disabled="!isValid" class="border px-6 py-3 rounded-lg bg-red-500 text-white text-2xl disabled:opacity-50 cursor-pointer">ถอน</button>
      </div>
    </div>
  </section>
  </div>
</template>

<script setup>
import Navbar from "./Navbar.vue";
import { ref, onMounted } from "vue";
import Swal from "sweetalert2";
import axios from "axios";

const number = ref(0);
const error = ref("");
const isValid = ref(false);
const balance = ref(0);

// ดึง userId จาก localStorage
const user = JSON.parse(localStorage.getItem("user") || "{}");
const userId = user.id;

const formatNumber = (num) => {
  return Number(num).toLocaleString("th-TH");
};

const fetchBalance = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/deposit/balance", {
      params: { userId },
    });
    balance.value = res.data.balance;
  } catch (err) {
    console.error("Fetch balance error:", err);
  }
};

onMounted(() => {
  fetchBalance();
});

// checkNumber
const checkNumber = () => {
  if (number.value === "" || number.value === null || isNaN(number.value)) {
    error.value = "กรุณากรอกตัวเลข";
    isValid.value = false;
  } else if (number.value < 1 || number.value > 100000) {
    error.value = "กรอกได้ 1-100,000 บาทเท่านั้น";
    isValid.value = false;
  } else {
    error.value = "";
    isValid.value = true;
  }
};

// Deposit
const confirmDeposit = async () => {
  if (error.value) return;

  const result = await Swal.fire({
    title: 'ยืนยันการฝาก',
    text: `จำนวนเงิน ${number.value.toLocaleString()} บาท`,
    showCancelButton: true,
    confirmButtonText: "ยืนยัน",
    cancelButtonText: "ยกเลิก",
    confirmButtonColor: "#22c55e",
    cancelButtonColor: "#ef4444",
  });

  if (result.isConfirmed) {
    try {
      const res = await axios.post("http://localhost:5000/api/deposit/deposit", {
        userId,
        amount: number.value,
      });

      balance.value = res.data.balance; // อัปเดตยอดเงิน

      Swal.fire({
        icon: "success",
        title: "ฝากสำเร็จ",
        text: `ฝากเงิน ${number.value.toLocaleString()} บาทเรียบร้อยแล้ว`,
        confirmButtonColor: "#22c55e",
      });

      number.value = 0;
    } catch (err) {
      console.error("Deposit error:", err);
      Swal.fire({
        icon: "error",
        title: "ฝากไม่สำเร็จ",
        text: err.response?.data?.message || "เกิดข้อผิดพลาด",
      });
    }
  }
};


// Withdraw
const confirmWithdraw = async () => {
  if (error.value) return;

  const result = await Swal.fire({
    title: 'ยืนยันการถอน',
    text: `จำนวนเงิน ${number.value.toLocaleString()} บาท`,
    showCancelButton: true,
    confirmButtonText: "ยืนยัน",
    cancelButtonText: "ยกเลิก",
    confirmButtonColor: "#22c55e",
    cancelButtonColor: "#ef4444",
  });

  if (result.isConfirmed) {
    try {
      const res = await axios.post("http://localhost:5000/api/deposit/withdraw", {
        userId,
        amount: number.value,
      });

      balance.value = res.data.balance; // อัปเดตยอดเงิน

      Swal.fire({
        icon: "success",
        title: "ถอนสำเร็จ",
        text: `ถอนเงิน ${number.value.toLocaleString()} บาทเรียบร้อยแล้ว`,
        confirmButtonColor: "#22c55e",
      });

      number.value = 0;
    } catch (err) {
      console.error("Withdraw error:", err);
      Swal.fire({
        icon: "error",
        title: "ถอนไม่สำเร็จ",
        text: err.response?.data?.message || "เกิดข้อผิดพลาด",
      });
    }
  }
};

</script>

<style lang="scss" scoped>
</style>