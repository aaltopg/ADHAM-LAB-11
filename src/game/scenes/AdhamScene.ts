import Phaser from "phaser";
import { isGateUnlocked, REQUIRED_SHARDS } from "../rules";

type TouchState = { left: boolean; right: boolean; jump: boolean };

export class AdhamScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private spaceKey!: Phaser.Input.Keyboard.Key;
  private touch: TouchState = { left: false, right: false, jump: false };
  private shards = 0;
  private scoreText!: Phaser.GameObjects.Text;
  private gate!: Phaser.GameObjects.Rectangle;
  private completed = false;

  constructor() { super("AdhamScene"); }

  create() {
    const { width, height } = this.scale;
    const background = this.add.graphics();
    background.fillGradientStyle(0x111a3b, 0x111a3b, 0x080b19, 0x080b19, 1);
    background.fillRect(0, 0, width, height);
    for (let i = 0; i < 48; i++) {
      this.add.circle(Phaser.Math.Between(0, width), Phaser.Math.Between(20, 350), Phaser.Math.FloatBetween(1, 2.2), 0x7c8dff, 0.45);
    }

    const pixel = this.make.graphics({ x: 0, y: 0 });
    pixel.fillStyle(0xffffff).fillRect(0, 0, 4, 4);
    pixel.generateTexture("adham-solid", 4, 4);
    pixel.destroy();

    this.add.rectangle(width / 2, 504, width, 72, 0x151d3c).setStrokeStyle(2, 0x334477);
    this.physics.world.setBounds(0, 0, width, height);
    const ground = this.physics.add.staticImage(width / 2, 475, "adham-solid").setVisible(false);
    ground.setDisplaySize(width, 70).refreshBody();

    this.player = this.physics.add.sprite(90, 400, "adham-solid");
    this.player.setDisplaySize(34, 48).setTint(0x5ee7ff).setCollideWorldBounds(true).setBounce(0.02);
    // Arcade Body.setSize expects source-texture units, not display pixels.
    this.player.body?.setSize(28 / this.player.scaleX, 44 / this.player.scaleY);
    this.physics.add.collider(this.player, ground);

    const platform = this.physics.add.staticImage(475, 360, "adham-solid").setVisible(false);
    platform.setDisplaySize(180, 18).refreshBody();
    this.add.rectangle(475, 360, 180, 18, 0x344b80).setStrokeStyle(2, 0x5ee7ff);
    this.physics.add.collider(this.player, platform);

    for (let i = 0; i < REQUIRED_SHARDS; i++) {
      const x = 180 + i * 66;
      const y = i % 2 === 0 ? 410 : 310;
      const shard = this.add.circle(x, y, 11, 0xffd36a).setStrokeStyle(3, 0xfff0ad);
      this.physics.add.existing(shard, true);
      this.physics.add.overlap(this.player, shard, () => {
        shard.destroy();
        this.shards += 1;
        this.scoreText.setText(`SHARDS  ${this.shards}/${REQUIRED_SHARDS}`);
        this.events.emit("score", this.shards);
        if (isGateUnlocked(this.shards)) this.gate.setFillStyle(0x35e6ae);
      });
      this.tweens.add({ targets: shard, y: y - 8, duration: 850 + i * 35, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    }

    this.add.text(28, 24, "THE FIRST DISCOVERY", { fontFamily: "Arial", fontSize: "17px", color: "#9eafff", letterSpacing: 3 });
    this.scoreText = this.add.text(28, 54, `SHARDS  0/${REQUIRED_SHARDS}`, { fontFamily: "Arial", fontSize: "24px", color: "#ffffff", fontStyle: "bold" });
    this.gate = this.add.rectangle(900, 420, 46, 110, 0x333b5a).setStrokeStyle(4, 0x7d8bb9);
    this.add.text(900, 340, "EXIT", { fontFamily: "Arial", fontSize: "14px", color: "#d5ddff" }).setOrigin(0.5);
    this.physics.add.existing(this.gate, true);
    this.physics.add.overlap(this.player, this.gate, () => {
      if (isGateUnlocked(this.shards) && !this.completed) {
        this.completed = true;
        this.add.rectangle(480, 250, 600, 150, 0x10182f, 0.96).setStrokeStyle(3, 0x35e6ae);
        this.add.text(480, 235, "GATE UNLOCKED", { fontFamily: "Arial", fontSize: "34px", color: "#35e6ae", fontStyle: "bold" }).setOrigin(0.5);
        this.add.text(480, 280, "LEVEL 01 COMPLETE  •  NICE WORK, ADHAM", { fontFamily: "Arial", fontSize: "16px", color: "#ffffff" }).setOrigin(0.5);
        this.events.emit("complete");
      }
    });
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.spaceKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.add.text(480, 520, "MOVE  ◀ ▶     JUMP  ▲     COLLECT ALL 10", { fontFamily: "Arial", fontSize: "13px", color: "#7f8db8" }).setOrigin(0.5);
    this.game.events.emit("adham-scene-ready", this);
  }

  setTouchInput(direction: keyof TouchState, pressed: boolean) {
    if (direction === "jump") {
      if (pressed && !this.touch.jump) this.touch.jump = true;
      return;
    }
    this.touch[direction] = pressed;
  }

  update() {
    if (!this.player?.body || this.completed) return;
    const left = this.cursors.left?.isDown || this.touch.left;
    const right = this.cursors.right?.isDown || this.touch.right;
    const jump = Phaser.Input.Keyboard.JustDown(this.cursors.up!) || Phaser.Input.Keyboard.JustDown(this.spaceKey) || this.touch.jump;
    this.touch.jump = false;
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    if (left) body.setVelocityX(-230);
    else if (right) body.setVelocityX(230);
    else body.setVelocityX(0);
    if (jump && body.blocked.down) body.setVelocityY(-510);
  }
}
