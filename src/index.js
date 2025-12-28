import Character from './js/Character';
import Team from './js/Team';

// Пример использования
const team = new Team();
const character1 = new Character('Лучник', 1);
const character2 = new Character('Маг', 1);
const character3 = new Character('Воин', 2);

try {
  team.add(character1);
  team.add(character2);
  team.add(character3);

  // Попытка добавить существующего персонажа
  team.add(character1);
} catch (error) {
  console.error(error.message);
}

// Добавление нескольких персонажей
const character4 = new Character('Лекарь', 1);
const character5 = new Character('Вор', 1);
team.addAll(character4, character5, character2); // character2 не добавится повторно

console.log('Команда как массив:', team.toArray());
console.log('Размер команды:', team.members.size);

export { Character, Team };
