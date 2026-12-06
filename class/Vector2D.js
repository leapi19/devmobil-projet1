export default class Vector2D {
  constructor({ x = 0, y = 0 } = {}) { // point cordonné, pos du cercle 
    this.x = x;
    this.y = y;
  }

  clone() { // lerp le modifie, alors on clone pour que le point de départ puisse rester le même
    return new Vector2D({ x: this.x, y: this.y });
  }

  lerp(other, progress) { // effet qu'il glisse d'une case à l'autre 
    this.x += (other.x - this.x) * progress;
    this.y += (other.y - this.y) * progress;
    return this;
  }
}
