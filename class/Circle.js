import Vector2D from "./Vector2D.js";

export default class Circle {

  constructor({
    position = new Vector2D(),
    radius = 10,
    color = "tomato",
    velocity = new Vector2D(),
  } = {}) {
    this.position = position;
    this.radius = radius;
    this.color = color;
    this.velocity = velocity;
  }

  update(dt) {
    this.position.add(this.velocity.clone().multiply(dt));
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.position.x, this.position.y, this.radius, 0, 2 * Math.PI);
    ctx.fill();
  }

}