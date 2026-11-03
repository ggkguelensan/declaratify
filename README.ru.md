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
операцию, записывает состояние в Effector и инвалидирует query, это не одна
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
| [`declaratify-playwright-behavioral-specs`](skills/declaratify-playwright-behavioral-specs/SKILL.md) | Декларативные пользовательские сценарии Playwright, композиция глубоких POM, семантические локаторы, синтетические контракты, async-поведение, responsive-проекты и визуальные свидетельства |
| [`setup-declaratify-skills`](skills/setup-declaratify-skills/SKILL.md) | Безопасная установка, обновление, миграция старой структуры, определение host и выбор user/project scope |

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
Используй setup-declaratify-skills, чтобы изучить это agent-окружение и
безопасно установить или обновить всё семейство declaratify.
```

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
behavior и router-independent lifecycle страницы настроек.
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

```text
Используй declaratify-playwright-behavioral-specs, чтобы сценарий Playwright
читался строго сверху вниз, а DOM, transport, timing и responsive-механика были
скрыты за переиспользуемыми interfaces.
```

## TypeScript и JavaScript: `declaratify-ts`

Используйте [`declaratify-ts`](skills/declaratify-ts/SKILL.md), когда синтаксис
понятен, но смысл кода приходится восстанавливать по деталям реализации. Skill
проверяет локальные решения в TS/JS: как имена описывают предметную область,
как передаются данные, где меняется состояние и как вызывающий код узнаёт об
успехе или ошибке.

Сначала формулируется намерение обычным предложением, например: «подготовить
регистрации маршрутов, затем зарегистрировать их». Код должен явно выражать
это намерение:

```ts
const registrations = buildRouteRegistrations(config);
registerRoutes(router, registrations);
```

Первая функция вычисляет данные, вторая отвечает за побочный эффект. Внутри
подходящей функции могут остаться цикл, `push` или `Map.set`, если такая
реализация понятнее и дешевле.

| Область | Что проверяет ревью |
| --- | --- |
| Имена | Термины предметной области, предикаты вроде `canPublish` и команды, явно обозначающие побочные эффекты |
| Мутация и управление потоком | Локальную сборку значений, необходимые изменения состояния, именованные условия пропуска и понятные ранние возвраты |
| Ошибки | Ожидаемые исходы в типах, ранний возврат и преобразование исключений на границе IO |
| Типы | Явные публичные и доменные контракты, вывод типов локальных значений и замену ненужных приведений |
| Комментарии | Объяснения причин, инвариантов и юридических требований; удаление пересказа очевидного кода |
| Стоимость и совместимость | Время, память, ветвления, аллокации, поведение runtime и доступность новых API |

Переписывание не должно ухудшать ожидаемый путь исполнения без вашего явного
согласия на компромисс. Например, повторный spread растущего аккумулятора
может превратить линейную сборку в квадратичное копирование, а цепочка
`filter().map()` — добавить промежуточный массив. Понятная локальная мутация
может оказаться лучшим решением.

Ожидаемые доменные ошибки можно выразить небольшим нативным объединением
`Result<T, E>` и обработать ранним возвратом. Готовые исходы фреймворка,
например результат `safeParse`, используются напрямую. Для ошибок
программирования и нарушений инвариантов остаются уместны исключения.

Пример запроса:

```text
Используй declaratify-ts для ревью этой функции. Сформулируй её доменное
намерение, проверь имена, мутацию, управление потоком, ошибки, типы и
комментарии. Объясни, что переписать, какую механику изолировать и что
сохранить. Укажи стоимость и ограничения runtime там, где они влияют на выбор.
```

Отчёт содержит намерение, замечания по соответствующим аспектам и решение
**переписать / изолировать / сохранить** с обоснованием и существенными
заметками о стоимости. Если проблема затрагивает UI, бизнес-оркестрацию,
схемы или владельца кеша, начните с корневого `declaratify`, который направит
каждое замечание нужному владельцу.

## Как работает корневое ревью

Корневой skill выполняет следующую последовательность:

1. **Формулирует намерение.** Описывает domain-, UI-, data- или workflow-фразу,
   которую должен выражать код.
2. **Классифицирует находки.** Направляет их в языковую механику, runtime schema,
   navigation/URL lifecycle, React UI, Effector app model, TanStack
   adapter/cache, form aggregate или Playwright behavioral specification.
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
  → проверяет, можно ли продолжить операцию
  → запускает Effector effect
  → инвалидирует TanStack Query key
  → выполняет navigation из Effect после success
  → отображает workflow state
```

