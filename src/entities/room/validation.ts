import type { Room } from './model'

export type ValidationResult = {
  ok: boolean
  message: string
}

export type ExtraTask = {
  prompt: string
  answer: string
  accept?: string[]
}

type RoomValidation = {
  extraTasks: ExtraTask[]
  validate: (answer: string) => ValidationResult
}

const includesAll = (source: string, values: string[]) =>
  values.every((value) => source.includes(value.toLowerCase()))

const hasPattern = (source: string, pattern: RegExp) => pattern.test(source)

const normalize = (answer: string) => answer.toLowerCase().replace(/\s+/g, ' ').trim()

const wrongAnswerMessage = 'Ответ неправильный. Победите скелета, затем исправьте решение.'

export const roomValidations: Record<Room['id'], RoomValidation> = {
  variables: {
    extraTasks: [
      { prompt: 'Какое ключевое слово используют для переменной, которую можно менять?', answer: 'let' },
      { prompt: 'Какое ключевое слово используют для неизменяемой переменной?', answer: 'const' },
      { prompt: 'Что вернет typeof 10?', answer: 'number' },
    ],
    validate: (answer) => {
      const source = normalize(answer)
      const ok =
        hasPattern(source, /\blet\s+score\b/) &&
        hasPattern(source, /\bconst\s+playername\b/) &&
        source.includes('typeof score')

      return { ok, message: ok ? 'Ответ принят. Комната пройдена.' : wrongAnswerMessage }
    },
  },
  functions: {
    extraTasks: [
      { prompt: 'Какое слово возвращает значение из функции?', answer: 'return' },
      { prompt: 'Что нужно вызвать после имени функции, чтобы запустить ее?', answer: '()', accept: ['скобки'] },
      { prompt: 'Напишите имя функции из основного задания.', answer: 'getpassword', accept: ['getPassword'] },
    ],
    validate: (answer) => {
      const source = normalize(answer)
      const ok =
        source.includes('getpassword') &&
        source.includes('return') &&
        source.includes('open-functions') &&
        (source.includes('room === "functions"') || source.includes("room === 'functions'"))

      return { ok, message: ok ? 'Ответ принят. Комната пройдена.' : wrongAnswerMessage }
    },
  },
  arrays: {
    extraTasks: [
      { prompt: 'Какой метод оставляет в массиве только подходящие элементы?', answer: 'filter' },
      { prompt: 'Какой метод превращает каждый элемент массива в новое значение?', answer: 'map' },
      { prompt: 'Какой метод проверяет наличие элемента в массиве?', answer: 'includes' },
    ],
    validate: (answer) => {
      const source = normalize(answer)
      const ok =
        includesAll(source, ['filter', 'map', 'includes']) &&
        hasPattern(source, /power\s*>\s*5/) &&
        source.includes('.name') &&
        (source.includes('"key"') || source.includes("'key'"))

      return { ok, message: ok ? 'Ответ принят. Комната пройдена.' : wrongAnswerMessage }
    },
  },
  objects: {
    extraTasks: [
      { prompt: 'Как обратиться к полю name объекта hero?', answer: 'hero.name' },
      { prompt: 'Какое слово внутри метода указывает на текущий объект?', answer: 'this' },
      { prompt: 'Как называется получение полей через const { level } = hero?', answer: 'деструктуризация' },
    ],
    validate: (answer) => {
      const source = normalize(answer)
      const ok =
        source.includes('describe') &&
        source.includes('return') &&
        (source.includes('this.name') || source.includes('hero.name')) &&
        (source.includes('this.level') || source.includes('hero.level')) &&
        hasPattern(source, /const\s*{\s*level\s*}/)

      return { ok, message: ok ? 'Ответ принят. Комната пройдена.' : wrongAnswerMessage }
    },
  },
  dom: {
    extraTasks: [
      { prompt: 'Какой метод выбирает элемент из DOM по CSS-селектору?', answer: 'queryselector' },
      { prompt: 'Какое свойство меняет текст элемента?', answer: 'textcontent' },
      { prompt: 'Какой метод добавляет CSS-класс элементу?', answer: 'classlist.add' },
    ],
    validate: (answer) => {
      const source = normalize(answer)
      const ok =
        source.includes('queryselector') &&
        source.includes('.door-status') &&
        source.includes('textcontent') &&
        source.includes('classlist.add') &&
        source.includes('is-open')

      return { ok, message: ok ? 'Ответ принят. Комната пройдена.' : wrongAnswerMessage }
    },
  },
  events: {
    extraTasks: [
      { prompt: 'Какой метод подписывает элемент на событие?', answer: 'addeventlistener' },
      { prompt: 'Как называется событие клика?', answer: 'click' },
      { prompt: 'Как обычно называют объект события в обработчике?', answer: 'event', accept: ['e'] },
    ],
    validate: (answer) => {
      const source = normalize(answer)
      const ok =
        source.includes('addeventlistener') &&
        source.includes('click') &&
        source.includes('count') &&
        source.includes('textcontent') &&
        source.includes('.click-count')

      return { ok, message: ok ? 'Ответ принят. Комната пройдена.' : wrongAnswerMessage }
    },
  },
  json: {
    extraTasks: [
      { prompt: 'Какой метод превращает JSON-строку в объект?', answer: 'json.parse' },
      { prompt: 'Какой метод превращает объект в JSON-строку?', answer: 'json.stringify' },
      { prompt: 'Какое значение нужно поставить escaped, чтобы побег удался?', answer: 'true' },
    ],
    validate: (answer) => {
      const source = normalize(answer)
      const ok =
        source.includes('json.parse') &&
        source.includes('json.stringify') &&
        hasPattern(source, /escaped\s*=\s*true/)

      return { ok, message: ok ? 'Ответ принят. Комната пройдена.' : wrongAnswerMessage }
    },
  },
}

export const validateRoomAnswer = (roomId: Room['id'], answer: string): ValidationResult => {
  if (!answer.trim()) {
    return { ok: false, message: 'Ответ пустой. Победите скелета, затем впишите решение.' }
  }

  return roomValidations[roomId].validate(answer)
}

export const getRandomExtraTask = (roomId: Room['id']) => {
  const tasks = roomValidations[roomId].extraTasks
  return tasks[Math.floor(Math.random() * tasks.length)]
}

export const validateExtraTaskAnswer = (task: ExtraTask, answer: string) => {
  const source = normalize(answer)
  const accepted = [task.answer, ...(task.accept ?? [])].map(normalize)
  return accepted.some((value) => source === value || source.includes(value))
}
