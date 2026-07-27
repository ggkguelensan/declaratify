# declaratify

[English](README.md) · [Русский](README.ru.md)

`declaratify` — семейство agent skills для ревью и рефакторинга
TypeScript/JavaScript-приложений в сторону самопоясняющего кода с явными
границами ответственности.

Семейство не применяет универсальный набор стилевых правил. Сначала оно
формулирует, что код должен выражать, затем направляет каждую находку в слой,
который владеет решением, и только после этого выбирает переписывание или
конкретный инструмент.

## Основная идея

```text
намерение
  → владелец ответственности
  → interface и seam
  → выбор реализации/инструмента
  → проверка стоимости и runtime-поведения
```

Например, если React-компонент валидирует ответ API, решает, можно ли продолжить
checkout, записывает состояние в Effector и инвалидирует query, это не одна
«React-проблема». Находки принадлежат разным владельцам:

- runtime-контракт входных данных принадлежит `declaratify-schema`;
- route identity, URL state и transition behavior принадлежат
  `declaratify-navigation`;
- бизнес-процесс принадлежит владельцу app model;
- жизненный цикл кеша принадлежит `declaratify-tanstack`;
- rendering и адаптация событий принадлежат `declaratify-react`;
- локальная языковая механика принадлежит `declaratify-ts`.

Корневой skill объединяет результаты маршрутизации в одно ревью.

## Skills в репозитории

| Skill | Когда использовать |
| --- | --- |
| [`declaratify`](skills/declaratify/SKILL.md) | Корневая оркестрация, определение намерения, cross-layer routing и единый отчёт |
| [`declaratify-ts`](skills/declaratify-ts/SKILL.md) | Имена, типы, control flow, errors-as-data, мутабельность, комментарии и cost-aware TS/JS rewrites |
| [`declaratify-schema`](skills/declaratify-schema/SKILL.md) | Runtime trust boundaries, input/output contracts, выбор Zod Mini/Zod/Valibot/ArkType и Standard Schema |
| [`declaratify-navigation`](skills/declaratify-navigation/SKILL.md) | Route identity, public URL state, links, redirects, guards, navigation lifecycle, history и выбор router |
| [`declaratify-react`](skills/declaratify-react/SKILL.md) | Тонкий React UI, форма компонентов и JSX, hooks, effects, props и adapter boundaries |
| [`declaratify-effector`](skills/declaratify-effector/SKILL.md) | Effector app models, factories, reactive graphs, wires, Gates и orchestration внешних систем |
| [`declaratify-tanstack`](skills/declaratify-tanstack/SKILL.md) | Adapter mechanics TanStack Router/Query, options factories, query keys, mutations и cache lifecycle |
| [`declaratify-form`](skills/declaratify-form/SKILL.md) | Form aggregates, lifecycle React Hook Form, подключение схемы, стабильные error tokens, field seams и submit gates |

Каждая директория — самостоятельный skill с точкой входа `SKILL.md`. Рядом
находятся facet guides, checklists, первичные источники и eval cases,
принадлежащие этому skill.

## Какой skill выбрать?

Используйте корневой `declaratify`, когда:

- запрос пересекает несколько архитектурных слоёв;
- код запутан, а владелец проблемы пока не очевиден;
- рефакторинг может переносить ответственность между модулями;
- нужен один отчёт вместо нескольких framework-specific ревью.

Обращайтесь к focused skill напрямую, если владелец уже известен:

```text
Используй declaratify-ts, чтобы проверить мутабельность и обработку ошибок в
этом parser.
```

```text
Используй declaratify-schema, чтобы спроектировать input/output contract ответа
API и выбрать безопасный для клиента validator.
```

```text
Используй declaratify-navigation, чтобы спроектировать URL contract, redirect
behavior и router-independent lifecycle checkout route.
```

```text
Используй declaratify-react, чтобы вынести бизнес-решения из компонента,
сохранив render behavior.
```

```text
Используй declaratify-effector, чтобы проверить model factory и граф внешних
интеграций.
```

```text
Используй declaratify-tanstack, чтобы проверить query keys, options factories и
invalidation.
```

```text
Используй declaratify-form, чтобы разделить submittability формы и отображение
ошибок полей.
```

## Как работает корневое ревью

Корневой skill выполняет следующую последовательность:

1. **Формулирует намерение.** Описывает domain-, UI-, data- или workflow-фразу,
   которую должен выражать код.
2. **Классифицирует находки.** Направляет их в языковую механику, runtime schema,
   navigation/URL lifecycle, React UI, Effector app model, TanStack
   adapter/cache или form aggregate.
