/**
 * 游戏图形渲染模块 - 商业级 Canvas 绘图
 */

// 绘制玩家飞机
export function drawPlayer(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, frame: number = 0) {
  const scale = size / 100

  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  // 引擎火焰动画
  const flameScale = 0.8 + Math.sin(frame * 0.3) * 0.2

  // 引擎火焰 - 外层
  ctx.beginPath()
  ctx.fillStyle = 'rgba(255, 100, 0, 0.6)'
  ctx.moveTo(-8, 40)
  ctx.lineTo(0, 70 * flameScale)
  ctx.lineTo(8, 40)
  ctx.fill()

  // 引擎火焰 - 中层
  ctx.beginPath()
  ctx.fillStyle = 'rgba(255, 200, 0, 0.8)'
  ctx.moveTo(-5, 40)
  ctx.lineTo(0, 55 * flameScale)
  ctx.lineTo(5, 40)
  ctx.fill()

  // 引擎火焰 - 内核
  ctx.beginPath()
  ctx.fillStyle = '#fff'
  ctx.moveTo(-2, 40)
  ctx.lineTo(0, 45 * flameScale)
  ctx.lineTo(2, 40)
  ctx.fill()

  // 机身阴影
  ctx.beginPath()
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
  ctx.ellipse(0, 10, 12, 45, 0, 0, Math.PI * 2)
  ctx.fill()

  // 左翼
  ctx.beginPath()
  ctx.fillStyle = '#4a9'
  ctx.moveTo(-15, 20)
  ctx.lineTo(-45, 35)
  ctx.lineTo(-45, 40)
  ctx.lineTo(-15, 30)
  ctx.closePath()
  ctx.fill()

  // 左翼高光
  ctx.beginPath()
  ctx.strokeStyle = '#6cb'
  ctx.lineWidth = 2
  ctx.moveTo(-20, 24)
  ctx.lineTo(-40, 34)
  ctx.stroke()

  // 右翼
  ctx.beginPath()
  ctx.fillStyle = '#4a9'
  ctx.moveTo(15, 20)
  ctx.lineTo(45, 35)
  ctx.lineTo(45, 40)
  ctx.lineTo(15, 30)
  ctx.closePath()
  ctx.fill()

  // 右翼高光
  ctx.beginPath()
  ctx.strokeStyle = '#6cb'
  ctx.lineWidth = 2
  ctx.moveTo(20, 24)
  ctx.lineTo(40, 34)
  ctx.stroke()

  // 机身主体
  ctx.beginPath()
  const bodyGradient = ctx.createLinearGradient(-15, 0, 15, 0)
  bodyGradient.addColorStop(0, '#2a7')
  bodyGradient.addColorStop(0.5, '#5cb')
  bodyGradient.addColorStop(1, '#2a7')
  ctx.fillStyle = bodyGradient
  ctx.moveTo(0, -45)
  ctx.bezierCurveTo(-15, -20, -12, 30, 0, 45)
  ctx.bezierCurveTo(12, 30, 15, -20, 0, -45)
  ctx.fill()

  // 机身高光
  ctx.beginPath()
  ctx.strokeStyle = '#8ed'
  ctx.lineWidth = 3
  ctx.moveTo(0, -40)
  ctx.quadraticCurveTo(-5, 0, 0, 40)
  ctx.stroke()

  // 驾驶舱
  ctx.beginPath()
  ctx.fillStyle = '#3af'
  ctx.ellipse(0, -5, 8, 15, 0, 0, Math.PI * 2)
  ctx.fill()

  // 驾驶舱高光
  ctx.beginPath()
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
  ctx.ellipse(-3, -8, 3, 6, -0.3, 0, Math.PI * 2)
  ctx.fill()

  // 驾驶舱边框
  ctx.beginPath()
  ctx.strokeStyle = '#2cf'
  ctx.lineWidth = 2
  ctx.ellipse(0, -5, 8, 15, 0, 0, Math.PI * 2)
  ctx.stroke()

  // 机头
  ctx.beginPath()
  ctx.fillStyle = '#5cb'
  ctx.moveTo(0, -45)
  ctx.lineTo(-6, -35)
  ctx.lineTo(0, -30)
  ctx.lineTo(6, -35)
  ctx.closePath()
  ctx.fill()

  // 尾翼
  ctx.beginPath()
  ctx.fillStyle = '#4a9'
  ctx.moveTo(-8, 35)
  ctx.lineTo(-20, 50)
  ctx.lineTo(-8, 45)
  ctx.lineTo(0, 40)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.fillStyle = '#4a9'
  ctx.moveTo(8, 35)
  ctx.lineTo(20, 50)
  ctx.lineTo(8, 45)
  ctx.lineTo(0, 40)
  ctx.closePath()
  ctx.fill()

  // 装饰线
  ctx.strokeStyle = '#6cb'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(-10, 0)
  ctx.lineTo(-15, 25)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(10, 0)
  ctx.lineTo(15, 25)
  ctx.stroke()

  ctx.restore()
}

