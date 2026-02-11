<template>
  <div class="analysis-container">
    <!-- 分析结果区域 -->
    <section class="analysis-section">
      <div class="analysis-card">
        <!-- 歌词与翻译区域 -->
        <div class="lyrics-translation-section">
          <div class="lyrics-content">
            <div
              class="lyrics-line"
              v-for="(line, lineIndex) in props.lyricsData"
              :key="lineIndex"
              :style="{ zIndex: props.lyricsData.length - lineIndex }"
            >
              <div class="japanese-lyrics">
                <span
                  v-for="(word, wordIndex) in line.cizu"
                  :key="wordIndex"
                  class="lyrics-word"
                  :style="{ zIndex: line.cizu.length - wordIndex }"
                  @click="toggleWordDetails(wordIndex, lineIndex)"
                  @mouseenter="showWordDetails(wordIndex, lineIndex)"
                  @mouseleave="hideWordDetails()"
                >
                  {{ word.danci }}
                  <div
                    class="word-details"
                    v-if="
                      visibleDetails.lineIndex === lineIndex &&
                      visibleDetails.wordIndex === wordIndex
                    "
                  >
                    <div class="detail-item">
                      <span class="detail-label">声调:</span>
                      <span class="detail-value">{{ word.shendiao }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">语法:</span>
                      <span class="detail-value">{{ word.yufa }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">含义:</span>
                      <span class="detail-value">{{ word.hanyi }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">原形:</span>
                      <span class="detail-value">{{ word.yuanxing }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">扩展:</span>
                      <span class="detail-value">{{ word.kuozhan }}</span>
                    </div>
                  </div>
                </span>
              </div>
              <div class="chinese-translation">
                {{ line.fanyi || "" }}
              </div>
            </div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="button-section">
          <button class="back-button" @click="handleBack">
            <span class="button-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M19 12H5"></path>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </span>
            <span class="button-text">返回输入</span>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  lyricsData: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["back"]);

// 响应式数据
const visibleDetails = ref({ lineIndex: -1, wordIndex: -1 });
const isHovering = ref(false);

// 方法：显示单词详情
const showWordDetails = (wordIndex, lineIndex) => {
  isHovering.value = true;
  visibleDetails.value = { lineIndex, wordIndex };
};

// 方法：隐藏单词详情
const hideWordDetails = () => {
  isHovering.value = false;
  setTimeout(() => {
    if (!isHovering.value) {
      visibleDetails.value = { lineIndex: -1, wordIndex: -1 };
    }
  }, 200);
};

// 方法：切换单词详情显示
const toggleWordDetails = (wordIndex, lineIndex) => {
  if (
    visibleDetails.value.lineIndex === lineIndex &&
    visibleDetails.value.wordIndex === wordIndex
  ) {
    visibleDetails.value = { lineIndex: -1, wordIndex: -1 };
  } else {
    visibleDetails.value = { lineIndex, wordIndex };
  }
};

// 返回按钮处理
const handleBack = () => {
  emit("back");
};

// 点击外部关闭详情
const handleClickOutside = (event) => {
  if (!event.target.closest(".lyrics-word")) {
    visibleDetails.value = { lineIndex: -1, wordIndex: -1 };
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<style scoped>
/* 主容器 */
.analysis-container {
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 60px;
  padding: 40px 20px;
  position: relative;
}

/* 分析结果区域 */
.analysis-section {
  width: 100%;
  max-width: 900px;
  position: relative;
}

/* 卡片样式 */
.analysis-card {
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

.analysis-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  border-color: #d4af37;
}

/* 歌词与翻译区域 */
.lyrics-translation-section {
  margin-bottom: 32px;
}

.lyrics-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  z-index: 999;
}

/* 歌词行 */
.lyrics-line {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
  transition: all 0.3s ease;
}

.lyrics-line:hover {
  background: #f9f9f9;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border-color: #d4af37;
}

/* 日语歌词 */
.japanese-lyrics {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 1.1rem;
  line-height: 1.5;
  font-family: "Inter", sans-serif;
}

/* 歌词单词 */
.lyrics-word {
  position: relative;
  display: inline-block;
  padding: 8px 12px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  color: #171717;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.lyrics-word:hover {
  background: #f9f9f9;
  border-color: #d4af37;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.2);
}

/* 单词详情 */
.word-details {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 9999;
  min-width: 200px;
  animation: fadeInUp 0.2s ease-out;
  max-width: 300px;
  word-wrap: break-word;
}

/* 中文翻译 */
.chinese-translation {
  font-size: 0.9rem;
  line-height: 1.4;
  color: #404040;
  padding: 12px 16px;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #e5e5e5;
}

/* 详情项 */
.detail-item {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.detail-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #171717;
  min-width: 50px;
}

.detail-value {
  font-size: 0.8rem;
  line-height: 1.3;
  color: #404040;
  flex: 1;
}

/* 按钮区域 */
.button-section {
  display: flex;
  justify-content: center;
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: #d4af37;
  color: #171717;
  font-size: 1.2rem;
  font-weight: 600;
  padding: 20px 50px;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
  min-width: 240px;
  justify-content: center;
  position: relative;
  overflow: hidden;
  font-family: "Inter", sans-serif;
}

.back-button:hover {
  background: #c09a28;
  box-shadow: 0 8px 20px rgba(212, 175, 55, 0.4);
  transform: translateY(-4px);
}

.back-button:active {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

.button-icon {
  font-size: 1.2rem;
}

.button-text {
  font-family: "Inter", sans-serif;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .analysis-container {
    padding: 32px 16px;
    gap: 48px;
  }

  .analysis-card {
    padding: 32px;
  }

  .japanese-lyrics {
    font-size: 1rem;
    gap: 8px;
  }

  .lyrics-word {
    padding: 6px 10px;
    font-size: 0.95rem;
  }

  .chinese-translation {
    font-size: 0.85rem;
    padding: 10px 14px;
  }

  .back-button {
    padding: 18px 40px;
    font-size: 1.1rem;
    min-width: 200px;
  }

  .word-details {
    min-width: 180px;
    max-width: 250px;
  }
}

@media (max-width: 480px) {
  .analysis-container {
    padding: 24px 16px;
    gap: 32px;
  }

  .analysis-card {
    padding: 24px;
    border-width: 1px;
  }

  .lyrics-line {
    padding: 12px;
    gap: 6px;
  }

  .japanese-lyrics {
    font-size: 0.9rem;
    gap: 6px;
  }

  .lyrics-word {
    padding: 5px 8px;
    font-size: 0.85rem;
  }

  .word-details {
    padding: 10px;
    min-width: 160px;
    max-width: 200px;
  }

  .chinese-translation {
    font-size: 0.8rem;
    padding: 8px 12px;
  }

  .back-button {
    padding: 16px 32px;
    font-size: 1rem;
    min-width: 180px;
  }

  .detail-label {
    font-size: 0.75rem;
    min-width: 45px;
  }

  .detail-value {
    font-size: 0.75rem;
  }
}

/* 动画效果 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 性能优化 */
.lyrics-word {
  will-change: border-color, box-shadow;
}

.back-button {
  will-change: transform, box-shadow;
}

/* 无障碍支持 */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* 焦点样式 */
.back-button:focus {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}

.lyrics-word:focus {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}
</style>
