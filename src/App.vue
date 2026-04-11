<template>
  <div v-if="showInput" class="app-container">
    <InputView @submit="handleSubmit" :isLoading="isLoading" />
  </div>
  <div v-else class="app-container">
    <LyricsAnalysis :lyricsData="currentLyricsData" @back="handleBack" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import InputView from "./components/input.vue";
import LyricsAnalysis from "./components/lyrics-analysis.vue";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import CryptoJS from "crypto-js";
import { repairAndParsePartialJson } from "./util/json.js";

// 状态管理
const showInput = ref(true);
const currentLyricsData = ref([]);
const isLoading = ref(false);

let timer = null;

// 生成歌词的MD5哈希值
const generateLyricsMD5 = (lyrics) => {
  return CryptoJS.MD5(lyrics).toString();
};

// 处理提交
const handleSubmit = async (lyrics) => {
  currentLyricsData.value = [];

  // 生成歌词的MD5哈希值
  const lyricsMD5 = generateLyricsMD5(lyrics);

  // 检查localStorage中是否存在该MD5对应的分析结果
  const storedResult = localStorage.getItem(`lyrics_analysis_${lyricsMD5}`);
  if (storedResult) {
    try {
      // 如果存在，直接使用存储的数据
      const parsedResult = JSON.parse(storedResult);
      currentLyricsData.value = parsedResult;
      showInput.value = false;
      return;
    } catch (e) {
      console.error("Error parsing stored result:", e);
      // 解析失败，继续处理
    }
  }

  // 将歌词按行分割为数组，并过滤掉整行都是中文的行
  let lines = lyrics
    .split(/\r?\n/)
    .filter((line) => !/^[\u4e00-\u9fa5\s]+$/.test(line));

  try {
    // 设置loading状态
    isLoading.value = true;

    // 创建 POST 请求到 https://www.yantong.online/analysis
    const response = await fetch("https://www.yantong.online/analysis", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ lyrics: lines.join("\n") }),
    }).finally(() => {
      // 重置loading状态
      isLoading.value = false;
    });
    let text = await response.json();

    lines = text.map((item) => item.join("；"));

    // 计算批次
    let batches = Math.ceil(lines.length / 3);

    // 计算每批的行数
    const batchSize = Math.ceil(lines.length / batches);

    // 分割歌词为批次
    const lyricBatches = [];
    for (let i = 0; i < batches; i++) {
      const start = i * batchSize;
      const end = Math.min((i + 1) * batchSize, lines.length);
      const batchLines = lines.slice(start, end);
      lyricBatches.push(batchLines.join("\n"));
    }

    // 收集所有批次的结果
    const allResults = [];

    showInput.value = false;

    console.log(lyricBatches);

    // 依次处理每个批次
    for (let i = 0; i < lyricBatches.length; i++) {
      const batchLyrics = lyricBatches[i];
      await processBatch(batchLyrics, allResults);
    }

    // 所有批次处理完成后，更新状态并显示结果
    currentLyricsData.value = allResults;

    // 将结果存储到localStorage
    localStorage.setItem(
      `lyrics_analysis_${lyricsMD5}`,
      JSON.stringify(allResults),
    );
  } catch (error) {
    console.error("Error submitting lyrics:", error);
    // 可以添加错误提示逻辑
  }
};

// 处理单个批次
const processBatch = async (lyrics, allResults) => {
  console.log("lyrics = ", lyrics);

  return new Promise((resolve, reject) => {
    let str = "";

    fetchEventSource("https://www.yantong.online/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ lyrics }),
      onclose: () => {
        console.log(" ----  onclose ");

        resolve();
      },
      onmessage: (event) => {
        if (event.data.includes("[DONE]")) {
          // 流结束，解析最终结果
          try {
            const resp = repairAndParsePartialJson(str);
            if (resp && Array.isArray(resp)) {
              allResults.push(...resp);
            }
          } catch (e) {
            console.error("Error parsing final result:", e);
          }

          return;
        }

        // 处理接收到的数据
        const chunk = event.data.replaceAll("\n", "");

        str += chunk;

        try {
          const resp = repairAndParsePartialJson(str);
          if (resp && Array.isArray(resp)) {
            // 所有批次处理完成后，更新状态并显示结果
            currentLyricsData.value = [...allResults, ...resp];

            if (!timer) {
              timer = setTimeout(() => {
                window.scrollTo({
                  top: document.body.scrollHeight,
                  behavior: "smooth",
                });

                timer = null;
              }, 250);
            }
          }
        } catch (e) {
          console.log("event.data === ", event.data);
          console.log("str === ", str);

          // 解析失败，继续接收数据
          console.log("e = ", e);
        }
      },
      onerror: (error) => {
        console.error("Error in SSE connection:", error);
        reject(error);
      },
    });
  });
};

// 处理返回
const handleBack = () => {
  showInput.value = true;
};
</script>

<style>
body {
  height: 100vh;
  width: 100vw;
  overflow-x: hidden;
  overflow-y: auto;
  margin: 0;
  padding: 0;
  background: #ffffff;
}

.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
