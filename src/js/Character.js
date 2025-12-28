export default class Character {
  constructor(name, level, health = 100) {
    this.name = name;
    this.level = level;
    this.health = health;
  }

  levelUp() {
    this.level += 1;
    this.health = 100;
  }

  damage(points) {
    this.health -= points;
    if (this.health < 0) {
      this.health = 0;
    }
  }
}