3. **Определяет seam.** Отделяет владельца решения от adapter, соединяющего его
   с другим слоем.
4. **Подключает focused guidance.** Читает только facet-файлы, относящиеся к
   находке.
5. **Проверяет переписывание.** Сохраняет совместимость, runtime behavior,
   allocation cost, render semantics, reactive semantics и cache semantics.
6. **Возвращает единый отчёт.** Показывает намерение, routing, решения и
   необходимые cost/runtime notes.

Типичный запрос к root skill:

```text
Используй declaratify для сквозного ревью этой функциональности. Сформулируй
намерение, направь каждую находку в owning skill, найди misplaced
responsibilities и предлагай только изменения, сохраняющие runtime behavior.
```

## Пример

Исходная форма кода:

```text
React component
  → парсит unknown response
  → проверяет, может ли пользователь совершить покупку
  → запускает Effector effect
  → инвалидирует TanStack Query key
  → выполняет navigation из Effect после success
  → отображает checkout state
```

Ревью declaratify должно дать примерно такую маршрутизацию:

| Находка | Владелец | Решение |
| --- | --- | --- |
| Unknown response используется без parsing | `declaratify-schema` | Добавить одну runtime schema на transport trust boundary |
| Permission на покупку вычисляется в JSX | владелец app model/business logic | Перенести domain decision за явный interface |
| Компонент запускает и координирует весь процесс | `declaratify-effector` | Передать orchestration модели, оставить React adapter событий |
| Query key собирается inline | `declaratify-tanstack` | Перенести его в query-options/key contract |
| Effect наблюдает success и выполняет navigation | `declaratify-navigation` | Запускать один явный transition из результата успешной команды |
| JSX содержит механически вложенные ветвления | `declaratify-react` + `declaratify-ts` | Выделить именованное presentation decision после определения владельца |

## Политика схем

`declaratify-schema` агностичен относительно библиотеки на уровне
ответственности. Zod, Valibot и ArkType являются adapters реализации.

Если выбран Zod:

- в browser- и isomorphic-модулях по умолчанию используется Zod 4 Mini через
  `import * as z from "zod/mini"`;
- сохранение обычного Zod в client bundle требует явной причины, связанной с
  compatibility, migration, DX или измеренным bundle impact;
- в server-only application code допускается обычный Zod 4, если размер bundle
  несущественен;
- библиотека, поддерживающая Zod Classic и Mini, должна использовать
  `zod/v4/core`;
- если consumer должен принимать разные schema vendors, предпочтителен
  interface `StandardSchemaV1`.

Форма владеет тем, когда запускается validation и как отображаются issues.
`declaratify-schema` владеет тем, что schema принимает, возвращает и сообщает.

## Установка

Устанавливайте всё семейство, чтобы корневой skill мог направлять находки
каждому focused owner.

Если agent host обнаруживает директории skills по файлу `SKILL.md`, клонируйте
репозиторий и добавьте ссылки на каждую директорию в каталог skills этого host.

Пример для Claude Code:

```bash
git clone https://github.com/ggkguelensan/declaratify.git ~/.claude/declaratify
mkdir -p ~/.claude/skills

for skill in ~/.claude/declaratify/skills/declaratify*; do
  ln -sfn "$skill" ~/.claude/skills/"$(basename "$skill")"
done
```

Обновление:

```bash
git -C ~/.claude/declaratify pull --ff-only
```

Перезапустите или перезагрузите agent host, если он не обнаруживает обновлённые
skills автоматически.

## Рекомендуемый рабочий процесс

1. Установите всё семейство.
2. Начинайте с `declaratify` для незнакомого или cross-layer кода.
3. Используйте focused skill напрямую для узкого follow-up.
4. Прочитайте ownership decision до принятия изменений кода.
5. Требуйте конкретный runtime- или cost-комментарий, если рефакторинг влияет на
   bundle, rendering, reactive graph или cache lifecycle.
6. Применяйте только принятые изменения и проверяйте их обычными tests и type
   checks проекта.

Skills дают рекомендации по ревью и рефакторингу. Они не заменяют project
tests, runtime measurements, framework documentation и согласование с domain
owner.

## Структура репозитория

```text
.
├── README.md
├── README.ru.md
├── LICENSE
└── skills/
    ├── declaratify/
    ├── declaratify-ts/
    ├── declaratify-schema/
    ├── declaratify-navigation/
    ├── declaratify-react/
    ├── declaratify-effector/
    ├── declaratify-tanstack/
    └── declaratify-form/
```

## Лицензия

MIT — см. [LICENSE](LICENSE).
