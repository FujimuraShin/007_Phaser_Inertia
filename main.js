class MyGame extends Phaser.Scene {
  constructor() {
    super({ key: 'MyGame' });
  }

  preload() {
    this.load.image('player', 'assets/tako.jpg');
    this.load.image('player_kame', 'assets/kame.jpg');
  }

  create() {
    // プレイヤー、たこさん
    this.player = this.physics.add.sprite(100, 100, 'player');
    this.player.setScale(0.1);
    this.player.setCollideWorldBounds(true);
    //衝突した時の処理
    this.player.setBounce(0.8);

    // 慣性を作る設定
    this.player.setDamping(true);  // 減速（ドラッグ）を有効化
    this.player.setDrag(0.98);     // 減速率（0～1の割合）
    this.player.setMaxVelocity(100); // 最大速度


    // プレイヤー、かめさん
    this.player_kame = this.physics.add.sprite(600, 100, 'player_kame');
    this.player_kame.setScale(0.4);
    this.player_kame.setCollideWorldBounds(true);
    //衝突した時の処理
    this.player_kame.setBounce(0.8);

    // 慣性を作る設定
    this.player_kame.setDamping(true);  // 減速（ドラッグ）を有効化
    this.player_kame.setDrag(0.98);     // 減速率（0～1の割合）
    this.player_kame.setMaxVelocity(100); // 最大速度


    // 衝突判定
      // 衝突判定
        this.physics.add.collider(this.player, this.player_kame, () => {
            console.log('衝突しました！');
        });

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
      gravity: { y: 1.0 }, // 重力なし（上から落ちないように）
      debug: true
    }
  },
  scene: MyGame
};

new Phaser.Game(config);
