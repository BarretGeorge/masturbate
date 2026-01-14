<template>
  <div class="loading-screen">
    <div class="loading-content">
      <h1 class="game-title">飞机大战</h1>
      <div class="plane-icon">✈️</div>
      <div class="loading-bar-container">
        <div class="loading-bar">
          <div class="loading-progress" :style="{ width: progress + '%' }"></div>
        </div>
        <span class="loading-text">{{ progress }}%</span>
      </div>
      <p class="loading-tip">{{ tips[Math.floor(frameCount / 60) % tips.length] }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  onLoad: () => void
}>()

const progress = ref(0)
const frameCount = ref(0)
let animationId: number | null = null

const tips = [
  '拖动飞机躲避敌人攻击',
  '击败 Boss 获得高分',
  '小怪速度较快要小心',
  'Boss 会发射三发散弹',
  '保持移动提高生存率',
  '击败敌人获得更多分数'
]

const animate = () => {
  frameCount.value++
  if (progress.value < 100) {
    progress.value += Math.random() * 3 + 1
    if (progress.value > 100) progress.value = 100
  } else {
    setTimeout(() => {
      props.onLoad()
    }, 500)
    return
  }
  animationId = requestAnimationFrame(animate)
}

onMounted(() => {
  animate()
})

onUnmounted(() => {
  if (animationId !== null) {
    cancelAnimationFrame(animationId)
  }
})
</script>

<style scoped>
.loading-screen {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #000428 0%, #004e92 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.loading-content {
  text-align: center;
  color: white;
}

.game-title {
  font-size: 56px;
  font-weight: bold;
  margin-bottom: 30px;
  background: linear-gradient(45deg, #00ff00, #00ffff, #00ff00);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gradient 3s ease infinite;
  text-shadow: 0 0 30px rgba(0, 255, 0, 0.5);
}

@keyframes gradient {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.plane-icon {
  font-size: 80px;
  margin-bottom: 40px;
  animation: float 2s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(-45deg); }
  50% { transform: translateY(-20px) rotate(-45deg); }
}

.loading-bar-container {
  margin-bottom: 30px;
}

.loading-bar {
  width: 300px;
  height: 20px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid rgba(0, 255, 0, 0.5);
  margin: 0 auto 10px;
}

.loading-progress {
  height: 100%;
  background: linear-gradient(90deg, #00ff00, #00ffff);
  border-radius: 10px;
  transition: width 0.3s;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.8);
}

.loading-text {
  font-size: 18px;
  color: #00ff00;
  font-weight: bold;
  text-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
}

.loading-tip {
  font-size: 16px;
  color: #aaa;
  margin-top: 20px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
