<template>
  <div class="app">
    <div class="game-wrapper" :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }">
      <!-- 加载页面 -->
      <LoadingScreen v-if="gamePhase === 'loading'" @load="handleLoadComplete" />

      <!-- 主菜单 -->
      <MainMenu v-else-if="gamePhase === 'menu'" @start="handleStartGame" @show-help="handleShowHelp" />

      <!-- 游戏说明 -->
      <HelpScreen v-else-if="gamePhase === 'help'" @back="handleBackFromHelp" />

      <!-- 游戏主界面 -->
      <template v-else-if="gamePhase === 'playing' || gamePhase === 'paused'">
        <GameCanvas
          ref="gameCanvasRef"
          :width="canvasWidth"
          :height="canvasHeight"
          @pause="handlePause"
          @gameover="handleGameOver"
          @victory="handleVictory"
        />

        <!-- 暂停菜单 -->
        <PauseMenu
          v-if="gamePhase === 'paused'"
          :score="currentScore"
          @resume="handleResume"
          @restart="handleRestart"
          @quit="handleQuitToMenu"
        />

        <!-- 游戏结束/胜利界面 -->
        <ResultScreen
          v-if="gameResult"
          :type="gameResult.type"
          :score="gameResult.score"
          @restart="handleRestart"
          @menu="handleQuitToMenu"
        />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import LoadingScreen from './components/LoadingScreen.vue'
import MainMenu from './components/MainMenu.vue'
import HelpScreen from './components/HelpScreen.vue'
import GameCanvas from './components/GameCanvas.vue'
import PauseMenu from './components/PauseMenu.vue'
import ResultScreen from './components/ResultScreen.vue'

type GamePhase = 'loading' | 'menu' | 'help' | 'playing' | 'paused'

interface GameResult {
  type: 'gameover' | 'victory'
  score: number
}

const canvasWidth = ref(375)
const canvasHeight = ref(667)
const gamePhase = ref<GamePhase>('loading')
const gameCanvasRef = ref<InstanceType<typeof GameCanvas> | null>(null)
const gameResult = ref<GameResult | null>(null)
const currentScore = ref(0)

// 适配不同屏幕尺寸
onMounted(() => {
  const updateSize = () => {
    const width = window.innerWidth
    const height = window.innerHeight

    if (width < height) {
      canvasWidth.value = width
      canvasHeight.value = height
    } else {
      canvasWidth.value = height * 0.6
      canvasHeight.value = height
    }
  }

  updateSize()
  window.addEventListener('resize', updateSize)
})

// 加载完成
const handleLoadComplete = () => {
  gamePhase.value = 'menu'
}

// 开始游戏
const handleStartGame = () => {
  gameResult.value = null
  gamePhase.value = 'playing'
  // 使用 nextTick 确保 GameCanvas 组件已挂载
  nextTick(() => {
    if (gameCanvasRef.value) {
      gameCanvasRef.value.startGame()
      console.log('Game started via handleStartGame')
    } else {
      console.error('gameCanvasRef is null!')
    }
  })
}

// 显示帮助
const handleShowHelp = () => {
  gamePhase.value = 'help'
}

// 从帮助返回
const handleBackFromHelp = () => {
  gamePhase.value = 'menu'
}

// 暂停游戏
const handlePause = () => {
  gamePhase.value = 'paused'
  currentScore.value = parseInt(localStorage.getItem('current-score') || '0')
}

// 继续游戏
const handleResume = () => {
  gamePhase.value = 'playing'
  if (gameCanvasRef.value) {
    gameCanvasRef.value.resumeFromPause()
  }
}

// 游戏结束
const handleGameOver = (score: number) => {
  gameResult.value = { type: 'gameover', score }
  localStorage.setItem('current-score', score.toString())
}

// 游戏胜利
const handleVictory = (score: number) => {
  gameResult.value = { type: 'victory', score }
  localStorage.setItem('current-score', score.toString())
}

// 重新开始
const handleRestart = () => {
  gameResult.value = null
  if (gameCanvasRef.value) {
    gameCanvasRef.value.startGame()
    console.log('Game restarted')
  }
}

// 退出到主菜单
const handleQuitToMenu = () => {
  gameResult.value = null
  gamePhase.value = 'menu'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  overflow: hidden;
  touch-action: none;
  background: #000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #000428 0%, #004e92 100%);
}

.game-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 0 50px rgba(0, 255, 255, 0.2);
}

/* 防止文本选择 */
* {
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}

/* 防止长按弹出菜单 */
* {
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}

/* 按钮样式优化 */
button {
  font-family: inherit;
  outline: none;
}

button::-moz-focus-inner {
  border: 0;
}
</style>