// 绘制小敌人
export function drawSmallEnemy(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, frame: number = 0) {
  const scale = size / 50
  const wobble = Math.sin(frame * 0.1) * 3

  ctx.save()
  ctx.translate(x, y + wobble)
  ctx.scale(scale, scale)

  // 阴影
  ctx.beginPath()
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
  ctx.ellipse(0, 5, 18, 12, 0, 0, Math.PI * 2)
  ctx.fill()

  // 身体
  ctx.beginPath()
  const bodyGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 20)
  bodyGradient.addColorStop(0, '#f80')
  bodyGradient.addColorStop(1, '#c40')
  ctx.fillStyle = bodyGradient
  ctx.arc(0, 0, 18, 0, Math.PI * 2)
  ctx.fill()

  // 眼睛
  ctx.beginPath()
  ctx.fillStyle = '#fff'
  ctx.arc(-6, -3, 6, 0, Math.PI * 2)
  ctx.arc(6, -3, 6, 0, Math.PI * 2)
  ctx.fill()

  ctx.beginPath()
  ctx.fillStyle = '#000'
  ctx.arc(-6, -3, 3, 0, Math.PI * 2)
  ctx.arc(6, -3, 3, 0, Math.PI * 2)
  ctx.fill()

  // 嘴巴
  ctx.beginPath()
  ctx.strokeStyle = '#800'
  ctx.lineWidth = 3
  ctx.arc(0, 5, 8, 0.2, Math.PI - 0.2)
  ctx.stroke()

  // 触角
  ctx.strokeStyle = '#c40'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(-10, -12)
  ctx.lineTo(-15, -20)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(10, -12)
  ctx.lineTo(15, -20)
  ctx.stroke()

  // 触角尖端
  ctx.fillStyle = '#f80'
  ctx.beginPath()
  ctx.arc(-15, -20, 3, 0, Math.PI * 2)
  ctx.arc(15, -20, 3, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

// 绘制中型敌人
export function drawMediumEnemy(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, frame: number = 0) {
  const scale = size / 70
  const wobble = Math.sin(frame * 0.08) * 4

  ctx.save()
  ctx.translate(x, y + wobble)
  ctx.scale(scale, scale)

  // 阴影
  ctx.beginPath()
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
  ctx.ellipse(0, 8, 25, 18, 0, 0, Math.PI * 2)
  ctx.fill()

  // 身体 - 六边形
  ctx.beginPath()
  ctx.fillStyle = '#a0a'
  ctx.moveTo(0, -30)
  ctx.lineTo(25, -15)
  ctx.lineTo(25, 15)
  ctx.lineTo(0, 30)
  ctx.lineTo(-25, 15)
  ctx.lineTo(-25, -15)
  ctx.closePath()
  ctx.fill()

  // 身体纹理
  ctx.beginPath()
  ctx.strokeStyle = '#c0c'
  ctx.lineWidth = 3
  ctx.moveTo(-20, -10)
  ctx.lineTo(20, 10)
  ctx.moveTo(20, -10)
  ctx.lineTo(-20, 10)
  ctx.stroke()

  // 眼睛 - 发光
  ctx.beginPath()
  ctx.fillStyle = '#f0f'
  ctx.shadowColor = '#f0f'
  ctx.shadowBlur = 15
  ctx.arc(-8, -5, 8, 0, Math.PI * 2)
  ctx.arc(8, -5, 8, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0

  // 瞳孔
  ctx.beginPath()
  ctx.fillStyle = '#000'
  ctx.arc(-8, -5, 4, 0, Math.PI * 2)
  ctx.arc(8, -5, 4, 0, Math.PI * 2)
  ctx.fill()

  // 利齿
  ctx.fillStyle = '#fff'
  for (let i = 0; i < 5; i++) {
    ctx.beginPath()
    ctx.moveTo(-12 + i * 6, 15)
    ctx.lineTo(-9 + i * 6, 25)
    ctx.lineTo(-6 + i * 6, 15)
    ctx.fill()
  }

  // 装饰刺
  ctx.fillStyle = '#808'
  const spikes = [-25, 0, 25]
  spikes.forEach(sx => {
    ctx.beginPath()
    ctx.moveTo(sx, -15)
    ctx.lineTo(sx, -30)
    ctx.lineTo(sx + 5, -15)
    ctx.fill()
  })

  ctx.restore()
}

// 绘制大型敌人
export function drawLargeEnemy(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, frame: number = 0) {
  const scale = size / 90
  const wobble = Math.sin(frame * 0.06) * 5

  ctx.save()
  ctx.translate(x, y + wobble)
  ctx.scale(scale, scale)

  // 阴影
  ctx.beginPath()
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)'
  ctx.ellipse(0, 10, 35, 25, 0, 0, Math.PI * 2)
  ctx.fill()

  // 外壳
  ctx.beginPath()
  const shellGradient = ctx.createRadialGradient(0, 0, 10, 0, 0, 40)
  shellGradient.addColorStop(0, '#f44')
  shellGradient.addColorStop(0.7, '#a00')
  shellGradient.addColorStop(1, '#600')
  ctx.fillStyle = shellGradient
  ctx.arc(0, 0, 40, 0, Math.PI * 2)
  ctx.fill()

  // 外壳纹理
  ctx.strokeStyle = '#800'
  ctx.lineWidth = 2
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2
    ctx.beginPath()
    ctx.arc(0, 0, 30, angle, angle + 0.3)
    ctx.stroke()
  }

  // 核心 - 发光
  const pulse = 0.8 + Math.sin(frame * 0.1) * 0.2
  ctx.beginPath()
  ctx.fillStyle = `rgba(255, 100, 0, ${pulse})`
  ctx.shadowColor = '#f80'
  ctx.shadowBlur = 20
  ctx.arc(0, 0, 15, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0

  // 眼睛
  ctx.beginPath()
  ctx.fillStyle = '#ff0'
  ctx.shadowColor = '#ff0'
  ctx.shadowBlur = 10
  ctx.arc(-12, -8, 10, 0, Math.PI * 2)
  ctx.arc(12, -8, 10, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0

  ctx.beginPath()
  ctx.fillStyle = '#000'
  ctx.arc(-12, -8, 5, 0, Math.PI * 2)
  ctx.arc(12, -8, 5, 0, Math.PI * 2)
  ctx.fill()

  // 嘴部
  ctx.beginPath()
  ctx.fillStyle = '#300'
  ctx.ellipse(0, 15, 20, 12, 0, 0, Math.PI * 2)
  ctx.fill()

  // 牙齿
  ctx.fillStyle = '#fff'
  for (let i = 0; i < 6; i++) {
    const tx = -15 + i * 6
    ctx.beginPath()
    ctx.moveTo(tx, 12)
    ctx.lineTo(tx + 3, 22)
    ctx.lineTo(tx + 6, 12)
    ctx.fill()
  }

  ctx.restore()
}

// 绘制 Boss
export function drawBoss(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, frame: number = 0) {
  const scale = size / 150
  const wobble = Math.sin(frame * 0.05) * 6

  ctx.save()
  ctx.translate(x, y + wobble)
  ctx.scale(scale, scale)

  // 大阴影
  ctx.beginPath()
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
  ctx.ellipse(0, 20, 70, 30, 0, 0, Math.PI * 2)
  ctx.fill()

  // 能量场
  const energyPulse = 0.5 + Math.sin(frame * 0.08) * 0.3
  ctx.beginPath()
  ctx.strokeStyle = `rgba(255, 0, 100, ${energyPulse})`
  ctx.lineWidth = 4
  ctx.shadowColor = '#f0f'
  ctx.shadowBlur = 30
  ctx.arc(0, 0, 75, 0, Math.PI * 2)
  ctx.stroke()
  ctx.shadowBlur = 0

  // 主体
  ctx.beginPath()
  const bodyGradient = ctx.createRadialGradient(0, -20, 10, 0, 0, 60)
  bodyGradient.addColorStop(0, '#f0f')
  bodyGradient.addColorStop(0.5, '#a0a')
  bodyGradient.addColorStop(1, '#400040')
  ctx.fillStyle = bodyGradient
  ctx.arc(0, 0, 60, 0, Math.PI * 2)
  ctx.fill()

  // 装甲板
  ctx.beginPath()
  ctx.fillStyle = '#606'
  ctx.arc(0, 0, 60, 0, Math.PI * 2)
  ctx.clip()

  // 绘制装甲纹理
  ctx.strokeStyle = '#808'
  ctx.lineWidth = 4
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + frame * 0.01
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(Math.cos(angle) * 60, Math.sin(angle) * 60)
    ctx.stroke()
  }

  ctx.restore() // Remove clip

  ctx.save()
  ctx.translate(x, y + wobble)
  ctx.scale(scale, scale)

  // 核心反应堆 - 脉动
  const corePulse = 1 + Math.sin(frame * 0.15) * 0.2
  ctx.beginPath()
  ctx.fillStyle = '#f00'
  ctx.shadowColor = '#f00'
  ctx.shadowBlur = 40
  ctx.arc(0, 0, 20 * corePulse, 0, Math.PI * 2)
  ctx.fill()

  ctx.beginPath()
  ctx.fillStyle = '#ff0'
  ctx.arc(0, 0, 12 * corePulse, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0

  // 多眼
  const eyePositions = [
    { x: -25, y: -20, size: 12 },
    { x: 25, y: -20, size: 12 },
    { x: -15, y: 10, size: 10 },
    { x: 15, y: 10, size: 10 },
  ]

  eyePositions.forEach((eye, i) => {
    const blink = Math.sin(frame * 0.1 + i) > 0.9 ? 0.2 : 1

    // 眼白
    ctx.beginPath()
    ctx.fillStyle = '#fff'
    ctx.shadowColor = '#fff'
    ctx.shadowBlur = 10
    ctx.ellipse(eye.x, eye.y, eye.size, eye.size * blink, 0, 0, Math.PI * 2)
    ctx.fill()

    // 瞳孔
    ctx.beginPath()
    ctx.fillStyle = '#f00'
    ctx.shadowBlur = 0
    ctx.arc(eye.x, eye.y, eye.size * 0.5, 0, Math.PI * 2)
    ctx.fill()

    // 瞳孔高光
    ctx.beginPath()
    ctx.fillStyle = '#fff'
    ctx.arc(eye.x - 3, eye.y - 3, 3, 0, Math.PI * 2)
    ctx.fill()
  })

  // 炮台
  ctx.fillStyle = '#505'
  const turretAngle = Math.sin(frame * 0.05) * 0.3

  // 左炮
  ctx.save()
  ctx.translate(-40, 20)
  ctx.rotate(turretAngle)
  ctx.fillRect(-8, -5, 30, 10)
  ctx.fillStyle = '#808'
  ctx.beginPath()
  ctx.arc(0, 0, 12, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // 右炮
  ctx.save()
  ctx.translate(40, 20)
  ctx.rotate(-turretAngle)
  ctx.fillRect(-22, -5, 30, 10)
  ctx.fillStyle = '#808'
  ctx.beginPath()
  ctx.arc(0, 0, 12, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  // 翅膀
  const wingFlap = Math.sin(frame * 0.1) * 10

  ctx.fillStyle = '#707'
  ctx.beginPath()
  ctx.moveTo(-55, 0)
  ctx.lineTo(-75, -20 + wingFlap)
  ctx.lineTo(-70, 10 + wingFlap)
  ctx.lineTo(-50, 10)
  ctx.closePath()
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(55, 0)
  ctx.lineTo(75, -20 + wingFlap)
  ctx.lineTo(70, 10 + wingFlap)
  ctx.lineTo(50, 10)
  ctx.closePath()
  ctx.fill()

  // 翅膀装饰
  ctx.strokeStyle = '#909'
  ctx.lineWidth = 3
  ctx.stroke()

  ctx.restore()
}

// 绘制子弹 - 玩家（能量脉冲）
export function drawPlayerBullet(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) {
  ctx.save()
  ctx.translate(x, y)

  // 强烈的外发光
  ctx.shadowColor = '#0f0'
  ctx.shadowBlur = 25

  // 能量场 - 外层
  const outerGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, height)
  outerGradient.addColorStop(0, 'rgba(0, 255, 100, 0.8)')
  outerGradient.addColorStop(0.3, 'rgba(0, 255, 0, 0.5)')
  outerGradient.addColorStop(1, 'rgba(0, 255, 0, 0)')
  ctx.fillStyle = outerGradient
  ctx.fillRect(-width * 2, -height, width * 4, height * 2)

  // 能量核心 - 中层
  ctx.shadowBlur = 15
  const coreGradient = ctx.createLinearGradient(0, -height/2, 0, height/2)
  coreGradient.addColorStop(0, 'rgba(200, 255, 200, 0)')
  coreGradient.addColorStop(0.3, '#0f0')
  coreGradient.addColorStop(0.7, '#0f0')
  coreGradient.addColorStop(1, 'rgba(200, 255, 200, 0)')
  ctx.fillStyle = coreGradient
  ctx.fillRect(-width/2, -height/2, width, height)

  // 高亮核心 - 内层
  ctx.shadowBlur = 8
  ctx.shadowColor = '#fff'
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.ellipse(0, 0, width/3, height/3, 0, 0, Math.PI * 2)
  ctx.fill()

  // 能量拖尾
  ctx.shadowBlur = 20
  ctx.shadowColor = '#0f0'
  for (let i = 0; i < 3; i++) {
    const tailY = height/2 + i * 8
    const tailAlpha = 0.5 - i * 0.15
    const tailWidth = width * (1 - i * 0.2)
    ctx.fillStyle = `rgba(0, 255, 100, ${tailAlpha})`
    ctx.beginPath()
    ctx.ellipse(0, tailY, tailWidth/2, 6 + i * 2, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

// 绘制子弹 - 敌人（暗影弹）
export function drawEnemyBullet(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) {
  ctx.save()
  ctx.translate(x, y)

  // 强烈的外发光
  ctx.shadowColor = '#f00'
  ctx.shadowBlur = 25

  // 能量场 - 外层
  const outerGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, height * 1.2)
  outerGradient.addColorStop(0, 'rgba(255, 50, 50, 0.8)')
  outerGradient.addColorStop(0.3, 'rgba(255, 0, 0, 0.5)')
  outerGradient.addColorStop(1, 'rgba(255, 0, 0, 0)')
  ctx.fillStyle = outerGradient
  ctx.fillRect(-width * 2, -height * 1.2, width * 4, height * 2.4)

  // 能量核心 - 菱形
  ctx.shadowBlur = 15
  ctx.fillStyle = '#f00'
  ctx.beginPath()
  ctx.moveTo(0, -height/2)
  ctx.lineTo(width/2, 0)
  ctx.lineTo(0, height/2)
  ctx.lineTo(-width/2, 0)
  ctx.closePath()
  ctx.fill()

  // 内核高亮
  ctx.shadowBlur = 10
  ctx.shadowColor = '#ff0'
  ctx.fillStyle = '#ff0'
  ctx.beginPath()
  ctx.moveTo(0, -height/4)
  ctx.lineTo(width/4, 0)
  ctx.lineTo(0, height/4)
  ctx.lineTo(-width/4, 0)
  ctx.closePath()
  ctx.fill()

  // 能量环
  ctx.shadowBlur = 15
  ctx.shadowColor = '#f00'
  ctx.strokeStyle = 'rgba(255, 0, 0, 0.6)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.ellipse(0, 0, width, height/3, 0, 0, Math.PI * 2)
  ctx.stroke()

  // 拖尾粒子
  for (let i = 0; i < 3; i++) {
    const trailY = height/2 + i * 6
    const trailSize = 4 - i
    ctx.fillStyle = `rgba(255, ${100 - i * 30}, 0, ${0.6 - i * 0.15})`
    ctx.beginPath()
    ctx.arc(0, trailY, trailSize, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}
