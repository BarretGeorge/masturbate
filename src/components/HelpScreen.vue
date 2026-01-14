<template>
  <div class="help-screen">
    <div class="help-content">
      <button class="back-btn" @click="$emit('back')">
        <span>← 返回</span>
      </button>

      <h1 class="help-title">游戏说明</h1>

      <div class="help-sections">
        <div class="help-section">
          <h2>🎮 操作方法</h2>
          <div class="help-item">
            <div class="help-icon">👆</div>
            <div class="help-text">
              <strong>触摸/拖动</strong>
              <p>按住屏幕并拖动来控制飞机移动</p>
            </div>
          </div>
          <div class="help-item">
            <div class="help-icon">🖱️</div>
            <div class="help-text">
              <strong>鼠标控制</strong>
              <p>按住鼠标左键并拖动</p>
            </div>
          </div>
        </div>

        <div class="help-section">
          <h2>✈️ 玩家飞机</h2>
          <div class="help-item">
            <div class="help-icon">💚</div>
            <div class="help-text">
              <strong>自动射击</strong>
              <p>飞机会自动发射子弹，无需操作</p>
            </div>
          </div>
          <div class="help-item">
            <div class="help-icon">❤️</div>
            <div class="help-text">
              <strong>生命值</strong>
              <p>血量归零则游戏结束</p>
            </div>
          </div>
        </div>

        <div class="help-section">
          <h2>👾 敌人类型</h2>
          <div class="enemy-list">
            <div class="enemy-item">
              <div class="enemy-icon small">🟠</div>
              <div class="enemy-info">
                <strong>小怪</strong>
                <p>速度快，血量少，10分</p>
              </div>
            </div>
            <div class="enemy-item">
              <div class="enemy-icon medium">🟧</div>
              <div class="enemy-info">
                <strong>中型敌机</strong>
                <p>速度中等，30分</p>
              </div>
            </div>
            <div class="enemy-item">
              <div class="enemy-icon large">🔴</div>
              <div class="enemy-info">
                <strong>大型敌机</strong>
                <p>速度慢，血量高，50分</p>
              </div>
            </div>
            <div class="enemy-item">
              <div class="enemy-icon boss">👹</div>
              <div class="enemy-info">
                <strong>Boss</strong>
                <p>500分后出现，击败获得1000分</p>
              </div>
            </div>
          </div>
        </div>

        <div class="help-section">
          <h2>💡 游戏技巧</h2>
          <ul class="tips-list">
            <li>保持移动，不要停在原地</li>
            <li>优先攻击血量少的敌人</li>
            <li>注意躲避 Boss 的三发散弹</li>
            <li>敌人撞击会造成大量伤害</li>
            <li>击败 Boss 即可获得胜利</li>
          </ul>
        </div>

        <div class="help-section score-rewards">
          <h2>🏆 分数奖励</h2>
          <div class="score-table">
            <div class="score-row">
              <span>小怪</span>
              <span class="score-value">10 分</span>
            </div>
            <div class="score-row">
              <span>中型敌机</span>
              <span class="score-value">30 分</span>
            </div>
            <div class="score-row">
              <span>大型敌机</span>
              <span class="score-value">50 分</span>
            </div>
            <div class="score-row boss-score">
              <span>Boss</span>
              <span class="score-value">1000 分</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  back: []
}>()
</script>

<style scoped>
.help-screen {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #000428 0%, #004e92 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  overflow-y: auto;
  padding: 20px;
}

.help-content {
  max-width: 600px;
  width: 100%;
  color: white;
  position: relative;
}

.back-btn {
  position: absolute;
  top: -60px;
  left: 0;
  padding: 12px 25px;
  background: rgba(0, 255, 255, 0.2);
  border: 2px solid #00ffff;
  border-radius: 10px;
  color: #00ffff;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
  backdrop-filter: blur(10px);
}

.back-btn:hover {
  background: rgba(0, 255, 255, 0.4);
  transform: translateX(-5px);
}

.help-title {
  font-size: 42px;
  font-weight: bold;
  margin-bottom: 30px;
  text-align: center;
  background: linear-gradient(45deg, #00ff00, #00ffff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.help-sections {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.help-section {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
  padding: 20px;
  border: 1px solid rgba(0, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.help-section h2 {
  font-size: 24px;
  margin-bottom: 15px;
  color: #00ffff;
}

.help-item {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  align-items: flex-start;
}

.help-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.help-text strong {
  display: block;
  font-size: 18px;
  margin-bottom: 5px;
  color: #00ff00;
}

.help-text p {
  margin: 0;
  font-size: 14px;
  color: #aaa;
  line-height: 1.5;
}

.enemy-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.enemy-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}

.enemy-icon {
  font-size: 36px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}

.enemy-icon.small {
  background: rgba(255, 153, 0, 0.3);
}

.enemy-icon.medium {
  background: rgba(255, 102, 0, 0.3);
}

.enemy-icon.large {
  background: rgba(255, 51, 0, 0.3);
}

.enemy-icon.boss {
  background: rgba(255, 0, 102, 0.3);
}

.enemy-info {
  flex: 1;
}

.enemy-info strong {
  display: block;
  font-size: 18px;
  margin-bottom: 3px;
}

.enemy-info p {
  margin: 0;
  font-size: 13px;
  color: #aaa;
}

.tips-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li {
  padding: 10px 15px;
  margin-bottom: 8px;
  background: rgba(0, 255, 0, 0.1);
  border-left: 3px solid #00ff00;
  border-radius: 5px;
  font-size: 15px;
  line-height: 1.5;
}

.score-table {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.score-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.score-row.boss-score {
  background: rgba(255, 0, 102, 0.2);
  border: 2px solid #ff0066;
}

.score-value {
  font-size: 20px;
  font-weight: bold;
  color: #00ff00;
}

.boss-score .score-value {
  color: #ff0066;
}

@media (max-height: 700px) {
  .help-screen {
    padding: 10px;
  }

  .help-content {
    max-width: 100%;
  }

  .help-title {
    font-size: 32px;
  }

  .back-btn {
    position: relative;
    top: 0;
    margin-bottom: 15px;
  }
}
</style>
