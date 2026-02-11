<template>
  <div class="input-container">
    <!-- Hero 区域 -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="title-primary">日语歌词分析</span>
          <span class="title-accent">AI</span>
        </h1>
      </div>
    </section>

    <!-- 输入区域 -->
    <section class="input-section">
      <div class="input-card">
        <div class="card-header">
          <div class="header-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
              ></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
          </div>
          <h2 class="card-title">歌词输入</h2>
          <p class="card-description">请输入完整的日语歌词，支持多行输入</p>
        </div>

        <div class="textarea-container">
          <textarea
            v-model="lyrics"
            class="lyrics-input"
            placeholder="例：心の奥に潜む想いを、歌に乗せて届けたい..."
            rows="12"
            aria-label="日语歌词输入"
          ></textarea>
          <div class="input-metrics">
            <span class="char-count">{{ lyrics.length }} 文字</span>
            <span class="line-count">{{ lyrics.split("\n").length }} 行</span>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="button-section">
          <button
            class="submit-button"
            @click="handleSubmit"
            :disabled="!lyrics.trim() || isLoading"
            :class="{ 'is-disabled': !lyrics.trim() || isLoading }"
          >
            <span v-if="isLoading" class="loading-spinner">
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
                class="spinner-icon"
              >
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="4" fill="none"></path>
              </svg>
            </span>
            <span v-else class="button-icon">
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
                <path
                  d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"
                ></path>
              </svg>
            </span>
            <span class="button-text">{{ isLoading ? '分析中...' : '分析歌词' }}</span>
            <span v-if="!isLoading" class="button-arrow">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- 底部信息 -->
    <footer class="page-footer">
      <div class="footer-content">
        <p class="footer-text">支持日语平假名、片假名和汉字输入</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, defineEmits, defineProps } from "vue";

const emit = defineEmits(["submit"]);
const props = defineProps(["isLoading"]);
const lyrics = ref(`たったひとつのハートで
守（まも）りたいんだ きみを
凭着一颗心 就想保护你
逢（あ）えてよかった きみでよかった
能遇见你真好 那个人是你真好
ぼくの大事（だいじ）な人（ひと）が
你是我最重要的人
きみがすぐそばにいてくれる
你在我的身边
それだけで顽张（がんば）れる
单凭这一点就能让我勇气十足
ぼくの淋（さび）しさを吸（す）い込（こ）んで
你把我的悲伤全部吸走
微笑（ほほえ）みにしてくれる
然后回报微笑给我
弱（よわ）いココロは急（きゅう）に 迷路（めいろ）になって
脆弱的内心虽然时常迷路
ぼくの気持（きも）ち 惑（まど）わすけど
虽然心情时常会感到怀疑
たったひとつのハートで
见（み）つめたいんだ 梦（ゆめ）を
凭着一颗心 就想追求梦
运命（うんめい）なんか体当（たいあた）たりして
きっと変（か）えられる
只要相信 命运一定会改变
たったひとつのハートで
信（しん）じたいんだ いつも
凭着一颗心 永远都相信
逢（あ）えてよかった きみでよかった
能遇见你真好 那个人是你真好
ぼくを待（ま）ってた人（ひと）が
你是我等待的人
きみが落（お）ち込（こ）んでメゲてたら
你受挫而沮丧的时候
全力（ぜんりょく）で支（ささ）えるよ
会全力支持你
今（いま）のぼくにしかできないこと
现在的我所无法完成的事
あきらめず积（つ）み重（かさ）ね
绝对不会因此放弃
そしてココロの旅（たび）が 友（とも）达よりも
然而心的旅程　两个人一起
もっと强（つよ）いふたりにする
要比朋友们 还要更坚强
ずっとひとつのハートで
约束（やくそく）するよ きみに
要比朋友们 还要更坚强
きみの心（こころ）の痛（いた）みはみんな
你心中的痛就是所有人
ぼくの痛（いた）みだよ
就是我的痛
たったひとつのハートで
抱（だ）きしめたいよ きみを
凭着一颗心 就想拥抱你
逢（あ）えてよかった きみでよかった
能遇见你真好 那个人是你真好
ぼくの大事（だいじ）な人（ひと）が
你是我最重要的人
运命（うんめい）なんか体当（たいあた）たりして
きっと変（か）えられる
命运之类的事 一定能改变
たったひとつのハートで
守（まも）りたいんだ きみを
凭着一颗心 就想保护你
逢（あ）えてよかった きみでよかった
能遇见你真好 那个人是你真好
ぼくの大事（だいじ）な人（ひと）が
你是我最重要的`);

const handleSubmit = () => {
  if (lyrics.value.trim()) {
    // 提交歌词数据到父组件
    emit("submit", lyrics.value);
  }
};
</script>

