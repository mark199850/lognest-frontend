<script setup lang="ts">
import { onMounted, ref, provide, computed } from "vue";
import useUserState from "../store/user";
import Card from "../components/card.vue";

import { use } from "echarts/core";
import { CanvasRenderer, SVGRenderer } from "echarts/renderers";
import { BarChart } from "echarts/charts";
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
} from "echarts/components";
import VChart, { THEME_KEY } from "vue-echarts";
import { useTheme } from "vuetify";
import { useRouter } from "vue-router";

const router = useRouter();
const userName = ref("");
const user = useUserState();
const theme = useTheme();
const useCurrentTheme = computed(() => {
  return theme.global.name.value == "oledCustom"
    ? "dark"
    : theme.global.name.value == "darkCustom"
    ? "dark"
    : theme.global.name.value == "lightCustom"
    ? "light"
    : "light";
});
function navigate(page: string) {
  router.push(page);
}
onMounted(() => {
  userName.value = user.user.email;
});

const monthlyIncomeDummyData = [1135, 1310, 1034, 1135, 1348];
const weeklyWorkingHoursDummyData = [8, 10, 6, 8, 8, 0, 0];

const chartYAxisOffset = computed(() => {
  let largestNumber = monthlyIncomeDummyData.sort((a, b) => a - b)[
    monthlyIncomeDummyData.length - 1
  ];
  let offset: string = `${(
    largestNumber.toString().length * 9.5
  ).toString()}px`;
  return offset;
});

provide(THEME_KEY, useCurrentTheme);

use([
  CanvasRenderer,
  BarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
]);

const monthlyIncomeOption = ref({
  backgroundColor: "transparent",
  grid: {
    left: chartYAxisOffset,
  },
  title: {
    text: "Monthly Income",
    left: "center",
  },
  tooltip: {
    trigger: "item",
    formatter: "{a} <br/>{b} : ${c}",
  },
  xAxis: {
    type: "category",
    position: "bottom",
    data: ["Jan", "Feb", "Mar", "Apr", "May"],
  },
  yAxis: {},
  series: [
    {
      name: "Monthly Income",
      type: "bar",
      data: monthlyIncomeDummyData,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 5,
          shadowOffsetY: 0,
          shadowColor: "rgba(0, 0, 0, 0.5)",
        },
      },
    },
  ],
});

const weeklyWorkingHours = ref({
  backgroundColor: "transparent",
  grid: {
    left: chartYAxisOffset,
  },
  title: {
    text: "Weekly working hours",
    left: "center",
  },
  tooltip: {
    trigger: "item",
    formatter: "{a} <br/>{b} : ${c}",
  },
  xAxis: {
    type: "category",
    position: "bottom",
    data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  yAxis: {},
  series: [
    {
      name: "Weekly working hours",
      type: "bar",
      data: weeklyWorkingHoursDummyData,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 5,
          shadowOffsetY: 0,
          shadowColor: "rgba(0, 0, 0, 0.5)",
        },
      },
    },
  ],
});
</script>

<template>
  <Card elevation="5" class="rounded-xl">
    <v-chart class="chart" :option="monthlyIncomeOption" autoresize />
  </Card>
  <Card elevation="5" class="rounded-xl">
    <v-chart class="chart" :option="weeklyWorkingHours" autoresize />
  </Card>
  <Card elevation="5" class="rounded-xl" @click="navigate('./clients')">
    <h2>clients: 10 (2 active)</h2>
  </Card>
</template>

<style scoped>
.chart {
  height: 300px;
  padding: 0px;
  margin: 0px;
}
</style>
