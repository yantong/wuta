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
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                  fill="none"
                ></circle>
                <path
                  d="M12 2a10 10 0 0 1 10 10"
                  stroke="currentColor"
                  stroke-width="4"
                  fill="none"
                ></path>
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
            <span class="button-text">{{
              isLoading ? "分析中..." : "分析歌词"
            }}</span>
            <span v-if="!isLoading" class="button-arrow">→</span>
          </button>
          <button
            class="import-button"
            @click="showImportModal = true"
            :disabled="isLoading"
            :class="{ 'is-disabled': isLoading }"
          >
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </span>
            <span class="button-text">导入结果</span>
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

    <!-- 导入弹出框 -->
    <div
      v-if="showImportModal"
      class="modal-overlay"
      @click="showImportModal = false"
    >
      <div class="modal-container" @click.stop>
        <div class="modal-header">
          <h3 class="modal-title">导入分析结果</h3>
          <button class="modal-close" @click="showImportModal = false">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">MD5 值</label>
            <input
              v-model="importData.md5"
              type="text"
              class="form-input"
              placeholder="请输入歌词的 MD5 值"
              aria-label="MD5输入"
            />
          </div>
          <div class="form-group">
            <label class="form-label">JSON 数据</label>
            <textarea
              v-model="importData.json"
              class="form-textarea"
              placeholder="请输入分析结果的 JSON 数据"
              rows="10"
              aria-label="JSON输入"
            ></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button
            class="modal-button cancel-button"
            @click="showImportModal = false"
          >
            取消
          </button>
          <button
            class="modal-button import-action-button"
            @click="handleImport"
            :disabled="!importData.md5.trim() || !importData.json.trim()"
            :class="{
              'is-disabled': !importData.md5.trim() || !importData.json.trim(),
            }"
          >
            导入
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits, defineProps } from "vue";

const emit = defineEmits(["submit"]);
const props = defineProps(["isLoading"]);
const lyrics = ref(``);
const showImportModal = ref(false);
const importData = ref({
  md5: "",
  json: "",
});

const handleSubmit = () => {
  if (lyrics.value.trim()) {
    // 提交歌词数据到父组件
    emit("submit", lyrics.value);
  }
};

const handleImport = () => {
  if (importData.value.md5.trim() && importData.value.json.trim()) {
    try {
      // 验证JSON格式
      JSON.parse(importData.value.json);
      // 存储到localStorage
      localStorage.setItem(
        `lyrics_analysis_${importData.value.md5}`,
        importData.value.json,
      );
      // 关闭弹出框并重置表单
      showImportModal.value = false;
      importData.value = {
        md5: "",
        json: "",
      };
    } catch (error) {
      // 提示JSON格式错误
      alert("JSON格式错误，请检查输入！");
    }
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
  gap: 20px;
  animation: fadeInUp 0.8s ease-out 0.6s both;
  flex-wrap: wrap;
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

/* 导入按钮样式 */
.import-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: #f5f5f5;
  color: #171717;
  font-size: 1.2rem;
  font-weight: 600;
  padding: 20px 50px;
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  min-width: 240px;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.import-button:hover:not(.is-disabled) {
  background: #e5e5e5;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}

.import-button:active:not(.is-disabled) {
  transform: translateY(0);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.import-button.is-disabled {
  background: #f5f5f5;
  color: #999999;
  cursor: not-allowed;
  box-shadow: none;
  border: 1px solid #e5e5e5;
}

.import-button:focus {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}

.lyrics-input:focus {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}

/* 弹出框样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.modal-container {
  background: #ffffff;
  border-radius: 24px;
  padding: 40px;
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: fadeInUp 0.3s ease;
  position: relative;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e5e5;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #171717;
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  cursor: pointer;
  color: #404040;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: #f5f5f5;
  color: #171717;
}

.modal-body {
  margin-bottom: 32px;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  font-size: 1rem;
  font-weight: 600;
  color: #171717;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 16px;
  font-size: 1rem;
  border: 2px solid #e5e5e5;
  border-radius: 12px;
  transition: all 0.3s ease;
  font-family: "Inter", sans-serif;
  background: #ffffff;
  color: #171717;
}

.form-input:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
}

.form-textarea {
  width: 100%;
  padding: 16px;
  font-size: 1rem;
  line-height: 1.5;
  border: 2px solid #e5e5e5;
  border-radius: 12px;
  resize: vertical;
  font-family: "Inter", sans-serif;
  transition: all 0.3s ease;
  background: #ffffff;
  color: #171717;
  min-height: 200px;
}

.form-textarea:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid #e5e5e5;
}

.modal-button {
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
  text-align: center;
}

.cancel-button {
  background: #f5f5f5;
  color: #404040;
  border: 1px solid #e5e5e5;
}

.cancel-button:hover {
  background: #e5e5e5;
  color: #171717;
}

.import-action-button {
  background: #d4af37;
  color: #171717;
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

.import-action-button:hover:not(.is-disabled) {
  background: #c09a28;
  box-shadow: 0 8px 20px rgba(212, 175, 55, 0.4);
  transform: translateY(-2px);
}

.import-action-button.is-disabled {
  background: #f5f5f5;
  color: #999999;
  cursor: not-allowed;
  box-shadow: none;
  border: 1px solid #e5e5e5;
}

/* 弹出框动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* 响应式设计 - 弹出框 */
@media (max-width: 768px) {
  .modal-container {
    padding: 32px;
    width: 95%;
  }

  .modal-header {
    margin-bottom: 24px;
  }

  .modal-title {
    font-size: 1.3rem;
  }

  .form-input,
  .form-textarea {
    padding: 14px;
  }

  .modal-footer {
    flex-direction: column;
  }

  .modal-button {
    width: 100%;
  }

  .button-section {
    flex-direction: column;
    align-items: center;
  }

  .submit-button,
  .import-button {
    width: 100%;
    max-width: 300px;
  }
}
</style>
