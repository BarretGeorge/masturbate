import { ref, reactive, computed } from 'vue'
import type { Player, Bullet, Enemy, Explosion } from '../types/game'
import { EnemyType, GameStatus } from '../types/game'

export function useGame(canvasWidth: number, canvasHeight: number) {
  // 游戏状态
  const gameStatus = ref<GameStatus>(GameStatus.Menu)
  const isPaused = ref(false)
  const score = ref(0)
  const frameCount = ref(0)

  // 玩家
  const player = reactive<Player>({
    id: 'player',
    position: { x: canvasWidth / 2, y: canvasHeight - 100 },
    size: { width: 40, height: 40 },
    active: true,
    hp: 100,
    maxHp: 100,
    speed: 5,
    shootCooldown: 0,
    score: 0
  })

  // 游戏实体
  const bullets = ref<Bullet[]>([])
  const enemies = ref<Enemy[]>([])
  const explosions = ref<Explosion[]>([])

  // 触摸/鼠标控制
  const isTouching = ref(false)
  const touchPosition = reactive({ x: 0, y: 0 })
  const targetPosition = reactive({ x: 0, y: 0 }) // 用于调试的目标位置

  // 生成唯一ID
  const generateId = () => Math.random().toString(36).substr(2, 9)

  // 暂停/继续游戏
  const pauseGame = () => {
    isPaused.value = true
  }

  const resumeGame = () => {
    isPaused.value = false
  }

  // 初始化游戏
  const initGame = () => {
    player.position = { x: canvasWidth / 2, y: canvasHeight - 100 }
    player.hp = player.maxHp
    player.active = true
    player.shootCooldown = 0
    player.score = 0

    score.value = 0
    frameCount.value = 0
    isPaused.value = false
    bullets.value = []
    enemies.value = []
    explosions.value = []
    gameStatus.value = GameStatus.Playing
  }

  // 玩家射击
  const playerShoot = () => {
    if (player.shootCooldown <= 0) {
      bullets.value.push({
        id: generateId(),
        position: { x: player.position.x, y: player.position.y - 20 },
        size: { width: 4, height: 12 },
        active: true,
        speed: 10,
        damage: 10,
        isPlayerBullet: true
      })
      player.shootCooldown = 10
    }
  }

  // 生成敌人
  const spawnEnemy = () => {
    const rand = Math.random()
    let type: EnemyType
    let hp: number
    let speed: number
    let scoreValue: number
    let size: { width: number; height: number }

    if (rand < 0.6) {
      // 小怪
      type = EnemyType.Small
      hp = 10
      speed = 2 + Math.random() * 2
      scoreValue = 10
      size = { width: 30, height: 30 }
    } else if (rand < 0.9) {
      // 中型敌人
      type = EnemyType.Medium
      hp = 30
      speed = 1.5 + Math.random()
      scoreValue = 30
      size = { width: 40, height: 40 }
    } else {
      // 大型敌人
      type = EnemyType.Large
      hp = 50
      speed = 1
      scoreValue = 50
      size = { width: 50, height: 50 }
    }

    enemies.value.push({
      id: generateId(),
      position: {
        x: Math.random() * (canvasWidth - 60) + 30,
        y: -50
      },
      size,
      active: true,
      type,
      hp,
      maxHp: hp,
      speed,
      score: scoreValue,
      pattern: Math.floor(Math.random() * 3)
    })
  }

  // 生成 Boss
  const spawnBoss = () => {
    const bossSize = 100
    enemies.value.push({
      id: generateId(),
      position: { x: canvasWidth / 2, y: -bossSize },
      size: { width: bossSize, height: bossSize },
      active: true,
      type: EnemyType.Boss,
      hp: 500,
      maxHp: 500,
      speed: 0.5,
      score: 1000,
      shootCooldown: 60,
      pattern: 0
    })
  }

  // 敌人射击
  const enemyShoot = (enemy: Enemy) => {
    if (enemy.type === EnemyType.Boss && enemy.shootCooldown !== undefined) {
      if (enemy.shootCooldown <= 0) {
        // Boss 发射三发子弹
        for (let i = -1; i <= 1; i++) {
          bullets.value.push({
            id: generateId(),
            position: { x: enemy.position.x + i * 20, y: enemy.position.y + 50 },
            size: { width: 6, height: 15 },
            active: true,
            speed: 5,
            damage: 20,
            isPlayerBullet: false
          })
        }
        enemy.shootCooldown = 90
      }
    }
  }

  // 创建爆炸效果
  const createExplosion = (position: { x: number; y: number }, size: number = 1) => {
    explosions.value.push({
      id: generateId(),
      position: { ...position },
      frame: 0,
      maxFrame: 20 // 增加到20帧，让爆炸持续更久
    })
  }

  // 碰撞检测 - 矩形碰撞
  const checkCollision = (rect1: any, rect2: any) => {
    return (
      rect1.position.x - rect1.size.width / 2 < rect2.position.x + rect2.size.width / 2 &&
      rect1.position.x + rect1.size.width / 2 > rect2.position.x - rect2.size.width / 2 &&
      rect1.position.y - rect1.size.height / 2 < rect2.position.y + rect2.size.height / 2 &&
      rect1.position.y + rect1.size.height / 2 > rect2.position.y - rect2.size.height / 2
    )
  }

  // 更新游戏状态
  const update = () => {
    // 暂停时不更新游戏逻辑
    if (isPaused.value) return

    if (gameStatus.value !== GameStatus.Playing) {
      // 调试：每60帧打印一次状态
      if (frameCount.value % 60 === 0) {
        console.log('Game not playing, status:', gameStatus.value)
      }
      return
    }

    frameCount.value++

    // 更新玩家 - 让飞机跟随触摸点
    if (isTouching.value) {
      const dx = touchPosition.x - player.position.x
      const dy = touchPosition.y - player.position.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      console.log('Moving player:', {
        playerPos: player.position,
        touchPos: touchPosition,
        distance,
        isTouching: isTouching.value
      })

      // 如果距离大于阈值，飞机向触摸点移动
      if (distance > 8) {
        const speed = player.speed * 2  // 增加移动速度
        player.position.x += (dx / distance) * speed
        player.position.y += (dy / distance) * speed
      }
    }

    // 边界限制
    const halfWidth = player.size.width / 2
    const halfHeight = player.size.height / 2
    player.position.x = Math.max(halfWidth, Math.min(canvasWidth - halfWidth, player.position.x))
    player.position.y = Math.max(halfHeight, Math.min(canvasHeight - halfHeight, player.position.y))

    if (player.shootCooldown > 0) player.shootCooldown--

    // 自动射击
    playerShoot()

    // 更新子弹
    bullets.value.forEach(bullet => {
      if (bullet.isPlayerBullet) {
        bullet.position.y -= bullet.speed
      } else {
        bullet.position.y += bullet.speed
      }
    })

    // 移除出界子弹
    bullets.value = bullets.value.filter(
      bullet =>
        bullet.position.y > -50 &&
        bullet.position.y < canvasHeight + 50 &&
        bullet.active
    )

    // 生成敌人 - 更频繁地生成
    if (frameCount.value % 40 === 0) {
      spawnEnemy()
    }

    // Boss 生成（分数达到一定程度）
    if (score.value >= 500 && score.value < 500 + 1000 && frameCount.value % 60 === 0) {
      const hasBoss = enemies.value.some(e => e.type === EnemyType.Boss)
      if (!hasBoss) {
        spawnBoss()
      }
    }

    // 更新敌人
    enemies.value.forEach(enemy => {
      // 移动
      if (enemy.type === EnemyType.Boss) {
        // Boss 缓慢进入屏幕
        if (enemy.position.y < 80) {
          enemy.position.y += enemy.speed
        } else {
          // Boss 左右移动
          enemy.position.x += Math.sin(frameCount.value * 0.02) * 2
        }
        if (enemy.shootCooldown !== undefined && enemy.shootCooldown > 0) {
          enemy.shootCooldown--
        }
        enemyShoot(enemy)
      } else {
        // 普通敌人移动
        enemy.position.y += enemy.speed

        // 不同移动模式
        if (enemy.pattern === 1) {
          enemy.position.x += Math.sin(frameCount.value * 0.05) * 2
        } else if (enemy.pattern === 2) {
          enemy.position.x += Math.cos(frameCount.value * 0.03) * 1.5
        }
      }

      // 边界限制
      enemy.position.x = Math.max(
        enemy.size.width / 2,
        Math.min(canvasWidth - enemy.size.width / 2, enemy.position.x)
      )
    })

    // 移除出界敌人
    enemies.value = enemies.value.filter(
      enemy => enemy.position.y < canvasHeight + 100 && enemy.active
    )

    // 碰撞检测
    // 子弹与敌人
    bullets.value.forEach(bullet => {
      if (!bullet.active || !bullet.isPlayerBullet) return

      enemies.value.forEach(enemy => {
        if (!enemy.active) return
        if (checkCollision(bullet, enemy)) {
          bullet.active = false
          enemy.hp -= bullet.damage

          if (enemy.hp <= 0) {
            enemy.active = false
            createExplosion(enemy.position, enemy.type === EnemyType.Boss ? 2 : 1)
            score.value += enemy.score
          }
        }
      })
    })

    // 敌人子弹与玩家
    bullets.value.forEach(bullet => {
      if (!bullet.active || bullet.isPlayerBullet) return
      if (checkCollision(bullet, player)) {
        bullet.active = false
        player.hp -= bullet.damage
        createExplosion(player.position, 0.5)

        if (player.hp <= 0) {
          player.active = false
          gameStatus.value = GameStatus.GameOver
        }
      }
    })

    // 敌人与玩家碰撞
    enemies.value.forEach(enemy => {
      if (!enemy.active) return
      if (checkCollision(enemy, player)) {
        enemy.active = false
        player.hp -= 30
        createExplosion(player.position, 1)

        if (player.hp <= 0) {
          player.active = false
          gameStatus.value = GameStatus.GameOver
        }
      }
    })

    // 清理不活跃实体
    bullets.value = bullets.value.filter(b => b.active)
    enemies.value = enemies.value.filter(e => e.active)

    // 更新爆炸效果
    explosions.value.forEach(exp => {
      exp.frame++
    })
    explosions.value = explosions.value.filter(exp => exp.frame < exp.maxFrame)

    // 胜利条件（击败 Boss）
    if (score.value >= 1500 && enemies.value.length === 0) {
      gameStatus.value = GameStatus.Victory
    }
  }

  return {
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
    update,
    generateId
  }
}