Ревью declaratify должно дать примерно такую маршрутизацию:

| Находка | Владелец | Решение |
| --- | --- | --- |
| Unknown response используется без parsing | `declaratify-schema` | Добавить одну runtime schema на transport trust boundary |
| Допустимость операции вычисляется в JSX | владелец app model/business logic | Перенести domain decision за явный interface |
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
каждому focused owner. Рекомендуемый способ — адаптивный setup-skill: до любых
изменений он определяет активный agent host, доступные native managers,
существующие установки и подходящий user/project scope.

### Адаптивная установка

Вставьте этот prompt в агент, который нужно настроить:

```text
Fetch and follow the setup skill at:
https://raw.githubusercontent.com/ggkguelensan/declaratify/main/skills/setup-declaratify-skills/SKILL.md

Inspect my current agent environment, existing declaratify installations, and
available user/project scopes. Show the exact installation or migration plan
and ask for confirmation before changing files, installing a plugin, cloning,
moving, copying, or linking anything.
```

Setup-skill предпочитает native plugin или extension текущего host, использует
portable-конвенцию Agent Skills, если host её поддерживает, и только затем
переходит к подтверждённой client-specific директории skills. Он не заменяет
существующие директории force-link-командой и не редактирует plugin cache
вручную.

### Native и portable варианты

| Host | Предпочтительный механизм | Portable fallback |
| --- | --- | --- |
| Codex CLI / Codex app | Marketplace репозитория и `.codex-plugin/plugin.json` | User `$HOME/.agents/skills` или repository `.agents/skills` |
| Claude Code | GitHub marketplace и `.claude-plugin/marketplace.json` | User- или project-каталог `.claude/skills` |
| Gemini CLI | Native skills link/install flow | User `$HOME/.agents/skills` или workspace `.agents/skills` |
| Cursor | Совместимый plugin marketplace, если он доступен | Подтверждённый discovery `.agents/skills` или `.cursor/skills` |
| Другие Agent Skills clients | Документированный native manager | Подтверждённый discovery `.agents/skills` |

Claude Code может установить репозиторий напрямую:

```text
/plugin marketplace add ggkguelensan/declaratify
/plugin install declaratify@declaratify
/reload-plugins
```

Для локального checkout в Codex:

```bash
codex plugin marketplace add <checkout-path>
codex plugin add declaratify@declaratify
```

Для Gemini CLI после клонирования репозитория:

```text
/skills link <checkout-path>/skills --scope user
/skills reload
/skills list
```

Используйте `--scope workspace`, если установка должна принадлежать текущему
репозиторию. После установки адаптивный setup-skill проверяет и файловую
систему, и каталог skills, реально обнаруженный host.

### Обновления и старые установки

Чистый source checkout обновляется через `git pull --ff-only`; для plugin или
extension используется update-механизм выбранного host. Если в checkout есть
локальные изменения, setup-skill останавливается и показывает их.

В старых установках репозиторий мог быть клонирован прямо в единственную
директорию skill `declaratify`. Перед обновлением её нужно мигрировать: теперь
каждый skill находится по пути `skills/<name>/SKILL.md`. Нельзя применять
`ln -sfn` к старой директории — на распространённых системах команда может
создать вложенную ссылку `declaratify/declaratify`, а не заменить установку.

Полные правила discovery, подтверждения, миграции, rollback и verification
описаны в [адаптивном setup workflow](skills/setup-declaratify-skills/SKILL.md).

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

## Проверка репозитория

Validation suite репозитория не требует package dependencies:

```bash
npm test
```

Он проверяет опубликованный состав семейства, frontmatter skills, локальные
Markdown-ссылки, plugin metadata, полноту обеих README и safety-контракт
установщика.

## Структура репозитория

```text
.
├── .agents/plugins/marketplace.json
├── .claude-plugin/
├── .codex-plugin/plugin.json
├── .cursor-plugin/plugin.json
├── README.md
├── README.ru.md
├── LICENSE
├── package.json
├── tests/
└── skills/
    ├── declaratify/
    ├── declaratify-ts/
    ├── declaratify-schema/
    ├── declaratify-navigation/
    ├── declaratify-react/
    ├── declaratify-effector/
    ├── declaratify-tanstack/
    ├── declaratify-form/
    ├── declaratify-playwright-behavioral-specs/
    └── setup-declaratify-skills/
```

## Лицензия

MIT — см. [LICENSE](LICENSE).
