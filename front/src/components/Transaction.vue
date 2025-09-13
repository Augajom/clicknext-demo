<template>
  <div>
    <Navbar />
    <section class="flex justify-center items-center h-screen">
      <div id="container" class="lg:ml-50 lg:mt-10">
        <div id="credit" class="text-center text-4xl font-semibold mb-10">
          <h1>ประวัติการฝากถอน</h1>
        </div>

        <div v-if="transactions.length === 0" class="text-center">
          <h2>ยังไม่มีรายการฝากถอน</h2>
        </div>

        <div v-else>
          <!-- Mobile 4 column -->
          <table class="border-collapse border text-center lg:hidden">
            <thead>
              <tr class="bg-gray-100">
                <th class="border px-2 py-2">Datetime</th>
                <th class="border px-2 py-2">Amount</th>
                <th class="border px-2 py-2">Status</th>
                <th class="border px-2 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tx in transactions" :key="tx.id">
                <td class="border px-2 py-2">{{ tx.datetime }}</td>
                <td class="border px-2 py-2">{{ formatAmount(tx.amount) }}</td>
                <td class="border px-2 py-2 font-bold">
                  <span
                    :class="
                      tx.status === 'ฝาก'
                        ? 'text-green-500'
                        : tx.status === 'ถอน'
                        ? 'text-red-500'
                        : ''
                    "
                  >
                    {{ tx.status }}
                  </span>
                </td>
                <td class="border px-2 py-2">
                  <button
                    v-if="tx.status === 'ฝาก'"
                    @click="editTransaction(tx)"
                    class="bg-yellow-500 text-white px-2 py-1 rounded w-full"
                  >
                    Edit
                  </button>
                  <button
                    v-else-if="tx.status === 'ถอน'"
                    @click="deleteTransaction(tx)"
                    class="bg-red-500 text-white px-2 py-1 rounded w-full"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Desktop 5 column -->
          <table class="hidden lg:block border-collapse border text-center">
            <thead>
              <tr class="bg-gray-100">
                <th class="border px-2 py-2">Datetime</th>
                <th class="border px-2 py-2">Amount</th>
                <th class="border px-2 py-2">Status</th>
                <th class="border px-2 py-2">Email</th>
                <th class="border px-2 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tx in transactions" :key="tx.id">
                <td class="border px-2 py-2">{{ tx.datetime }}</td>
                <td class="border px-2 py-2">{{ formatAmount(tx.amount) }}</td>
                <td class="border px-2 py-2 font-bold">
                  <span
                    :class="
                      tx.status === 'ฝาก'
                        ? 'text-green-500'
                        : tx.status === 'ถอน'
                        ? 'text-red-500'
                        : ''
                    "
                  >
                    {{ tx.status }}
                  </span>
                </td>
                <td class="border px-2 py-2">{{ userEmail }}</td>
                <td class="border px-2 py-2">
                  <button
                    v-if="tx.status === 'ฝาก'"
                    @click="editTransaction(tx)"
                    class="bg-yellow-500 text-white px-2 py-1 rounded w-full cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    v-else-if="tx.status === 'ถอน'"
                    @click="deleteTransaction(tx)"
                    class="bg-red-500 text-white px-2 py-1 rounded w-full cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <p class="mb-2 text-lg">
            แสดง 1 ถึง {{ transactions.length }} จาก
            {{ transactions.length }} รายการ
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import Swal from "sweetalert2";
import Navbar from "./Navbar.vue";

const transactions = ref([]);

// Email from localStorage
const user = JSON.parse(localStorage.getItem("user"));
const userEmail = user?.email || "N/A";
const userId = user.id;

const formatAmount = (amount) => {
  return Number(amount).toLocaleString();
};

const formatDatetime = (isoString) => {
  const dateObj = new Date(isoString);
  const day = String(dateObj.getDate()).padStart(2, "0");
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const year = dateObj.getFullYear();
  const hours = String(dateObj.getHours()).padStart(2, "0");
  const minutes = String(dateObj.getMinutes()).padStart(2, "0");
  const seconds = String(dateObj.getSeconds()).padStart(2, "0");
  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
};

