<template>
  <div class="result-overlay" :class="type">
    <div class="result-content">
      <div class="result-icon">{{ type === 'victory' ? '🏆' : '💀' }}</div>

      <h1 class="result-title">
        {{ type === 'victory' ? '胜利!' : '游戏结束' }}
      </h1>

      <div class="result-stats">
        <div class="stat-card">
          <span class="stat-label">本次得分</span>
          <span class="stat-value main-score">{{ score }}</span>
        </div>

        <div class="stat-card">
          <span class="stat-label">最高记录</span>
          <span class="stat-value">{{ highScore }}</span>
        </div>

        <div v-if="isNewRecord" class="new-record">
          🎉 新纪录! 🎉
        </div>
      </div>

      <div class="result-buttons">
        <button class="result-btn primary" @click="$emit('restart')">
          <span class="btn-icon">🔄</span>
          <span class="btn-text">再玩一次</span>
        </button>

        <button class="result-btn secondary" @click="$emit('menu')">
          <span class="btn-icon">🏠</span>
          <span class="btn-text">返回主菜单</span>
        </button>
      </div>
    </div>

    <!-- 背景特效 -->
    <div class="confetti" v-if="type === 'victory'">
      <div v-for="i in 50" :key="i" class="confetti-piece"
           :style="{
             left: Math.random() * 100 + '%',
             animationDelay: Math.random() * 3 + 's',
             backgroundColor: ['#ff0', '#f0f', '#0ff', '#f00', '#0f0'][Math.floor(Math.random() * 5)]
           }">
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const props = defineProps<{
  type: 'gameover' | 'victory'
  score: number
}>()

defineEmits<{
  restart: []
  menu: []
}>()

const highScore = ref(0)
const isNewRecord = computed(() => props.score > highScore.value)

onMounted(() => {
  // 读取并更新最高分
  const saved = localStorage.getItem('plane-shooter-highscore')
  highScore.value = saved ? parseInt(saved) : 0

  if (props.score > highScore.value) {
    highScore.value = props.score
    localStorage.setItem('plane-shooter-highscore', props.score.toString())
  }
})
</script>

<style scoped>
.result-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 150;
  overflow: hidden;
}

.result-overlay.gameover {
  background: rgba(0, 0, 0, 0.9);
  background: linear-gradient(135deg, rgba(30, 0, 0, 0.95), rgba(60, 0, 0, 0.95));
}

.result-overlay.victory {
  background: rgba(0, 0, 0, 0.9);
  background: linear-gradient(135deg, rgba(0, 30, 0, 0.95), rgba(0, 60, 0, 0.95));
}

.result-content {
  text-align: center;
  color: white;
  position: relative;
  z-index: 10;
  animation: slideIn 0.5s ease;
}

@keyframes slideIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.result-icon {
  font-size: 100px;
  margin-bottom: 20px;
  animation: bounce 1s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

.result-title {
  font-size: 56px;
  font-weight: bold;
  margin-bottom: 30px;
  text-shadow: 0 0 30px currentColor;
}

.gameover .result-title {
  color: #ff0000;
}

.victory .result-title {
  color: #ffff00;
}

.result-stats {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 30px;
}

.stat-card {
  background: rgba(0, 0, 0, 0.5);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 20px 30px;
  backdrop-filter: blur(10px);
}

.stat-label {
  display: block;
  font-size: 16px;
  color: #aaa;
  margin-bottom: 8px;
}

.stat-value {
  display: block;
  font-size: 48px;
  font-weight: bold;
  color: #00ff00;
  text-shadow: 0 0 20px rgba(0, 255, 0, 0.5);
}

.stat-value.main-score {
  font-size: 64px;
}

.new-record {
  background: linear-gradient(90deg, #ff0, #f0f, #0ff);
  background-size: 200% 100%;
  border-radius: 12px;
  padding: 15px 30px;
  font-size: 24px;
  font-weight: bold;
  animation: rainbow 2s linear infinite, pulse 1s ease-in-out infinite;
}

@keyframes rainbow {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.result-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.result-btn {
  padding: 18px 40px;
  font-size: 20px;
  border: 2px solid;
  border-radius: 12px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  backdrop-filter: blur(10px);
  min-width: 280px;
  margin: 0 auto;
}

.result-btn.primary {
  background: linear-gradient(180deg, #00ff00, #00aa00);
  border-color: #00ff00;
  color: #000;
}

.result-btn.primary:hover {
  background: linear-gradient(180deg, #00ff33, #00cc00);
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.6);
  transform: scale(1.03);
}

.result-btn.secondary {
  background: rgba(0, 255, 255, 0.2);
  border-color: #00ffff;
  color: #00ffff;
}

.result-btn.secondary:hover {
  background: rgba(0, 255, 255, 0.4);
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.4);
  transform: scale(1.03);
}

.result-btn:active {
  transform: scale(0.98);
}

.btn-icon {
  font-size: 22px;
}

.btn-text {
  font-size: 20px;
}

/* 胜利时的彩带特效 */
.confetti {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
}

.confetti-piece {
  position: absolute;
  width: 10px;
  height: 10px;
  top: -10px;
  animation: fall 3s linear infinite;
}

@keyframes fall {
  0% {
    transform: translateY(-10px) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}
</style>