<style scoped>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 主容器 */
.input-container {
  min-height: 100vh;
  background: #ffffff;
  font-family:
    "Inter",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 60px;
  padding: 40px 20px;
  position: relative;
}

/* Hero 区域 */
.hero-section {
  width: 100%;
  max-width: 1200px;
  text-align: center;
  position: relative;
}

.hero-content {
  animation: fadeInUp 0.8s ease-out;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  margin-bottom: 20px;
  line-height: 1.1;
  color: #171717;
  display: inline-block;
}

.title-accent {
  color: #d4af37;
  display: inline-block;
  animation: pulse 2s ease-in-out infinite;
}

/* 输入区域 */
.input-section {
  width: 100%;
  max-width: 900px;
  position: relative;
}

.input-card {
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

.input-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  border-color: #d4af37;
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
}

.header-icon {
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  color: #d4af37;
}

.card-title {
  font-size: 2rem;
  font-weight: 700;
  color: #171717;
  margin-bottom: 12px;
  font-family: "Inter", sans-serif;
}

.card-description {
  font-size: 1.1rem;
  color: #404040;
  line-height: 1.5;
}

/* 输入框容器 */
.textarea-container {
  position: relative;
  margin-bottom: 32px;
}

.lyrics-input {
  width: 100%;
  padding: 24px;
  font-size: 1.1rem;
  line-height: 1.7;
  border: 2px solid #e5e5e5;
  border-radius: 16px;
  resize: vertical;
  font-family: "Inter", sans-serif;
  transition: all 0.3s ease;
  background: #ffffff;
  color: #171717;
}

.lyrics-input:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
}

.lyrics-input::placeholder {
  color: #999999;
  font-style: italic;
}

/* 输入指标 */
.input-metrics {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  padding: 0 8px;
}

.char-count,
.line-count {
  font-size: 0.875rem;
  color: #404040;
  font-weight: 500;
  background: #f9f9f9;
  padding: 6px 12px;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
}

/* 按钮区域 */
.button-section {
  display: flex;
  justify-content: center;
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.submit-button {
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
}

.submit-button:hover:not(.is-disabled) {
  background: #c09a28;
  box-shadow: 0 8px 20px rgba(212, 175, 55, 0.4);
  transform: translateY(-4px);
}

.submit-button:active:not(.is-disabled) {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

.submit-button.is-disabled {
  background: #f5f5f5;
  color: #999999;
  cursor: not-allowed;
  box-shadow: none;
  border: 1px solid #e5e5e5;
}

.button-icon {
  font-size: 1.4rem;
}

.button-text {
  font-family: "Inter", sans-serif;
}

.button-arrow {
  font-size: 1.3rem;
  font-weight: bold;
  transition: transform 0.3s ease;
}

.submit-button:hover:not(.is-disabled) .button-arrow {
  transform: translateX(6px);
}

/* Loading状态样式 */
.loading-spinner {
  display: flex;
  align-items: center;
  justify-content: center;
}

.spinner-icon {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 页面底部 */
.page-footer {
  width: 100%;
  max-width: 1200px;
  position: relative;
  animation: fadeInUp 0.8s ease-out 0.9s both;
}

.footer-content {
  text-align: center;
  padding: 40px 20px;
  border-top: 1px solid #e5e5e5;
}

.footer-text {
  font-size: 1rem;
  color: #404040;
  margin-bottom: 24px;
  line-height: 1.5;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .hero-title {
    font-size: 3.5rem;
  }
}

@media (max-width: 768px) {
  .input-container {
    padding: 32px 16px;
    gap: 48px;
  }

  .hero-title {
    font-size: 2.8rem;
  }

  .input-card {
    padding: 32px;
  }

  .card-title {
    font-size: 1.8rem;
  }

  .lyrics-input {
    padding: 20px;
    font-size: 1rem;
  }

  .submit-button {
    padding: 18px 40px;
    font-size: 1.1rem;
    min-width: 200px;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2.2rem;
  }

  .input-card {
    padding: 24px;
  }

  .card-title {
    font-size: 1.5rem;
  }

  .lyrics-input {
    padding: 18px;
    font-size: 1rem;
    rows: 10;
  }

  .submit-button {
    padding: 16px 32px;
    font-size: 1rem;
    min-width: 180px;
  }

  .input-metrics {
    flex-direction: column;
    gap: 8px;
  }

  .char-count,
  .line-count {
    text-align: center;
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

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* 性能优化 */
.lyrics-input {
  will-change: border-color, box-shadow;
}

.submit-button {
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
.submit-button:focus {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}

.lyrics-input:focus {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}
</style>
