import type { LucideIcon } from 'lucide-react'
import {
  Braces,
  Boxes,
  Code2,
  FileJson,
  Keyboard,
  MousePointerClick,
  PackageOpen,
} from 'lucide-react'

export type Room = {
  id: string
  title: string
  topic: string
  story: string
  task: string
  code: string
  checks: string[]
  Icon: LucideIcon
}

export const rooms: Room[] = [
  {
    id: 'variables',
    title: 'Комната переменных',
    topic: 'let, const, типы данных',
    story: 'На двери высечены имена трех сундуков. Один меняется, второй защищен, третий хранит тип значения.',
    task: 'Исправьте код так, чтобы счетчик увеличивался, имя игрока не переопределялось, а в консоль выводился тип очков.',
    code: `const score = 0;
score = score + 10;

let playerName = "Ada";
playerName = "Grace";

console.log(typeof score);`,
    checks: [
      'Объяснить разницу между let и const.',
      'Показать, где значение можно менять безопасно.',
      'Назвать результат typeof для числа.',
    ],
    Icon: Braces,
  },
  {
    id: 'functions',
    title: 'Зал функций',
    topic: 'function declaration, arrow function, return',
    story: 'Мост появляется только после вызова функции, которая возвращает правильный пароль.',
    task: 'Напишите функцию getPassword, которая принимает room и возвращает строку "open-functions", если room равен "functions".',
    code: `function getPassword(room) {
  // ваш код
}

console.log(getPassword("functions"));`,
    checks: [
      'Функция возвращает значение через return.',
      'Команда может переписать решение в arrow function.',
      'Speaker объясняет отличие return от console.log.',
    ],
    Icon: Code2,
  },
  {
    id: 'arrays',
    title: 'Коридор массивов',
    topic: 'map, filter, includes',
    story: 'На полу лежат осколки ключей. Нужно оставить только рабочие фрагменты и собрать коды.',
    task: 'Из массива items получите массив названий предметов с power больше 5. Проверьте, есть ли среди них "key".',
    code: `const items = [
  { name: "coin", power: 1 },
  { name: "key", power: 9 },
  { name: "torch", power: 7 },
];

// expected: ["key", "torch"]`,
    checks: [
      'Использованы filter и map без мутации исходного массива.',
      'Проверка includes работает по массиву строк.',
      'Debugger находит ошибку, если map и filter перепутаны местами.',
    ],
    Icon: Boxes,
  },
  {
    id: 'objects',
    title: 'Архив объектов',
    topic: 'свойства, методы, деструктуризация',
    story: 'Хранитель архива отдает карту только тем, кто умеет читать свойства объекта.',
    task: 'Добавьте метод describe, который возвращает строку с именем героя и уровнем. Затем достаньте level через деструктуризацию.',
    code: `const hero = {
  name: "Lin",
  level: 4,
  inventory: ["map", "rope"],
};

// "Lin has level 4"`,
    checks: [
      'Метод использует свойства текущего объекта.',
      'Деструктуризация level выполнена отдельной строкой.',
      'Объяснено, чем объект отличается от массива.',
    ],
    Icon: PackageOpen,
  },
  {
    id: 'dom',
    title: 'Башня DOM',
    topic: 'querySelector, textContent, classList',
    story: 'Надпись на стене меняется только через DOM. Нельзя править HTML вручную.',
    task: 'Выберите элемент .door-status, замените текст на "Дверь открыта" и добавьте класс is-open.',
    code: `<p class="door-status">Дверь закрыта</p>

const status = document.querySelector(".door-status");
// ваш код`,
    checks: [
      'Проверка на существование элемента не забыта.',
      'Использованы textContent и classList.add.',
      'Tester показывает результат в браузере.',
    ],
    Icon: Keyboard,
  },
  {
    id: 'events',
    title: 'Ловушка событий',
    topic: 'addEventListener, event object',
    story: 'Кнопка запускает ловушку, если обработчик написан неправильно.',
    task: 'Повесьте обработчик клика на кнопку. При клике увеличивайте счетчик и выводите его в .click-count.',
    code: `<button class="trap-button">Разрядить</button>
<span class="click-count">0</span>

let count = 0;
// ваш код`,
    checks: [
      'Обработчик не вызывается сразу при загрузке страницы.',
      'Счетчик хранится в переменной и обновляется после каждого клика.',
      'Команда может объяснить, что такое event.',
    ],
    Icon: MousePointerClick,
  },
  {
    id: 'json',
    title: 'Врата JSON',
    topic: 'JSON.parse, JSON.stringify',
    story: 'Выход запечатан строкой данных. Нужно превратить ее в объект, изменить и снова упаковать.',
    task: 'Распарсьте строку save, измените escaped на true и получите новую JSON-строку.',
    code: `const save = '{"team":"Callback Breakers","escaped":false,"score":42}';

// expected escaped: true`,
    checks: [
      'JSON.parse используется до обращения к полям.',
      'JSON.stringify вызывается после изменения объекта.',
      'Speaker объясняет отличие JSON-строки от объекта JavaScript.',
    ],
    Icon: FileJson,
  },
]
