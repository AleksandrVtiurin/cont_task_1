import Character from '../src/js/Character';
import Team from '../src/js/Team';

describe('Team class', () => {
  let team;
  let character1;
  let character2;
  let character3;

  beforeEach(() => {
    team = new Team();
    character1 = new Character('Лучник', 1);
    character2 = new Character('Маг', 1);
    character3 = new Character('Воин', 2);
  });

  test('should create empty team', () => {
    expect(team.members.size).toBe(0);
  });

  test('should add character to team', () => {
    team.add(character1);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.size).toBe(1);
  });

  test('should throw error when adding duplicate character', () => {
    team.add(character1);

    expect(() => {
      team.add(character1);
    }).toThrow('Персонаж уже добавлен в команду');

    expect(team.members.size).toBe(1);
  });

  test('should add multiple characters with addAll', () => {
    team.addAll(character1, character2, character3);

    expect(team.members.size).toBe(3);
    expect(team.members.has(character1)).toBe(true);
    expect(team.members.has(character2)).toBe(true);
    expect(team.members.has(character3)).toBe(true);
  });

  test('should not add duplicates with addAll', () => {
    team.add(character1);
    team.addAll(character1, character2, character3);

    expect(team.members.size).toBe(3);
  });

  test('should convert Set to array with toArray', () => {
    team.addAll(character1, character2, character3);
    const array = team.toArray();

    expect(Array.isArray(array)).toBe(true);
    expect(array.length).toBe(3);
    expect(array).toContain(character1);
    expect(array).toContain(character2);
    expect(array).toContain(character3);
  });

  test('toArray should return empty array for empty team', () => {
    const array = team.toArray();

    expect(Array.isArray(array)).toBe(true);
    expect(array.length).toBe(0);
  });

  test('should work correctly with multiple operations', () => {
    team.add(character1);
    team.addAll(character2, character3);

    expect(() => {
      team.add(character2);
    }).toThrow('Персонаж уже добавлен в команду');

    team.addAll(new Character('Лекарь', 1));

    const array = team.toArray();
    expect(array.length).toBe(4);
  });
});

describe('Character class', () => {
  test('should create character with correct properties', () => {
    const character = new Character('Лучник', 1, 100);

    expect(character.name).toBe('Лучник');
    expect(character.level).toBe(1);
    expect(character.health).toBe(100);
  });

  test('should level up character', () => {
    const character = new Character('Лучник', 1, 80);
    character.levelUp();

    expect(character.level).toBe(2);
    expect(character.health).toBe(100);
  });

  test('should apply damage to character', () => {
    const character = new Character('Лучник', 1, 100);
    character.damage(30);

    expect(character.health).toBe(70);
  });

  test('should not have negative health', () => {
    const character = new Character('Лучник', 1, 30);
    character.damage(50);

    expect(character.health).toBe(0);
  });
});
