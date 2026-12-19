import Phaser from "phaser";
import { isGateUnlocked, REQUIRED_SHARDS } from "../rules";
import { getSceneLayout } from "../layout";
import { updateJumpAssist } from "../jumpAssist";

type TouchState = { left: boolean; right: boolean; jump: boolean };
export type AdhamSceneSnapshot = { shards: number; xRatio: number; yRatio: number; velocityX: number; velocityY: number; facingLeft: boolean };

export class AdhamScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private spaceKey!: Phaser.Input.Keyboard.Key;
  private touch: TouchState = { left: false, right: false, jump: false };
  private shards = 0;
  private readonly initialSnapshot?: AdhamSceneSnapshot;
  private scoreText!: Phaser.GameObjects.Text;
  private gate!: Phaser.GameObjects.Rectangle;
  private completed = false;
  private movingMs = 0;
  private airborne = false;
  private coyoteMs = 0;
  private jumpBufferMs = 0;
  private resizeHandler!: (size: Phaser.Structs.Size) => void;
  private loadErrorHandler!: (file: Phaser.Loader.File) => void;

  constructor(snapshot?: AdhamSceneSnapshot) {
    super("AdhamScene");
    this.initialSnapshot = snapshot;
  }

  getSnapshot(): AdhamSceneSnapshot {
    const { width, height } = this.scale;
    return {
      shards: this.shards,
      xRatio: Phaser.Math.Clamp(this.player.x / width, 0, 1),
      yRatio: Phaser.Math.Clamp(this.player.y / height, 0, 1),
      velocityX: (this.player.body as Phaser.Physics.Arcade.Body).velocity.x,
      velocityY: (this.player.body as Phaser.Physics.Arcade.Body).velocity.y,
      facingLeft: this.player.flipX,
    };
  }

  preload() {
    this.loadErrorHandler = (file: Phaser.Loader.File) => {
      this.game.events.emit("adham-load-error", { key: file.key, type: file.type });
    };
    this.load.on("loaderror", this.loadErrorHandler);
    for (const name of ["idle", "walk", "run", "jump"]) {
      this.load.spritesheet(`adham-${name}`, `/assets/adham-${name}.png`, { frameWidth: 192, frameHeight: 320 });
    }
  }

  create() {
    this.load.off("loaderror", this.loadErrorHandler);
    const { width, height } = this.scale;
    const layout = getSceneLayout(width, height);
    const heroHeight = layout.portrait ? 150 : 100;
    const heroWidth = heroHeight * (192 / 320);
    for (const [name, frames, rate] of [["idle", 6, 5], ["walk", 8, 9], ["run", 8, 12]] as const) {
      const key = `adham-${name}`;
      if (!this.anims.exists(key)) this.anims.create({ key, frames: this.anims.generateFrameNumbers(key, { start: 0, end: frames - 1 }), frameRate: rate, repeat: -1 });
    }
    this.shards = Phaser.Math.Clamp(Math.floor(this.initialSnapshot?.shards ?? 0), 0, REQUIRED_SHARDS);
    const snapshot = this.initialSnapshot;
    const playerStart = snapshot
      ? {
          x: Phaser.Math.Clamp((Number.isFinite(snapshot.xRatio) ? snapshot.xRatio : .1) * width, heroWidth / 2 + 8, width - heroWidth / 2 - 8),
          y: Phaser.Math.Clamp((Number.isFinite(snapshot.yRatio) ? snapshot.yRatio : .5) * height, heroHeight / 2 + 24, layout.groundTopY - heroHeight / 2),
        }
      : layout.playerStart;
    const background = this.add.graphics();
    background.fillGradientStyle(0x263d60, 0x263d60, 0x0b1020, 0x0b1020, 1);
    background.fillRect(0, 0, width, height);

    const canyon = this.add.graphics();
    canyon.fillStyle(0xd9a66b, 0.12);
    canyon.fillCircle(width * 0.74, height * 0.34, layout.portrait ? 104 : 82);
    canyon.fillStyle(0x1a2a44, 0.96);
    canyon.beginPath();
    canyon.moveTo(0, height * 0.22);
    canyon.lineTo(width * 0.18, height * 0.31);
    canyon.lineTo(width * 0.33, height * 0.48);
    canyon.lineTo(width * 0.2, height * 0.62);
    canyon.lineTo(0, height * 0.69);
    canyon.closePath();
    canyon.fillPath();
    canyon.beginPath();
    canyon.moveTo(width, height * 0.18);
    canyon.lineTo(width * 0.83, height * 0.3);
    canyon.lineTo(width * 0.68, height * 0.47);
    canyon.lineTo(width * 0.81, height * 0.61);
    canyon.lineTo(width, height * 0.68);
    canyon.closePath();
    canyon.fillPath();
    canyon.lineStyle(2, 0xd9a66b, 0.25);
    canyon.lineBetween(0, height * 0.69, width * 0.2, height * 0.62);
    canyon.lineBetween(width, height * 0.68, width * 0.81, height * 0.61);

    // Painted rock faces and light traces stay behind the playable objects.
    const details = this.add.graphics();
    details.fillStyle(0x354963, 0.5);
    details.fillTriangle(0, height * 0.25, width * 0.18, height * 0.34, width * 0.07, height * 0.49);
    details.fillTriangle(width, height * 0.22, width * 0.83, height * 0.34, width * 0.95, height * 0.51);
    details.lineStyle(2, 0x8dd9e8, 0.24);
    for (let i = 0; i < 4; i++) {
      const y = height * (0.39 + i * 0.055);
      details.lineBetween(0, y, width * (0.1 + i * 0.025), y + height * 0.025);
      details.lineBetween(width, y, width * (0.9 - i * 0.025), y + height * 0.025);
    }
    details.lineStyle(1, 0xffc66b, 0.25);
    details.strokeEllipse(width * 0.74, height * 0.34, layout.portrait ? 230 : 180, layout.portrait ? 230 : 180);

    const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    const starCount = deviceMemory <= 2 ? 10 : layout.portrait ? 16 : 24;
    for (let i = 0; i < starCount; i++) {
      this.add.circle(Phaser.Math.Between(0, width), Phaser.Math.Between(20, height - 100), Phaser.Math.FloatBetween(1, 2), 0xb0e5ff, 0.38);
    }

    if (!this.textures.exists("adham-solid")) {
      const pixel = this.make.graphics({ x: 0, y: 0 });
      pixel.fillStyle(0xffffff).fillRect(0, 0, 4, 4);
      pixel.generateTexture("adham-solid", 4, 4);
      pixel.destroy();
    }

    this.add.rectangle(width / 2, layout.groundCenterY, width, 72, 0x1a2a44).setStrokeStyle(2, 0x263d60);
    const groundLights = this.add.graphics();
    groundLights.lineStyle(2, 0x00d7e8, 0.35);
    groundLights.lineBetween(0, layout.groundTopY + 9, width, layout.groundTopY + 9);
    for (let x = 16; x < width; x += 38) {
      groundLights.lineStyle(2, 0x7895aa, 0.35);
      groundLights.lineBetween(x, layout.groundTopY + 19, x + 10, layout.groundTopY + 28);
    }
    this.physics.world.setBounds(0, 0, width, height);
    const ground = this.physics.add.staticImage(width / 2, layout.groundCenterY, "adham-solid").setVisible(false);
    ground.setDisplaySize(width, 70).refreshBody();

    this.player = this.physics.add.sprite(layout.playerStart.x, layout.playerStart.y, "adham-idle");
    this.player.setPosition(playerStart.x, playerStart.y).setDisplaySize(heroWidth, heroHeight).setCollideWorldBounds(true).setBounce(0.02);
    if (snapshot) {
      const body = this.player.body as Phaser.Physics.Arcade.Body;
      body.setVelocityX(Phaser.Math.Clamp(Number.isFinite(snapshot.velocityX) ? snapshot.velocityX : 0, -230, 230));
      body.setVelocityY(Phaser.Math.Clamp(Number.isFinite(snapshot.velocityY) ? snapshot.velocityY : 0, -510, 510));
      this.player.setFlipX(snapshot.facingLeft === true);
    }
    // Arcade Body.setSize expects source-texture units, not display pixels.
    this.player.body?.setSize(100, 300, true);
    this.player.anims.play("adham-idle");
    this.movingMs = this.initialSnapshot && Math.abs(this.initialSnapshot.velocityX) > 0 ? 180 : 0;
    this.airborne = false;
    this.physics.add.collider(this.player, ground);

    const platform = this.physics.add.staticImage(layout.platform.x, layout.platform.y, "adham-solid").setVisible(false);
    platform.setDisplaySize(layout.platform.width, 18).refreshBody();
    this.add.rectangle(layout.platform.x, layout.platform.y, layout.platform.width, 18, 0x263d60).setStrokeStyle(2, 0x00d7e8);
    this.physics.add.collider(this.player, platform);

    this.resizeHandler = (size) => {
      if (!this.player?.body) return;
      const next = getSceneLayout(size.width, size.height);
      const body = this.player.body as Phaser.Physics.Arcade.Body;
      body.setBoundsRectangle(new Phaser.Geom.Rectangle(0, 0, size.width, size.height));
      const heroHeight = next.portrait ? 150 : 100;
      const heroWidth = heroHeight * (192 / 320);
      this.player.setDisplaySize(heroWidth, heroHeight);
      this.physics.world.setBounds(0, 0, size.width, size.height);
      ground.setPosition(size.width / 2, next.groundCenterY).setDisplaySize(size.width, 70).refreshBody();
      platform.setPosition(next.platform.x, next.platform.y).setDisplaySize(next.platform.width, 18).refreshBody();
      this.player.x = Phaser.Math.Clamp(this.player.x / width * size.width, heroWidth / 2 + 8, size.width - heroWidth / 2 - 8);
      this.player.y = Phaser.Math.Clamp(this.player.y / height * size.height, heroHeight / 2 + 24, next.groundTopY - heroHeight / 2);
      this.gate.setPosition(next.gate.x, next.gate.y);
    };
    this.scale.on(Phaser.Scale.Events.RESIZE, this.resizeHandler);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Phaser.Scale.Events.RESIZE, this.resizeHandler);
      this.clearTouchInput();
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (let i = 0; i < REQUIRED_SHARDS; i++) {
      if (i < this.shards) continue;
      const { x, y } = layout.shards[i];
      const shard = this.add.circle(x, y, 11, 0xffc66b).setStrokeStyle(3, 0xffe7ad);
      this.physics.add.existing(shard, true);
      this.physics.add.overlap(this.player, shard, () => {
        shard.destroy();
        this.shards += 1;
        this.scoreText.setText(`SHARDS  ${this.shards}/${REQUIRED_SHARDS}`);
        this.events.emit("score", this.shards);
        if (isGateUnlocked(this.shards)) this.gate.setFillStyle(0x64dca9);
      });
      if (!reduceMotion) {
        this.tweens.add({ targets: shard, y: y - 8, duration: 850 + i * 35, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      }
    }

    this.add.text(28, 24, "WADI GATE · FIRST DISCOVERY", { fontFamily: "Arial", fontSize: "17px", color: "#b0e5ff", letterSpacing: 3 });
    this.scoreText = this.add.text(28, 54, `SHARDS  ${this.shards}/${REQUIRED_SHARDS}`, { fontFamily: "Arial", fontSize: "24px", color: "#ffffff", fontStyle: "bold" });
    this.gate = this.add.rectangle(layout.gate.x, layout.gate.y, 46, 110, this.shards >= REQUIRED_SHARDS ? 0x64dca9 : 0x1a2a44).setStrokeStyle(4, 0xba29e2);
    this.add.text(layout.gate.x, layout.gate.y - 80, "EXIT", { fontFamily: "Arial", fontSize: "14px", color: "#d5ddff" }).setOrigin(0.5);
    this.physics.add.existing(this.gate, true);
    this.physics.add.overlap(this.player, this.gate, () => {
      if (isGateUnlocked(this.shards) && !this.completed) {
        this.completed = true;
        this.clearTouchInput();
        this.player.setVelocity(0, 0);
        this.player.anims.stop();
        const messageWidth = Math.min(width * 0.88, 600);
        const messageHeight = layout.portrait ? 190 : 150;
        this.add.rectangle(width / 2, height / 2, messageWidth, messageHeight, 0x10182f, 0.96).setStrokeStyle(3, 0x35e6ae);
        this.add.text(width / 2, height / 2 - 18, "GATE UNLOCKED", { fontFamily: "Arial", fontSize: layout.portrait ? "30px" : "34px", color: "#35e6ae", fontStyle: "bold" }).setOrigin(0.5);
        this.add.text(width / 2, height / 2 + 28, "LEVEL 01 COMPLETE  •  NICE WORK, ADHAM", { fontFamily: "Arial", fontSize: layout.portrait ? "14px" : "16px", color: "#ffffff" }).setOrigin(0.5);
        this.events.emit("complete");
      }
    });
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.input.keyboard?.addCapture([Phaser.Input.Keyboard.KeyCodes.LEFT, Phaser.Input.Keyboard.KeyCodes.RIGHT,
      Phaser.Input.Keyboard.KeyCodes.UP, Phaser.Input.Keyboard.KeyCodes.SPACE]);
    this.spaceKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.add.text(width / 2, height - 20, "MOVE  ◀ ▶     JUMP  ▲     COLLECT ALL 10", { fontFamily: "Arial", fontSize: layout.portrait ? "16px" : "13px", color: "#7f8db8" }).setOrigin(0.5);
    this.game.events.emit("adham-scene-ready", this);
  }

  setTouchInput(direction: keyof TouchState, pressed: boolean) {
    if (direction === "jump") {
      if (pressed && !this.touch.jump) this.touch.jump = true;
      return;
    }
    this.touch[direction] = pressed;
  }

  clearTouchInput() {
    this.touch = { left: false, right: false, jump: false };
  }

  update(_time: number, delta: number) {
    if (!this.player?.body || this.completed) return;
    const left = this.cursors.left?.isDown || this.touch.left;
    const right = this.cursors.right?.isDown || this.touch.right;
    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up!) || Phaser.Input.Keyboard.JustDown(this.spaceKey) || this.touch.jump;
    this.touch.jump = false;
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const onGround = body.blocked.down || body.touching.down;
    const jumpAssist = updateJumpAssist(
      { coyoteMs: this.coyoteMs, bufferMs: this.jumpBufferMs },
      onGround,
      jumpPressed,
      delta,
    );
    this.coyoteMs = jumpAssist.state.coyoteMs;
    this.jumpBufferMs = jumpAssist.state.bufferMs;
    if (left) body.setVelocityX(-230);
    else if (right) body.setVelocityX(230);
    else body.setVelocityX(0);
    if (jumpAssist.shouldJump) body.setVelocityY(-510);
    const moving = Boolean(left) !== Boolean(right);
    this.movingMs = moving ? this.movingMs + delta : 0;
    if (left || right) this.player.setFlipX(Boolean(left && !right));
    const inAir = !body.blocked.down && !body.touching.down;
    if (inAir) {
      if (!this.airborne) this.player.anims.stop();
      this.airborne = true;
      const jumpFrame = body.velocity.y < -300 ? 1 : body.velocity.y < -80 ? 2 : body.velocity.y < 130 ? 3 : body.velocity.y < 350 ? 4 : 5;
      if (this.player.texture.key !== "adham-jump" || this.player.frame.name !== String(jumpFrame)) this.player.setTexture("adham-jump", jumpFrame);
    } else {
      this.airborne = false;
      const animation = !moving ? "adham-idle" : this.movingMs < 180 ? "adham-walk" : "adham-run";
      if (this.player.anims.currentAnim?.key !== animation || !this.player.anims.isPlaying) this.player.anims.play(animation);
    }
  }
}
