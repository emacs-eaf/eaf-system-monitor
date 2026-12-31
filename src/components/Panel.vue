<template>
  <div
    class="panel"
    :style="{ 'background': backgroundColor }">

    <div :style="{ 'color': foregroundColor }">
      <ve-progress
        class="memory-info"
        :progress="info.memory.percent"
        :dot="memoryDotClass"
        id="timer-example"
        line="butt"
        :color="emptyColor"
        :empty-color="foregroundColor"
        :emptyColorFill="emptyColorFill"
        thickness="46"
        emptyThickness="8"
        :size="180"
        dash="strict 60 0.8"
        lineMode="in -8"
        :hide-legend="true"
        legendClass="legend-custom-style"
        fontSize="1.5rem"
        font-color="white"
        :loading="false">
        <template #legend-caption>
          {{ info.memory.percent }} %
        </template>
      </ve-progress>
      <div class="memory-number">
        MEM: {{ info.memory.used }} / {{ info.memory.total }}
      </div>
    </div>

    <div style="width: 100%">
      <apexchart
        v-if="series.length"
        :series="series"
        width="100%"
        type="line"
        :options="chartOptions">
      </apexchart>
    </div>

    <div :style="{ 'color': foregroundColor }">
      CPU: {{ info.cpu.percent }}% ( {{ info.cpu.count }} cores )
    </div>
  </div>
</template>

<script>
 import { VeProgress } from 'vue-ellipse-progress'
 import Apexchart from 'vue3-apexcharts'

 export default {
   name: 'Panel',
   components: { VeProgress, Apexchart },
   data() {
     return {
       info: {
         memory: { used: '', total: '', percent: 0 },
         cpu: { count: 0, percent: 0 }
       },
       backgroundColor: "",
       foregroundColor: "",
       emptyColor: {
         radial: true,
         colors: [],
       },
       emptyColorFill: {
         radial: true,
         colors: [],
       },

       chartOptions: {
         chart: {
           id: 'realtime',
           toolbar: {
             show: false
           },
           animations: {
             enabled: true,
             easing: 'linear',
             speed: 1000,
             animateGradually: {
               enabled: false,
               delay: 150
             },
             dynamicAnimation: {
               enabled: false,
               speed: 350
             }
           }
         },
         dataLabels: {
           enabled: false
         },
         stroke: {
           curve: 'smooth',
           width: 2
         },

         yaxis: {
           show: false,
           min: 0,
           max: 100,
           tickAmount: 6
         },
         xaxis: {
           type: 'category',
           labels: { show: false },
           axisBorder: { show: false },
           axisTicks: { show: false },
           tooltip: { enabled: false }
         },
         legend: { show: false },
         grid: {
           show: false,
           padding: { top: 0, right: 0, bottom: 0, left: 0 }
         }
       },

       cpuSampling: 20,

       series: []
     }
   },
   computed: {
     memoryDotClass: function () {
       return {
         size: 46,
         backgroundColor: this.foregroundColor,
         width: '2px',
       }
     }
   },
   props: {
   },
   mounted() {
     window.initPanelColor = this.initPanelColor;
     window.updatePanelInfo = this.updatePanelInfo;
   },
   methods: {
     initPanelColor(backgroundColor, foregroundColor) {
       this.backgroundColor = backgroundColor;
       this.foregroundColor = foregroundColor;

       var emptyColors = [
         {
           color: this.foregroundColor,
           offset: "50",
           opacity: "0.15",
         },
         {
           color: this.foregroundColor,
           offset: "70",
           opacity: "0.15",
         },
         {
           color: this.foregroundColor,
           offset: "70",
           opacity: "0.1",
         },
         {
           color: this.foregroundColor,
           offset: "90",
           opacity: "1",
         },
         {
           color: this.foregroundColor,
           offset: "60",
           opacity: "1",
         },
         {
           color: this.foregroundColor,
           offset: "0",
           opacity: "0",
         },
       ]
       this.emptyColor.colors = emptyColors;

       var emptyFillColors = [
         {
           color: this.foregroundColor,
           offset: "50",
           opacity: "0.2",
         },
         {
           color: this.foregroundColor,
           offset: "50",
           opacity: "0.15",
         },
         {
           color: this.foregroundColor,
           offset: "70",
           opacity: "0.15",
         },
         {
           color: this.foregroundColor,
           offset: "70",
           opacity: "0.1",
         },
         {
           color: this.foregroundColor,
           offset: "90",
           opacity: "0.1",
         },
         {
           color: "transparent",
           offset: "90",
           opacity: "0.1",
         },
         {
           color: "transparent",
           offset: "95",
           opacity: "0.1",
         },
         {
           color: "transparent",
           offset: "95",
           opacity: "0.1",
         },
       ]
       this.emptyColorFill.colors = emptyFillColors;
     },

     updatePanelInfo(info) {
       this.info = info;
       this.series = info.cpu.percents.map((percent, index) => {
         const history = this.series[index]?.data ?? Array(this.cpuSampling).fill(0);
         return {
           name: String(index),
           data: [...history.slice(1), percent]
         };
       });
     }
   }
 }
</script>

<style scoped>
 .panel {
   height: 100%;

   display: flex;
   flex-direction: column;
   align-items: center;
 }

 .memory-info {
   margin-top: 30px;
 }

 .memory-number {
   display: flex;
   flex-direction: column;
   align-items: center;
   margin-top: 10px;
   margin-bottom: 30px;
 }
</style>
