// 游戏实体位置
export interface Position {
  x: number
  y: number
}

// 游戏实体尺寸
export interface Size {
  width: number
  height: number
}

// 游戏实体基础接口
export interface GameObject {
  id: string
  position: Position
  size: Size
  active: boolean
}

// 玩家飞机
export interface Player extends GameObject {
  hp: number
  maxHp: number
  speed: number
  shootCooldown: number
  score: number
}

// 子弹
export interface Bullet extends GameObject {
  speed: number
  damage: number
  isPlayerBullet: boolean
}

// 敌人类型
export enum EnemyType {
  Small = 'small',
  Medium = 'medium',
  Large = 'large',
  Boss = 'boss'
}

// 敌人
export interface Enemy extends GameObject {
  type: EnemyType
  hp: number
  maxHp: number
  speed: number
  score: number
  shootCooldown?: number
  pattern?: number // 移动模式
}

// 爆炸效果
export interface Explosion {
  id: string
  position: Position
  frame: number
  maxFrame: number
}

// 游戏状态
export enum GameStatus {
  Menu = 'menu',
  Playing = 'playing',
  Paused = 'paused',
  GameOver = 'gameover',
  Victory = 'victory'
}

// 游戏配置
export interface GameConfig {
  canvasWidth: number
  canvasHeight: number
  playerSpeed: number
  bulletSpeed: number
  enemySpawnInterval: number
  bossSpawnScore: number
}
