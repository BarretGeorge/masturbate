<template>
  <div class="main-menu">
    <div class="menu-content">
      <h1 class="game-title">飞机大战</h1>
      <p class="subtitle">Plane Shooter</p>

      <div class="plane-display">
        <div class="plane player-plane">✈️</div>
        <div class="plane enemy-plane">👾</div>
      </div>

      <div class="menu-buttons">
        <button class="menu-btn primary" @click="$emit('start')">
          <span class="btn-icon">▶</span>
          <span class="btn-text">开始游戏</span>
        </button>

        <button class="menu-btn" @click="$emit('show-help')">
          <span class="btn-icon">?</span>
          <span class="btn-text">游戏说明</span>
        </button>
      </div>

      <div class="high-score">
        <p>最高分: {{ highScore }}</p>
      </div>
    </div>

    <!-- 背景装饰 -->
    <div class="stars">
      <div v-for="i in 50" :key="i" class="star"
           :style="{
             left: Math.random() * 100 + '%',
             top: Math.random() * 100 + '%',
             animationDelay: Math.random() * 3 + 's',
             width: (Math.random() * 3 + 1) + 'px',
             height: (Math.random() * 3 + 1) + 'px'
           }">
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

defineEmits<{
  start: []
  'show-help': []
}>()

const highScore = ref(0)

onMounted(() => {
  // 从本地存储读取最高分
  const saved = localStorage.getItem('plane-shooter-highscore')
  if (saved) {
    highScore.value = parseInt(saved)
  }
})
</script>

<style scoped>
.main-menu {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #000428 0%, #004e92 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  z-index: 100;
}

.stars {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.star {
  position: absolute;
  background: white;
  border-radius: 50%;
  animation: twinkle 3s ease-in-out infinite;
}

@keyframes twinkle {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
}

.menu-content {
  text-align: center;
  color: white;
  position: relative;
  z-index: 10;
}

.game-title {
  font-size: 64px;
  font-weight: bold;
  margin-bottom: 10px;
  background: linear-gradient(45deg, #00ff00, #00ffff, #00ff00);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gradient 3s ease infinite;
  text-shadow: 0 0 30px rgba(0, 255, 0, 0.5);
}

.subtitle {
  font-size: 18px;
  color: #00ffff;
  margin-bottom: 40px;
  letter-spacing: 8px;
  text-transform: uppercase;
}

.plane-display {
  margin: 30px 0 50px;
  position: relative;
  height: 100px;
}

.plane {
  font-size: 60px;
  position: absolute;
  animation: planeFloat 3s ease-in-out infinite;
}

.player-plane {
  left: 30%;
  top: 20px;
  filter: drop-shadow(0 0 20px rgba(0, 255, 0, 0.8));
}

.enemy-plane {
  right: 30%;
  top: 20px;
  animation-delay: 1.5s;
  filter: drop-shadow(0 0 20px rgba(255, 100, 0, 0.8));
}

@keyframes planeFloat {
  0%, 100% {
    transform: translateY(0px) rotate(-45deg);
  }
  50% {
    transform: translateY(-15px) rotate(-45deg);
  }
}

@keyframes gradient {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}

.menu-btn {
  padding: 18px 60px;
  font-size: 22px;
  background: linear-gradient(180deg, rgba(0, 255, 0, 0.2), rgba(0, 170, 0, 0.2));
  border: 2px solid #00ff00;
  border-radius: 15px;
  color: #00ff00;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  min-width: 250px;
  margin: 0 auto;
}

.menu-btn:hover {
  background: linear-gradient(180deg, rgba(0, 255, 0, 0.4), rgba(0, 170, 0, 0.4));
  transform: scale(1.05);
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.6);
}

.menu-btn.primary {
  background: linear-gradient(180deg, #00ff00, #00aa00);
  color: #000;
  border: none;
}

.menu-btn.primary:hover {
  background: linear-gradient(180deg, #00ff33, #00cc00);
  box-shadow: 0 0 40px rgba(0, 255, 0, 0.8);
}

.btn-icon {
  font-size: 24px;
}

.btn-text {
  font-size: 22px;
}

.high-score {
  color: #00ffff;
  font-size: 18px;
  padding: 15px 30px;
  background: rgba(0, 255, 255, 0.1);
  border-radius: 10px;
  border: 1px solid rgba(0, 255, 255, 0.3);
  display: inline-block;
}

.high-score p {
  margin: 0;
}
</style>
