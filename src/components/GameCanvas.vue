<template>
  <div class="game-container" ref="containerRef">
    <canvas
      ref="canvasRef"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
      @mousedown="onMouseDown"
      @mousemove="onMouseMove"
      @mouseup="onMouseUp"
    ></canvas>

    <!-- 游戏UI -->
    <div class="game-ui">
      <div class="left-ui">
        <div class="score-display">得分: {{ score }}</div>
      </div>

      <button class="pause-btn" @click="handlePauseClick" v-if="gameStatus === GameStatus.Playing">
        ⏸️
      </button>

      <div class="right-ui">
        <div class="hp-bar">
          <div class="hp-fill" :style="{ width: (player.hp / player.maxHp * 100) + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useGame } from '../composables/useGame'
import { GameStatus } from '../types/game'
import {
  drawPlayer,
  drawSmallEnemy,
  drawMediumEnemy,
  drawLargeEnemy,
  drawBoss,
  drawPlayerBullet,
  drawEnemyBullet
} from '../utils/gameGraphics'

const props = defineProps<{
  width: number
  height: number
}>()

const emit = defineEmits<{
  pause: []
  gameover: [score: number]
  victory: [score: number]
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const containerRef = ref<HTMLDivElement | null>(null)

const {
  gameStatus,
  isPaused,
  score,
  frameCount,
  player,
  bullets,
  enemies,
  explosions,
  isTouching,
  touchPosition,
  targetPosition,
  initGame,
  pauseGame,
  resumeGame,
  update
} = useGame(props.width, props.height)

let animationId: number | null = null
let ctx: CanvasRenderingContext2D | null = null

// 调整画布大小
const resizeCanvas = () => {
  if (containerRef.value && canvasRef.value) {
    canvasRef.value.width = props.width
    canvasRef.value.height = props.height
  }
}

// 暂停按钮点击
const handlePauseClick = () => {
  pauseGame()
  emit('pause')
}

// 公开方法供父组件调用
const startGame = () => {
  initGame()
}

const resumeFromPause = () => {
  resumeGame()
}

// 触摸事件处理 - 获取游戏内的坐标
const getEventPos = (e: TouchEvent | MouseEvent) => {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (!rect) return { x: 0, y: 0 }

  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
  const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

  // 计算在 canvas 内的相对位置
  const x = clientX - rect.left
  const y = clientY - rect.top

  // 根据 canvas 实际渲染大小和逻辑大小进行缩放
  const scaleX = props.width / rect.width
  const scaleY = props.height / rect.height

  return {
    x: x * scaleX,
    y: y * scaleY
  }
}

const onTouchStart = (e: TouchEvent) => {
  e.preventDefault()
  const pos = getEventPos(e)
  isTouching.value = true
  touchPosition.x = pos.x
  touchPosition.y = pos.y
  targetPosition.x = pos.x
  targetPosition.y = pos.y
  console.log('Touch start:', pos) // 调试日志
}

const onTouchMove = (e: TouchEvent) => {
  e.preventDefault()
  if (isTouching.value) {
    const pos = getEventPos(e)
    touchPosition.x = pos.x
    touchPosition.y = pos.y
    targetPosition.x = pos.x
    targetPosition.y = pos.y
  }
}

const onTouchEnd = (e: TouchEvent) => {
  e.preventDefault()
  isTouching.value = false
  console.log('Touch end') // 调试日志
}

const onMouseDown = (e: MouseEvent) => {
  const pos = getEventPos(e)
  isTouching.value = true
  touchPosition.x = pos.x
  touchPosition.y = pos.y
  targetPosition.x = pos.x
  targetPosition.y = pos.y
  console.log('Mouse down:', pos) // 调试日志
}

const onMouseMove = (e: MouseEvent) => {
  if (isTouching.value) {
    const pos = getEventPos(e)
    touchPosition.x = pos.x
    touchPosition.y = pos.y
    targetPosition.x = pos.x
    targetPosition.y = pos.y
  }
}

const onMouseUp = () => {
  isTouching.value = false
  console.log('Mouse up') // 调试日志
}

// 绘制玩家飞机
const drawPlayerPlane = () => {
  if (!ctx || !player.active) return
  drawPlayer(ctx, player.position.x, player.position.y, player.size.width, frameCount.value)
}

// 绘制子弹
const drawBullets = () => {
  if (!ctx) return

  bullets.value.forEach(bullet => {
    if (bullet.isPlayerBullet) {
      drawPlayerBullet(ctx, bullet.position.x, bullet.position.y, bullet.size.width, bullet.size.height)
    } else {
      drawEnemyBullet(ctx, bullet.position.x, bullet.position.y, bullet.size.width, bullet.size.height)
    }
  })
}

// 绘制敌人
const drawEnemies = () => {
  if (!ctx) return

  enemies.value.forEach(enemy => {
    const { x, y } = enemy.position
    const size = enemy.size.width

    if (enemy.type === 'boss') {
      drawBoss(ctx, x, y, size, frameCount.value)

      // Boss 血条
      const hpPercent = enemy.hp / enemy.maxHp
      ctx.fillStyle = '#333'
      ctx.fillRect(x - 50, y - size / 2 - 20, 100, 10)
      ctx.fillStyle = hpPercent > 0.3 ? '#ff0066' : '#ff0000'
      ctx.fillRect(x - 50, y - size / 2 - 20, 100 * hpPercent, 10)

      // 血条边框
      ctx.strokeStyle = '#fff'
      ctx.lineWidth = 2
      ctx.strokeRect(x - 50, y - size / 2 - 20, 100, 10)
    } else if (enemy.type === 'small') {
      drawSmallEnemy(ctx, x, y, size, frameCount.value)
    } else if (enemy.type === 'medium') {
      drawMediumEnemy(ctx, x, y, size, frameCount.value)
    } else if (enemy.type === 'large') {
      drawLargeEnemy(ctx, x, y, size, frameCount.value)
    }
  })
}

// 绘制爆炸效果
const drawExplosions = () => {
  if (!ctx) return

  explosions.value.forEach(exp => {
    const progress = exp.frame / exp.maxFrame

    // 快速膨胀的火球
    const fireballRadius = 25 * (1 + progress * 3)
    const alpha = 1 - progress

    ctx.save()
    ctx.globalAlpha = alpha

    // 1. 中心的强烈亮光（爆炸初始）
    const coreGradient = ctx.createRadialGradient(
      exp.position.x, exp.position.y, 0,
      exp.position.x, exp.position.y, fireballRadius * 0.4
    )
    coreGradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
    coreGradient.addColorStop(0.3, 'rgba(255, 255, 200, 0.9)')
    coreGradient.addColorStop(1, 'rgba(255, 200, 100, 0)')

    ctx.fillStyle = coreGradient
    ctx.beginPath()
    ctx.arc(exp.position.x, exp.position.y, fireballRadius * 0.4, 0, Math.PI * 2)
    ctx.fill()

    // 2. 火球主体（橙黄色）
    const fireGradient = ctx.createRadialGradient(
      exp.position.x, exp.position.y, 0,
      exp.position.x, exp.position.y, fireballRadius
    )
    fireGradient.addColorStop(0, 'rgba(255, 255, 150, 0.9)')
    fireGradient.addColorStop(0.3, 'rgba(255, 180, 50, 0.8)')
    fireGradient.addColorStop(0.6, 'rgba(255, 100, 0, 0.6)')
    fireGradient.addColorStop(1, 'rgba(150, 0, 0, 0)')

    ctx.fillStyle = fireGradient
    ctx.beginPath()
    ctx.arc(exp.position.x, exp.position.y, fireballRadius, 0, Math.PI * 2)
    ctx.fill()

    // 3. 飞溅的火舌（不规则形状）
    const flameCount = 8
    for (let i = 0; i < flameCount; i++) {
      const angle = (i / flameCount) * Math.PI * 2
      const flameLength = fireballRadius * (0.8 + Math.sin(i * 2.5) * 0.4) * (1 + progress)
      const flameWidth = 8 + Math.sin(i * 1.7) * 4

      ctx.save()
      ctx.translate(exp.position.x, exp.position.y)
      ctx.rotate(angle)

      const flameGradient = ctx.createLinearGradient(0, 0, 0, flameLength)
      flameGradient.addColorStop(0, 'rgba(255, 255, 200, 0.8)')
      flameGradient.addColorStop(0.5, 'rgba(255, 150, 50, 0.5)')
      flameGradient.addColorStop(1, 'rgba(255, 50, 0, 0)')

      ctx.fillStyle = flameGradient
      ctx.beginPath()
      ctx.moveTo(-flameWidth/2, 0)
      ctx.quadraticCurveTo(0, flameLength * 0.5, flameWidth/2, 0)
      ctx.quadraticCurveTo(0, flameLength * 0.3, -flameWidth/2, 0)
      ctx.fill()

      ctx.restore()
    }

    // 4. 向外飞溅的火花和碎片
    const sparkCount = 20
    for (let i = 0; i < sparkCount; i++) {
      // 使用固定的随机种子（基于索引）让每个粒子的轨迹稳定
      const angle = (i / sparkCount) * Math.PI * 2 + (i % 3) * 0.5
      const speed = 0.5 + (i % 5) * 0.3
      const distance = fireballRadius * 0.5 + progress * 60 * speed

      const sx = exp.position.x + Math.cos(angle) * distance
      const sy = exp.position.y + Math.sin(angle) * distance

      // 不同类型的火花
      const sparkType = i % 3

      if (sparkType === 0) {
        // 白色亮火花
        ctx.shadowColor = '#fff'
        ctx.shadowBlur = 8
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`
        ctx.beginPath()
        ctx.arc(sx, sy, 3, 0, Math.PI * 2)
        ctx.fill()
      } else if (sparkType === 1) {
        // 橙色火球
        ctx.shadowColor = '#f80'
        ctx.shadowBlur = 6
        ctx.fillStyle = `rgba(255, ${150 + Math.sin(i) * 50}, 0, ${alpha * 0.8})`
        ctx.beginPath()
        ctx.arc(sx, sy, 4, 0, Math.PI * 2)
        ctx.fill()
      } else {
        // 红色碎片
        ctx.shadowBlur = 4
        ctx.fillStyle = `rgba(200, 50, 0, ${alpha * 0.7})`
        ctx.beginPath()
        ctx.arc(sx, sy, 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.shadowBlur = 0

    // 5. 烟雾（后期出现）
    if (progress > 0.3) {
      const smokeProgress = (progress - 0.3) / 0.7
      const smokeRadius = fireballRadius * (1 + smokeProgress * 0.5)
      const smokeAlpha = (1 - smokeProgress) * 0.3

      ctx.globalAlpha = smokeAlpha

      for (let i = 0; i < 6; i++) {
        const smokeAngle = (i / 6) * Math.PI * 2 + progress
        const smokeDist = smokeRadius * (0.6 + i * 0.1)
        const smokeX = exp.position.x + Math.cos(smokeAngle) * smokeDist
        const smokeY = exp.position.y + Math.sin(smokeAngle) * smokeDist
        const smokeSize = 8 + i * 3

        const smokeGradient = ctx.createRadialGradient(
          smokeX, smokeY, 0,
          smokeX, smokeY, smokeSize
        )
        smokeGradient.addColorStop(0, 'rgba(100, 100, 100, 0.5)')
        smokeGradient.addColorStop(1, 'rgba(50, 50, 50, 0)')

        ctx.fillStyle = smokeGradient
        ctx.beginPath()
        ctx.arc(smokeX, smokeY, smokeSize, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    ctx.restore()
  })
}

// 绘制背景
const drawBackground = () => {
  if (!ctx) return

  // 深空渐变背景
  const gradient = ctx.createLinearGradient(0, 0, 0, props.height)
  gradient.addColorStop(0, '#000020')
  gradient.addColorStop(0.5, '#000040')
  gradient.addColorStop(1, '#000060')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, props.width, props.height)

  // 多层星空 - 视差滚动效果
  const time = Date.now() * 0.001

  // 远景星星 - 移动慢
  ctx.fillStyle = '#ffffff'
  for (let i = 0; i < 40; i++) {
    const x = ((i * 137) % props.width + time * 10) % props.width
    const y = ((i * 97 + time * 20) % props.height)
    const size = 1
    ctx.globalAlpha = 0.3 + (i % 3) * 0.1
    ctx.fillRect(x, y, size, size)
  }

  // 中景星星 - 移动中等
  ctx.fillStyle = '#aaaaff'
  for (let i = 0; i < 30; i++) {
    const x = ((i * 173) % props.width + time * 30) % props.width
    const y = ((i * 113 + time * 40) % props.height)
    const size = 1.5
    ctx.globalAlpha = 0.5 + (i % 3) * 0.15
    ctx.fillRect(x, y, size, size)
  }

  // 近景星星 - 移动快
  ctx.fillStyle = '#ccccff'
  for (let i = 0; i < 20; i++) {
    const x = ((i * 199) % props.width + time * 60) % props.width
    const y = ((i * 151 + time * 80) % props.height)
    const size = 2
    ctx.globalAlpha = 0.7 + (i % 3) * 0.2
    ctx.fillRect(x, y, size, size)
  }

  // 特别明亮的星星 - 带闪烁效果
  for (let i = 0; i < 10; i++) {
    const x = (i * 223) % props.width
    const y = (i * 179) % props.height
    const twinkle = 0.5 + Math.sin(time * 3 + i) * 0.5

    ctx.fillStyle = '#ffffff'
    ctx.globalAlpha = twinkle
    ctx.shadowColor = '#ffffff'
    ctx.shadowBlur = 10
    ctx.beginPath()
    ctx.arc(x, y, 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }

  ctx.globalAlpha = 1

  // 绘制触摸指示器（调试用）
  if (isTouching.value) {
    ctx.strokeStyle = '#00ffff'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(targetPosition.x, targetPosition.y, 20, 0, Math.PI * 2)
    ctx.stroke()

    // 绘制线段从飞机到触摸点
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)'
    ctx.setLineDash([5, 5])
    ctx.beginPath()
    ctx.moveTo(player.position.x, player.position.y)
    ctx.lineTo(targetPosition.x, targetPosition.y)
    ctx.stroke()
    ctx.setLineDash([])
  }
}

// 监听游戏状态变化
watch(gameStatus, (newStatus) => {
  if (newStatus === GameStatus.GameOver) {
    emit('gameover', score.value)
  } else if (newStatus === GameStatus.Victory) {
    emit('victory', score.value)
  }
})

// 游戏循环
const gameLoop = () => {
  if (!ctx || !canvasRef.value) return

  // 清空画布
  ctx.clearRect(0, 0, props.width, props.height)

  // 绘制背景
  drawBackground()

  // 更新游戏状态
  update()

  // 绘制所有元素
  drawBullets()
  drawEnemies()
  drawPlayerPlane()
  drawExplosions()

  animationId = requestAnimationFrame(gameLoop)
}

onMounted(() => {
  resizeCanvas()
  const canvas = canvasRef.value
  if (canvas) {
    ctx = canvas.getContext('2d')
    if (ctx) {
      gameLoop()
    }
  }

  window.addEventListener('resize', resizeCanvas)
})

onUnmounted(() => {
  if (animationId !== null) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', resizeCanvas)
})

// 暴露方法给父组件
defineExpose({
  startGame,
  resumeFromPause
})
</script>

<style scoped>
.game-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000;
}

canvas {
  display: block;
  background: transparent;
  touch-action: none;
}

.game-ui {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
  z-index: 5;
}

.left-ui,
.right-ui {
  flex: 1;
  display: flex;
  align-items: center;
}

.left-ui {
  justify-content: flex-start;
}

.right-ui {
  justify-content: flex-end;
}

.score-display {
  font-size: 22px;
  color: #00ff00;
  font-weight: bold;
  text-shadow: 0 0 15px rgba(0, 255, 0, 0.8);
  padding: 8px 15px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 8px;
  border: 1px solid rgba(0, 255, 0, 0.3);
  backdrop-filter: blur(5px);
}

.pause-btn {
  width: 50px;
  height: 50px;
  font-size: 24px;
  background: rgba(0, 255, 255, 0.3);
  border: 2px solid #00ffff;
  border-radius: 50%;
  color: #00ffff;
  cursor: pointer;
  pointer-events: auto;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

.pause-btn:hover {
  background: rgba(0, 255, 255, 0.5);
  transform: scale(1.1);
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.6);
}

.pause-btn:active {
  transform: scale(0.95);
}

.hp-bar {
  width: 180px;
  height: 22px;
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid #00ff00;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
}

.hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #00ff00, #00aa00);
  transition: width 0.3s;
  box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
}
</style>