const fetchTransactions = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/transaction", {
      params: { userId },
    });
    transactions.value = res.data.transactions.map((tx) => ({
      ...tx,
      status: tx.status === "Deposit" ? "ฝาก" : "ถอน",
      datetime: formatDatetime(tx.datetime),
    }));
  } catch (err) {
    console.error("Fetch transactions error:", err);
  }
};

onMounted(() => {
  fetchTransactions();
});

const editTransaction = (tx) => {
  editDeposit(tx);
};

const deleteTransaction = (tx) => {
  confirmDelete(tx);
};

// editDeposit
const editDeposit = async (tx) => {
  const { value: newAmount } = await Swal.fire({
    title: `แก้ไขจำนวนเงินฝาก`,
    html: `ของวันที่ ${tx.datetime} <br>จากอีเมล ${userEmail}`,
    input: "number",
    inputLabel: "จำนวนเงิน",
    inputValue: tx.amount,
    showCancelButton: true,
    confirmButtonText: "ยืนยัน",
    cancelButtonText: "ยกเลิก",
    confirmButtonColor: "#22c55e",
    cancelButtonColor: "#ef4444",

    preConfirm: (value) => {
      if (value === "" || value === null || isNaN(value)) {
        Swal.showValidationMessage("กรุณากรอกตัวเลข");
        return false;
      } else if (value < 1 || value > 100000) {
        Swal.showValidationMessage("กรอกได้ 1-100,000 บาทเท่านั้น");
        return false;
      }
      return Number(value);
    },
  });

  if (newAmount !== undefined) {
    try {
      await axios.put(`http://localhost:5000/api/transaction/${tx.id}`, {
        amount: newAmount,
      });

      // อัปเดตค่า
      tx.amount = newAmount;

      Swal.fire({
        icon: "success",
        title: "แก้ไขเรียบร้อย",
        text: `จำนวนเงินใหม่ ${tx.amount.toLocaleString()} บาท`,
        confirmButtonColor: "#22c55e",
      });
    } catch (err) {
      console.error("Edit transaction error:", err);
      Swal.fire({
        icon: "error",
        title: "แก้ไขไม่สำเร็จ",
        text: "เกิดข้อผิดพลาดในการอัปเดตข้อมูล",
        confirmButtonColor: "#ef4444",
      });
    }
  }
};

// confirmDelete
const confirmDelete = async (tx) => {
  const result = await Swal.fire({
    title: `ยืนยันการลบ`,
    html: `จำนวนเงิน ${tx.amount.toLocaleString()} บาท<br>ของวันที่ ${
      tx.datetime
    } <br>จากอีเมล ${userEmail}`,
    showCancelButton: true,
    confirmButtonText: "ยืนยัน",
    cancelButtonText: "ยกเลิก",
    confirmButtonColor: "#22c55e",
    cancelButtonColor: "#ef4444",
  });

  if (result.isConfirmed) {
    try {
      await axios.delete(`http://localhost:5000/api/transaction/${tx.id}`);

      // อัปเดตรายการ
      transactions.value = transactions.value.filter((t) => t.id !== tx.id);

      Swal.fire({
        icon: "success",
        title: "ลบสำเร็จ",
        html: `ลบจำนวนเงิน ${tx.amount.toLocaleString()} บาท <br>ของวันที่ ${
          tx.datetime
        } เรียบร้อยแล้ว`,
        confirmButtonColor: "#22c55e",
      });
    } catch (err) {
      console.error("Delete transaction error:", err);
      Swal.fire({
        icon: "error",
        title: "เกิดข้อผิดพลาด",
        text: "ไม่สามารถลบรายการได้",
      });
    }
  }
};
</script>

<style lang="scss" scoped>
</style>