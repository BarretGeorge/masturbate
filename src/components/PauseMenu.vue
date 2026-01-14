<template>
  <div class="pause-overlay" @click.self="$emit('resume')">
    <div class="pause-menu">
      <h1 class="pause-title">游戏暂停</h1>

      <div class="pause-stats">
        <div class="stat-item">
          <span class="stat-label">当前得分</span>
          <span class="stat-value">{{ score }}</span>
        </div>
      </div>

      <div class="pause-buttons">
        <button class="pause-btn primary" @click="$emit('resume')">
          <span class="btn-icon">▶</span>
          <span class="btn-text">继续游戏</span>
        </button>

        <button class="pause-btn danger" @click="$emit('restart')">
          <span class="btn-icon">🔄</span>
          <span class="btn-text">重新开始</span>
        </button>

        <button class="pause-btn secondary" @click="$emit('quit')">
          <span class="btn-icon">🏠</span>
          <span class="btn-text">返回主菜单</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  score: number
}>()

defineEmits<{
  resume: []
  restart: []
  quit: []
}>()
</script>

<style scoped>
.pause-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 200;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.pause-menu {
  background: linear-gradient(135deg, rgba(0, 30, 60, 0.95), rgba(0, 60, 120, 0.95));
  border: 2px solid rgba(0, 255, 255, 0.3);
  border-radius: 20px;
  padding: 40px 30px;
  min-width: 320px;
  box-shadow: 0 0 50px rgba(0, 255, 255, 0.3);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.pause-title {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 30px;
  text-align: center;
  background: linear-gradient(45deg, #00ffff, #00ff00);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.pause-stats {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  border: 1px solid rgba(0, 255, 255, 0.2);
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-label {
  font-size: 16px;
  color: #aaa;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #00ff00;
  text-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
}

.pause-buttons {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.pause-btn {
  padding: 15px 30px;
  font-size: 18px;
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
}

.pause-btn.primary {
  background: linear-gradient(180deg, #00ff00, #00aa00);
  border-color: #00ff00;
  color: #000;
}

.pause-btn.primary:hover {
  background: linear-gradient(180deg, #00ff33, #00cc00);
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.6);
  transform: scale(1.02);
}

.pause-btn.danger {
  background: rgba(255, 0, 0, 0.2);
  border-color: #ff0000;
  color: #ff0000;
}

.pause-btn.danger:hover {
  background: rgba(255, 0, 0, 0.4);
  box-shadow: 0 0 30px rgba(255, 0, 0, 0.4);
  transform: scale(1.02);
}

.pause-btn.secondary {
  background: rgba(0, 255, 255, 0.2);
  border-color: #00ffff;
  color: #00ffff;
}

.pause-btn.secondary:hover {
  background: rgba(0, 255, 255, 0.4);
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.4);
  transform: scale(1.02);
}

.pause-btn:active {
  transform: scale(0.98);
}

.btn-icon {
  font-size: 20px;
}

.btn-text {
  font-size: 18px;
}
</style>
