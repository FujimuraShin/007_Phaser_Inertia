class MyGame extends Phaser.Scene {
  constructor() {
    super({ key: 'MyGame' });
  }

  preload() {
    this.load.image('player', 'assets/tako.jpg');
  }

  create() {
    // プレイヤー
    this.player = this.physics.add.sprite(100, 100, 'player');
    this.player.setScale(0.2);
    this.player.setCollideWorldBounds(true);

    // 慣性を作る設定
    this.player.setDamping(true);  // 減速（ドラッグ）を有効化
    this.player.setDrag(0.98);     // 減速率（0～1の割合）
    this.player.setMaxVelocity(100); // 最大速度
  }

  update() {
    const cursors = this.input.keyboard.createCursorKeys();

    if (cursors.left.isDown) {
      this.player.setAccelerationX(-600); // 左に加速
    } else if (cursors.right.isDown) {
      this.player.setAccelerationX(600); // 右に加速
    } else {
      this.player.setAccelerationX(0); // キーを離したら加速をやめる
    }

    if (cursors.up.isDown) {
      this.player.setAccelerationY(-600);
    } else if (cursors.down.isDown) {
      this.player.setAccelerationY(600);
    } else {
      this.player.setAccelerationY(0);
    }
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 }, // 重力なし（上から落ちないように）
      debug: true
    }
  },
  scene: MyGame
};

new Phaser.Game(config);
