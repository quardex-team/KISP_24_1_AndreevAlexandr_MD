# Изучение основ и работы с Expo
> **Expo** — это полноценная платформа и экосистема на базе React Native, предназначенная для разработки, сборки и развертывания универсальных приложений на JavaScript и TypeScript. Она позволяет создавать один проект, который будет нативно работать сразу на Android, iOS и в веб-браузерах. Фреймворк предоставляет маршрутизацию на основе файлов, стандартную библиотеку нативных модулей и многое другое.
---

## Содержание

- [Подготовка среды](#системные-требования)
- [Создание проекта](#создание-проекта)
- [Выбор среды разработки](#выбор-среды-разработки)
- [Начало разработки](#начало-разработки)
- [Практический туториал StickerSmash](#практический-туториал-stickersmash)
  - [01 · Introduction](#01--introduction)
  - [02 · Create your first app](#02--create-your-first-app)
  - [03 · Add navigation](#03--add-navigation)
  - [04 · Build a screen](#04--build-a-screen)
  - [05 · Use an image picker](#05--use-an-image-picker)
  - [06 · Create a modal](#06--create-a-modal)
  - [07 · Add gestures](#07--add-gestures)
  - [08 · Take a screenshot](#08--take-a-screenshot)
  - [09 · Handle platform differences](#09--handle-platform-differences)
  - [10 · Configure status bar, splash screen and app icon](#10--configure-status-bar-splash-screen-and-app-icon)
  - [11 · Learning resources](#11--learning-resources)
- [Сборка примеров в один экран](#сборка-примеров-в-один-экран)
- [Проверка результата](#проверка-результата)
- [Частые ошибки](#частые-ошибки)
- [Отправка изменений в Git](#отправка-изменений-в-git)
- [Памятка по Markdown](#памятка-по-markdown)
- [Словарь терминов](#словарь-терминов)

---

## Системные требования

| Компонент | Поддерживаемые версии / ОС |
| :--- | :--- |
| **Node.js** | Свежая **LTS** версия |
| **Операционные системы** | macOS, Windows (PowerShell / WSL 2), Linux |
---
 
## Создание проекта
 Создаём проект с помощью [create-expo-app](https://docs.expo.dev/more/create-expo/). Проект по умолчанию включает примеры кода, которые помогут начать работу.

### create-expo-app 
> Инструмент командной строки для создания нового проекта в Expo и React Native. 
---
Это инструмент командной строки для создания и настройки новых проектов Expo и React Native. Он упрощает процесс инициализации, предоставляя различные шаблоны для быстрого начала работы без необходимости ручной настройки.

---
### Для создания нового проекта выполняем команду:
```bash
npx create-expo-app@latest      # npm
```
---
**P.S.** Вы можете выбрать другой шаблон, добавив соответствующую [--template опцию](https://docs.expo.dev/more/create-expo/#--template).

### Создание проекта из готового примера
Если вам нужен не чистый проект, а пример с конкретной технологией (например, с готовой камерой или виджетами), можно развернуть приложение из репозитория примеров Expo.
- Интерактивный выбор из списка:
```bash
npx create-expo-app@latest --example
```
- Скачать конкретный пример напрямую (например, с виджетами):
```bash
npx create-expo-app@latest --example with-widgets
```
---

## Настройка AI-агентов (опционально)

> ИИ-помощник может объяснять код, искать ошибки и помогать с документацией. Для выполнения туториала он не обязателен.

Если шаблон содержит `AGENTS.md` или другие файлы инструкций, ознакомьтесь с ними до изменения проекта. Наличие таких файлов зависит от версии шаблона. Способ установки дополнительных инструментов проверяем в актуальной документации выбранного помощника.

---
## Выбор среды разработки
**Настроить локальную среду разработки**: чтобы начать создавать приложения с помощью Expo и запускать их на Android и iOS.

*Реальные устройства:*  
- Устройство Android — физический смартфон или планшет на базе Android.
- Устройство iOS — физический iPhone или iPad.

*Виртуальные устройства (Эмуляторы):*
- Эмулятор Android — виртуальный смартфон, запускаемый на компьютере через Android Studio.
- Симулятор iOS — виртуальный iPhone, запускаемый на macOS через Xcode.

**Выбор варианта запуска (workflow)**: В зависимости от цели и масштаба проекта, выбираем подходящий вариант запуска.

## Expo GO
> Площадка для студентов, учащихся и новичков, позволяющая максимально быстро опробовать Expo.

- Назначение: Быстрое тестирование и освоение основ React Native/Expo.
- Ограничения: Expo Go использует заранее включённый набор нативных модулей. Собственный нативный код и отсутствующие в нём библиотеки требуют development build. Само разрабатываемое приложение можно затем собрать для публикации.

## Сборка для разработки
> Cборка собственного кастомного приложения, включающая в себя полноценные инструменты разработчика Expo.

- Назначение: Предназначено для серьезных проектов, находящихся в производстве (production).
- Преимущества: Создание собственной конфигурации приложения, полная поддержка пользовательских нативных модулей и сторонних библиотек.
---
## Начало разработки
> Внесите первое изменение в проект Expo и увидите его в действии на своем устройстве.

**Шаг 1. Запуск сервера разработки** Для запуска сервера разработки выполняем следующую команду:

```bash
npx expo start      # npm
```

**Шаг 2. Открываем приложение на своем устройстве** После выполнения команды выше в терминале появляется QR-код. Сканируем его, чтобы открыть приложение на вашем устройстве. 
> Если используем эмулятор Android или симулятор iOS, нажимаем на `А` или `I` соответственно, чтобы открыть приложение.

**Шаг 3. Делаем первое изменение** Откройте файл src/app/index.tsx в редакторе кода и вносим изменения.

*src/app/index.tsx*
```diff 
     <ThemedView style={styles.heroSection}>
       <AnimatedIcon />
       <ThemedText type="title" style={styles.title}>
-      Добро пожаловать на Expo!
+      Привет, мир!
       </ThemedText>
     </ThemedView>
```

**Шаг 4. Структура файлов** Ознакомимся со структурой файлов по умолчанию:

```text
├── src/
│   ├── app/                # Главная папка приложения (маршрутизация)
│   ├── components/         # Переиспользуемые компоненты
│   ├── constants/          # Константы (цвета, шрифты и т.д.)
│   └── hooks/              # Кастомные React-хуки
├── assets/                # Статические файлы (картинки, шрифты)
├── scripts/                # Вспомогательные скрипты автоматизации
├── app.json                # Главный конфигурационный файл Expo
├── package.json            # Зависимости и скрипты проекта
└── tsconfig.json           # Конфигурация TypeScript
```

#### Подробнее о каталоге `src/app/`
Содержит файловую навигацию приложения:
* `src/app/index.tsx` — первый (главный) маршрут приложения.
* `src/app/explore.tsx` — второй маршрут (экран поиска/обзора).
* `src/app/_layout.tsx` — файл макета. Реализация навигации зависит от версии шаблона; далее мы настроим её самостоятельно через `Stack` и `Tabs`.

---


### Как сбросить проект (Опционально):
   Если необходимо полностью удалить шаблонный код, чтобы начать свой проект с чистого листа. Для этого выполняем команду:
   
   ```bash
   npm run reset-project
   ```
   > Скрипт сброса относится к шаблону проекта. В актуальном туториале исходные файлы `src` переносятся в `example`, а в `src/app` остаются базовые маршруты. В более старых шаблонах встречается каталог `app-example`. Проверяем сообщение скрипта и его код в `scripts` перед запуском; если в `package.json` нет команды `reset-project`, этот шаг пропускаем.

--- 
**Разработка, анализ и внедрение:**
   Изучаем основы разработки, ознакомившись с официальной документацией в разделе **«Разработка»**. 
   Там подробно описано, как:
   * Создавать элементы пользовательского интерфейса
   * Добавлять модульные тесты
   * Включать нативные модули и многое другое

**Проверка и тестирование:**
   После того как мы разработаем прототип приложения, делимся промежуточной сборкой со своими друзьями для тестирования и проверки.

**Публикация:** На финальном этапе мы сможем собрать готовый проект и отправить его в магазины приложений (*App Store* и *Google Play*).

---

> Официальная документация: [Expo](https://docs.expo.dev/).


---

## Практический туториал StickerSmash

> **Цель:** разобраться в устройстве универсального приложения через создание небольшого редактора изображений.
>
> Примеры ниже — самостоятельная учебная реализация по темам официального руководства. Это не полный перевод исходного текста. Каждый файл снабжён пояснениями; окончательный экран связывает компоненты в общую систему.

**Как читать конспект:** сначала изучаем назначение функции, затем создаём соответствующий файл, после этого проверяем поведение в приложении. Блоки с пометкой «фрагмент» показывают идею; полные файлы можно перенести в проект целиком.

**Соглашения этого примера:**

- Используем TypeScript, каталог `src/app` и npm.
- Компоненты размещаем в `src/components`, вспомогательные функции — в `src/utils`.
- Изображения храним в корневом `assets/images`.
- Пути внутри примеров относительные: дополнительный алиас `@` не требуется.
- Код сохранения через `Asset.create` рассчитан на новый API MediaLibrary, показанный в документации SDK 57. Для старого SDK отдельно приведено пояснение по совместимости.
- Устанавливаем версии нативных зависимостей через `npx expo install`, а не выбираем их номера вручную.

### 01 · Introduction

**Введение: что создаём и какие знания получим.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/introduction/)

StickerSmash — приложение, в котором выбираем фотографию, накладываем на неё стикер, меняем его положение и сохраняем готовую композицию. Один проект содержит экраны для Android, iOS и веба.

#### Основные части приложения

| Часть | Ответственность в нашем примере |
| :--- | :--- |
| Главный экран | Показывает фотографию и кнопки редактора |
| Экран «О приложении» | Объясняет возможности и управление |
| Окно выбора стикера | Предлагает набор изображений |
| Стикер | Реагирует на перемещение и двойное нажатие |
| Модуль сохранения | Экспортирует композицию средствами выбранной платформы |

#### Чем отличаются React, React Native и Expo

**React** описывает интерфейс через компоненты. Компонент получает входные данные и возвращает описание того, что нужно показать. При изменении состояния React пересчитывает интерфейс.

**React Native** предоставляет компоненты для мобильного интерфейса. Например, контейнер создаём через `View`, а текст — через `Text`. На телефоне интерфейс использует нативные возможности платформы.

**Expo** добавляет инструменты работы с проектом и готовые модули: выбор изображений, доступ к медиатеке, конфигурацию приложения и запуск разработки.

**TypeScript** помогает заранее заметить несоответствия типов. Если функция ожидает строку, передача объекта будет отмечена редактором до выполнения программы.

> **Пример:** `selectedImage` хранит URI фотографии. Кнопка выбора меняет это состояние, и компонент изображения получает новый источник.

**Результат этапа:** понимаем задачу приложения и связь между экраном, состоянием и действиями пользователя.

---

### 02 · Create your first app

**Создание первого приложения и подготовка структуры.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/create-your-first-app/)

#### 1. Проверяем инструменты

```bash
node --version
npm --version
git --version
```

Каждая команда должна вывести номер версии. Если команда не найдена, сначала устанавливаем нужный инструмент и заново открываем терминал.

#### 2. Создаём отдельный учебный проект

```bash
npx create-expo-app@latest StickerSmash
cd StickerSmash
```

Если уже работаем внутри существующего Expo-проекта, второй проект не создаём. Все дальнейшие команды выполняем из каталога с его `package.json`.

Выбираем совместимый с установленным Expo Go SDK. Конкретный номер шаблона меняется со временем; текущая официальная инструкция предлагает SDK 57. Версию существующего проекта проверяем по зависимости `expo` в `package.json`.

#### 3. Подготавливаем ресурсы

По ссылке **Download assets archive** в официальном разделе скачиваем изображения. Распаковываем их в `assets/images`, сохраняя названия файлов.

Для примеров нужны:

| Файл | Назначение |
| :--- | :--- |
| `background-image.png` | Фотография по умолчанию |
| `emoji1.png` … `emoji6.png` | Стикеры для выбора |
| `icon.png` | Иконка приложения |
| `splash-icon.png` | Изображение стартового экрана |

> Названия чувствительны к регистру в некоторых средах. `emoji1.png` и `Emoji1.png` могут оказаться разными путями.

#### 4. Убираем демонстрационный интерфейс

Если проект только что создан и содержит скрипт сброса:

```bash
npm run reset-project
```

В проекте с уже написанным приложением сначала сохраняем изменения в Git и читаем скрипт. Сброс выполняем один раз при подготовке учебной основы.

#### 5. Запускаем разработку

```bash
npx expo start
```

| Действие | Как выполнить |
| :--- | :--- |
| Открыть на Android | Сканировать QR-код через Expo Go |
| Открыть на iPhone | Сканировать QR-код камерой; при запросе авторизации войти в один Expo-аккаунт на телефоне и в CLI |
| Открыть веб | Нажать английскую `w` в терминале |
| Запустить Android-эмулятор | Нажать английскую `a`, если эмулятор установлен |
| Запустить iOS-симулятор | Нажать английскую `i` на macOS с Xcode |
| Остановить сервер | Нажать `Ctrl + C` |

Для входа в CLI при необходимости:

```bash
npx expo login
```

#### 6. Устанавливаем зависимости учебного примера

Останавливаем сервер и выполняем команды:

```bash
npx expo install expo-router expo-image expo-image-picker expo-status-bar
npx expo install @expo/vector-icons react-native-safe-area-context react-native-screens
npx expo install react-native-gesture-handler react-native-reanimated react-native-worklets
npx expo install react-native-view-shot expo-media-library expo-splash-screen
npm install dom-to-image
npm install --save-dev @types/dom-to-image
```

**Почему два способа установки:** Expo подбирает совместимые версии известных ему пакетов, а обычный npm устанавливает веб-библиотеку и её TypeScript-типы.

**Результат этапа:** проект запускается, изображения находятся по ожидаемым путям, зависимости готовы.

---

### 03 · Add navigation

**Навигация: экраны, маршруты и нижние вкладки.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/add-navigation/)

В нашем приложении редактор и описание должны оставаться отдельными экранами. Их общий каркас задаёт навигатор. Файл маршрута отвечает за содержимое экрана, а файл `_layout.tsx` — за способ перехода между экранами.

#### Соответствие файлов и маршрутов

| Файл | Назначение / маршрут |
| :--- | :--- |
| `src/app/_layout.tsx` | Корневой навигатор |
| `src/app/(tabs)/_layout.tsx` | Настройки вкладок |
| `src/app/(tabs)/index.tsx` | Главный экран `/` |
| `src/app/(tabs)/about.tsx` | Экран `/about` |
| `src/app/+not-found.tsx` | Экран для неизвестного адреса |

Скобки в `(tabs)` обозначают группу маршрутов. Название группы не добавляется в URL. Компоненты кнопок и изображений размещаем вне `app`, чтобы они не становились маршрутами.

#### Корневой макет

**Файл: `src/app/_layout.tsx`**

```tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Stack screenOptions={{ contentStyle: { backgroundColor: '#25292e' } }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ title: 'Экран не найден' }} />
        </Stack>
        <StatusBar style="light" />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
```

Корневой контейнер жестов будет нужен для стикеров. `SafeAreaProvider` предоставляет сведения об области экрана, которую не перекрывают системные элементы. `headerShown: false` убирает дополнительный заголовок над группой вкладок.

#### Нижние вкладки

**Файл: `src/app/(tabs)/_layout.tsx`**

```tsx
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#ffd33d',
        tabBarInactiveTintColor: '#a8adb5',
        tabBarStyle: { backgroundColor: '#25292e' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Редактор',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="image-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'О приложении',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
```

#### Экран описания

**Файл: `src/app/(tabs)/about.tsx`**

```tsx
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <Text style={styles.title}>StickerSmash</Text>
      <Text style={styles.body}>
        Выбери фото, добавь стикер и сохрани свою композицию.
        Перетаскивай стикер пальцем. Двойное нажатие меняет его размер.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#25292e', padding: 24, gap: 16 },
  title: { color: '#ffd33d', fontSize: 28, fontWeight: '700' },
  body: { color: '#fff', fontSize: 18, lineHeight: 28 },
});
```

#### Неизвестный маршрут

**Файл: `src/app/+not-found.tsx`**

```tsx
import { Link } from 'expo-router';
import { View, Text } from 'react-native';

export default function NotFoundScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 }}>
      <Text style={{ color: '#fff' }}>Такого экрана нет.</Text>
      <Link href="/" style={{ color: '#ffd33d' }}>Вернуться в редактор</Link>
    </View>
  );
}
```

**Проверка:** переключаем вкладки. В вебе открываем несуществующий путь и возвращаемся через ссылку.

---

### 04 · Build a screen

**Экран редактора: изображение, кнопки и компоновка.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/build-a-screen/)

Сначала выделяем самостоятельные элементы. Просмотр фотографии не должен знать, как работает галерея. Кнопка не должна решать, какой файл сохранить. Экран соединяет их через свойства и обработчики.

#### Основные компоненты

| Компонент | Что делает |
| :--- | :--- |
| `View` | Группирует элементы |
| `Text` | Отображает текст |
| `Pressable` | Обрабатывает нажатие |
| `Image` из `expo-image` | Показывает фотографию |
| `StyleSheet` | Собирает именованные стили |

#### Компонент изображения

**Файл: `src/components/ImageViewer.tsx`**

```tsx
import { Image } from 'expo-image';
import { StyleSheet, type ImageSourcePropType } from 'react-native';

type Props = {
  fallback: ImageSourcePropType;
  uri?: string;
  onReady?: () => void;
};

export default function ImageViewer({ fallback, uri, onReady }: Props) {
  return (
    <Image
      source={uri ? { uri } : fallback}
      style={styles.image}
      contentFit="cover"
      onLoad={onReady}
      accessibilityLabel="Фотография для редактирования"
    />
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: '100%' },
});
```

`fallback` — локальный ресурс по умолчанию. `uri` — выбранное фото. `contentFit="cover"` заполняет область с возможным обрезанием краёв. Для показа изображения целиком можно использовать `contain`.

#### Универсальная кнопка

**Файл: `src/components/ActionButton.tsx`**

```tsx
import { Pressable, Text, StyleSheet } from 'react-native';

type Props = {
  label: string;
  onPress: () => void;
  primary?: boolean;
  disabled?: boolean;
};

export default function ActionButton({
  label, onPress, primary = false, disabled = false,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary && styles.primary,
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      <Text style={[styles.label, primary && styles.darkLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 14, paddingHorizontal: 18, borderRadius: 14, backgroundColor: '#3b4149' },
  primary: { backgroundColor: '#ffd33d' },
  dimmed: { opacity: 0.55 },
  label: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: '600' },
  darkLabel: { color: '#25292e' },
});
```

#### Памятка по стилям

`flex: 1` позволяет контейнеру занимать доступное пространство. `gap` задаёт расстояние между соседними элементами. `alignItems` выравнивает по поперечной оси, `justifyContent` — по главной. В React Native основной порядок Flexbox обычно вертикальный; горизонтальное расположение включаем через `flexDirection: 'row'`.

**Результат этапа:** готовы два независимых компонента, которые используем в итоговом экране ниже.

---

### 05 · Use an image picker

**Выбор фотографии через системный интерфейс.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/image-picker/)

Операция выбора состоит из двух частей: система возвращает результат, а приложение решает, менять ли изображение. Пользователь может закрыть окно без выбора — это нормальный сценарий.

#### Состояние экрана

**Фрагмент внутри компонента главного экрана:**

```tsx
const [selectedImage, setSelectedImage] = useState<string | undefined>();
const [isEditing, setIsEditing] = useState(false);
```

`selectedImage` содержит адрес фотографии, `isEditing` включает инструменты. Переменная состояния сохраняет значение между рендерами, а её setter сообщает React, что интерфейс нужно обновить.

#### Обработчик выбора

**Фрагмент, требующий импорта `expo-image-picker`:**

```tsx
async function pickImage() {
  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (result.canceled) return;
    const image = result.assets?.[0];
    if (!image) return;

    setSelectedImage(image.uri);
    setIsEditing(true);
  } catch (error) {
    console.error(error);
    setMessage('Не удалось открыть выбор фотографии.');
  }
}
```

| Часть | Смысл |
| :--- | :--- |
| `await` | Ожидаем завершения выбора |
| `mediaTypes` | Ограничиваем выбор изображениями |
| `allowsEditing` | Разрешаем доступное на мобильной платформе редактирование |
| `quality` | Указываем желаемое качество результата, не его размеры |
| `canceled` | Отличаем отмену от выбора |
| `assets[0].uri` | Получаем адрес первого выбранного файла |

#### Разрешения и отмена

Системный picker и широкий доступ ко всей медиатеке — разные операции. Не запрашиваем все разрешения заранее ради одной кнопки. Для конкретной версии ОС и SDK сверяем требования [ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/). Сохранение в медиатеку рассматриваем отдельно.

В браузере открываем picker непосредственно из обработчика нажатия. Отмена оставляет прежнее фото; сообщение об ошибке показываем только при реальном сбое.

**Проверка:** выбираем фотографию, затем открываем picker снова и отменяем. Ранее выбранное изображение должно остаться.

---

### 06 · Create a modal

**Модальное окно и список стикеров.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/create-a-modal/)

Окно выбора накладывается поверх редактора. Его состояние хранится на главном экране, а компонент получает три вещи: признак открытия, обработчик закрытия и обработчик выбора.

#### Данные списка

**Файл: `src/constants/stickers.ts`**

```ts
import type { ImageSourcePropType } from 'react-native';

export type StickerItem = {
  id: string;
  title: string;
  source: ImageSourcePropType;
};

export const stickers: StickerItem[] = [
  { id: '1', title: 'Стикер 1', source: require('../../assets/images/emoji1.png') },
  { id: '2', title: 'Стикер 2', source: require('../../assets/images/emoji2.png') },
  { id: '3', title: 'Стикер 3', source: require('../../assets/images/emoji3.png') },
  { id: '4', title: 'Стикер 4', source: require('../../assets/images/emoji4.png') },
  { id: '5', title: 'Стикер 5', source: require('../../assets/images/emoji5.png') },
  { id: '6', title: 'Стикер 6', source: require('../../assets/images/emoji6.png') },
];
```

Пути `require` записываем явно. Сборщик должен увидеть, какие локальные изображения входят в приложение.

#### Готовое окно выбора

**Файл: `src/components/StickerPicker.tsx`**

```tsx
import { Modal, View, Text, Pressable, FlatList, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { stickers, type StickerItem } from '../constants/stickers';

type Props = {
  visible: boolean;
  onClose: () => void;
  onSelect: (sticker: StickerItem) => void;
};

export default function StickerPicker({ visible, onClose, onSelect }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Закрыть выбор стикера"
        />
        <SafeAreaView style={styles.sheet} edges={['bottom', 'left', 'right']}>
          <View style={styles.header}>
            <Text style={styles.title}>Выбери стикер</Text>
            <Pressable onPress={onClose} accessibilityRole="button" hitSlop={12}>
              <Text style={styles.close}>Закрыть</Text>
            </Pressable>
          </View>
          <FlatList
            horizontal
            data={stickers}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => { onSelect(item); onClose(); }}
                accessibilityRole="button"
                accessibilityLabel={item.title}
              >
                <Image source={item.source} style={styles.sticker} />
              </Pressable>
            )}
          />
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.55)' },
  sheet: { backgroundColor: '#3b4149', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  close: { color: '#ffd33d', fontSize: 16 },
  list: { padding: 20, gap: 20 },
  sticker: { width: 72, height: 72, resizeMode: 'contain' },
});
```

`FlatList` отвечает за отображение коллекции. Стабильный `id` помогает React различать элементы. Нажатие вызывает `onSelect`, а затем закрывает окно; системное действие «Назад» обрабатывает `onRequestClose`.

**Проверка:** открываем окно, закрываем кнопкой, фоном и кнопкой «Назад» на Android. Затем выбираем стикер и снова открываем список.

---

### 07 · Add gestures

**Перемещение и изменение размера стикера.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/gestures/)

Положение стикера меняется много раз за секунду. Поэтому координаты храним в shared values Reanimated, а не вызываем React setter на каждое движение.

#### Что хранит компонент

| Значение | Назначение |
| :--- | :--- |
| `x`, `y` | Текущее смещение |
| `startX`, `startY` | Смещение в начале нового перетаскивания |
| `scale` | Масштаб изображения |
| `Gesture.Pan()` | Распознаёт перемещение |
| `Gesture.Tap()` | Распознаёт двойное нажатие |

#### Готовый компонент стикера

**Файл: `src/components/Sticker.tsx`**

```tsx
import { StyleSheet, type ImageSourcePropType } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

type Props = { source: ImageSourcePropType };

export default function Sticker({ source }: Props) {
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const scale = useSharedValue(1);
  const enlarged = useSharedValue(false);

  const drag = Gesture.Pan()
    .onStart(() => {
      startX.value = x.value;
      startY.value = y.value;
    })
    .onUpdate((event) => {
      x.value = startX.value + event.translationX;
      y.value = startY.value + event.translationY;
    });

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd((_event, success) => {
      if (!success) return;
      enlarged.value = !enlarged.value;
      scale.value = withSpring(enlarged.value ? 1.5 : 1);
    });

  const position = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { translateY: y.value }],
  }));
  const size = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <GestureDetector gesture={Gesture.Simultaneous(drag, doubleTap)}>
      <Animated.View style={[styles.anchor, position]}>
        <Animated.Image source={source} style={[styles.image, size]} resizeMode="contain" />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  anchor: { position: 'absolute', left: '50%', top: '50%', marginLeft: -40, marginTop: -40 },
  image: { width: 80, height: 80 },
});
```

Начальные координаты нужны, чтобы второе перетаскивание продолжалось от текущего положения. Перемещение применяем к контейнеру, масштаб — к изображению. Так преобразования не заменяют друг друга.

> **Учебное ограничение:** стикер разрешено двигать за границы фотографии. Область экспорта обрежет выходящую часть. Для строгих границ можно добавить ограничение координат с учётом размера холста и текущего масштаба.

Reanimated 4 устанавливаем вместе с `react-native-worklets`. В стандартном Expo-проекте Babel-настройка предусмотрена `babel-preset-expo`; вручную добавлять плагины из старых инструкций не требуется. [Справочник Reanimated](https://docs.expo.dev/versions/latest/sdk/reanimated/).

**Проверка:** несколько раз перетаскиваем стикер, дважды нажимаем для увеличения и ещё дважды — для возврата размера.

---

### 08 · Take a screenshot

**Экспорт области редактора на Android и iOS.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/screenshot/)

Сохраняем фотографию вместе со стикером. Кнопки и вкладки в результат попадать не должны, поэтому ссылку устанавливаем на отдельную область композиции.

#### Ссылка на область снимка

**Фрагмент внутри главного экрана:**

```tsx
const canvasRef = useRef<View>(null);

// В JSX внутри return:
<View ref={canvasRef} collapsable={false}>
  {/* Здесь только фотография и стикер. */}
</View>
```

`ref` предоставляет доступ к конкретному отображённому контейнеру. `collapsable={false}` сохраняет нативный контейнер, который нужен для захвата.

#### Модуль сохранения на телефоне

**Файл: `src/utils/saveComposition.native.ts`**

```ts
import type { RefObject } from 'react';
import type { View } from 'react-native';
import { captureRef, releaseCapture } from 'react-native-view-shot';
import { Asset, requestPermissionsAsync } from 'expo-media-library';

export async function saveComposition(ref: RefObject<View | null>): Promise<void> {
  if (!ref.current) throw new Error('Область редактора ещё не готова.');

  const permission = await requestPermissionsAsync(true);
  if (!permission.granted) {
    throw new Error('Разреши добавление фотографий в настройках устройства.');
  }

  const uri = await captureRef(ref, {
    format: 'png',
    quality: 1,
    result: 'tmpfile',
  });

  try {
    await Asset.create(uri);
  } finally {
    releaseCapture(uri);
  }
}
```

Сначала получаем разрешение на запись, затем создаём временный PNG, добавляем его в медиатеку и освобождаем временный файл. Отказ в разрешении должен завершать операцию с понятным сообщением.

> **Совместимость API:** в актуальном справочнике MediaLibrary используется `Asset.create(uri)`. В старых версиях SDK встречается `MediaLibrary.saveToLibraryAsync(uri)`. Не смешиваем код разных API: для старого проекта сверяем выбранную версию в документации; для нового используем реализацию выше. [Справочник MediaLibrary](https://docs.expo.dev/versions/latest/sdk/media-library/).

Снимок получает размеры отображённого холста; это не экспорт исходной фотографии в полном разрешении. Для профессионального редактора нужен отдельный рендер с нужными выходными размерами.

**Проверка:** после сохранения открываем медиатеку. На изображении должна быть композиция без интерфейса приложения.

---

### 09 · Handle platform differences

**Одинаковое действие, разные способы сохранения.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/platform-differences/)

В браузере экспортируем DOM-элемент и запускаем загрузку файла. Медиатека телефона здесь не используется. Реализации разделяем по расширениям, чтобы браузерный код не выполнялся на Android и iOS.

#### Соответствие платформ и файлов

| Файл | Где используется |
| :--- | :--- |
| `saveComposition.native.ts` | Android и iOS |
| `saveComposition.web.ts` | Веб-браузер |
| `saveComposition.ts` | Резервный модуль для типов и других платформ |

Импорт на экране один: `import { saveComposition } from '../../utils/saveComposition'`. Сборщик выбирает нужную реализацию.

#### Сохранение в браузере

**Файл: `src/utils/saveComposition.web.ts`**

```ts
import type { RefObject } from 'react';
import type { View } from 'react-native';
import * as domToImage from 'dom-to-image';

export async function saveComposition(ref: RefObject<View | null>): Promise<void> {
  // React Native Web представляет View узлом DOM.
  const node = ref.current as unknown as HTMLElement | null;
  if (!node) throw new Error('Область редактора ещё не готова.');

  const dataUrl = await domToImage.toPng(node);
  const link = document.createElement('a');
  link.download = `stickersmash-${Date.now()}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
  }
}
```

**Файл: `src/utils/saveComposition.ts`**

```ts
import type { RefObject } from 'react';
import type { View } from 'react-native';

export async function saveComposition(_ref: RefObject<View | null>): Promise<void> {
  throw new Error('Сохранение не настроено для этой платформы.');
}
```

Резервный файл задаёт тот же интерфейс функции. Его существование также помогает TypeScript разрешить импорт без платформенного суффикса.

#### Платформенные условия

Для небольших отличий можно использовать `Platform.OS`. Например:

```tsx
import { Platform } from 'react-native';

const successMessage = Platform.OS === 'web'
  ? 'Файл подготовлен для загрузки браузером.'
  : 'Изображение добавлено в медиатеку.';
```

> **Ограничения веб-экспорта:** `dom-to-image` — учебное решение из туториала. Поддержка зависит от браузера; удалённые изображения могут требовать CORS. Проверяем итоговый файл в целевом браузере, включая Safari, а при ограничениях выбираем другое средство рендера. Браузерная загрузка не доказывает, что пользователь уже сохранил файл на диск.

**Проверка:** в вебе запускается загрузка PNG, на телефоне результат появляется в медиатеке.

---

### 10 · Configure status bar, splash screen and app icon

**Завершение оформления приложения.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/configuration/)

| Элемент | Когда виден | Где настраиваем |
| :--- | :--- | :--- |
| Status bar | При работе приложения | `StatusBar` в корневом макете |
| Splash screen | До готовности интерфейса | Плагин `expo-splash-screen` |
| App icon | На устройстве и в системных интерфейсах | Поле `icon` и настройки платформ |

#### Строка состояния

В корневом макете уже используется `<StatusBar style="light" />`: для тёмного интерфейса выбираем светлые системные значки.

#### Конфигурация приложения

**Пример полного минимального `app.json` для учебного проекта:**

```json
{
  "expo": {
    "name": "StickerSmash",
    "slug": "sticker-smash",
    "version": "1.0.0",
    "orientation": "portrait",
    "userInterfaceStyle": "dark",
    "icon": "./assets/images/icon.png",
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 200,
          "resizeMode": "contain",
          "backgroundColor": "#25292e"
        }
      ],
      [
        "expo-media-library",
        {
          "photosPermission": "Приложение использует выбранные фотографии для создания композиции.",
          "savePhotosPermission": "Разрешите сохранять готовые композиции в медиатеку."
        }
      ]
    ]
  }
}
```

В существующем проекте объединяем эти поля с текущей конфигурацией, сохраняя необходимые плагины, идентификаторы, веб-настройки и настройки сборки. Не заменяем файл вслепую.

#### Подготовка графики

Для `icon.png` используем квадратное изображение 1024 × 1024. Проверяем различимость символа в небольшом размере. Для splash выбираем простой знак и согласованный фон; мелкий текст при запуске обычно бесполезен.

Настройки плагинов меняют нативную конфигурацию. После таких изменений пересобираем приложение. Expo Go не заменяет проверку стартового экрана и установленной иконки в собственной сборке.

**Результат этапа:** приложение получает согласованные цвета, стартовый экран и название.

---

### 11 · Learning resources

**Материалы для дальнейшего изучения.**

📖 [Раздел документации](https://docs.expo.dev/tutorial/follow-up/)

После редактора полезно двигаться от управления состоянием к хранению данных, затем к сетевым запросам и самостоятельным сборкам.

| Тема | Официальный материал | Что изучить следующим |
| :--- | :--- | :--- |
| React | [Быстрый старт](https://react.dev/learn) | Компоненты, props, состояние, обработчики |
| TypeScript | [Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) | Типы объектов, union-типы, интерфейсы |
| React Native | [Основы](https://reactnative.dev/docs/getting-started) | Компоненты, стили, списки |
| Expo Router | [Введение](https://docs.expo.dev/router/introduction/) | Вложенные маршруты и параметры |
| Gesture Handler | [Документация](https://docs.swmansion.com/react-native-gesture-handler/) | Виды и композиция жестов |
| Reanimated | [Документация](https://docs.swmansion.com/react-native-reanimated/) | Shared values, animated styles, анимации |
| Development build | [Введение](https://docs.expo.dev/develop/development-builds/introduction/) | Собственная сборка для разработки |
| EAS | [Документация](https://docs.expo.dev/eas/) | Сборка и распространение приложения |
| Отладка | [Инструменты Expo](https://docs.expo.dev/debugging/tools/) | Поиск ошибок и анализ выполнения |

#### Идеи для самостоятельной практики

1. Добавить несколько стикеров с отдельными идентификаторами.
2. Ограничить их перемещение границами фотографии.
3. Добавить удаление выбранного стикера.
4. Реализовать поворот и масштабирование двумя пальцами.
5. Сохранять черновик, чтобы восстановить редактирование после перезапуска.
6. Добавить выбор размера экспортируемого изображения.

> Каждое улучшение проверяем отдельно. Например, для нескольких стикеров нужно хранить массив объектов, а не одно значение `pickedSticker`.

---

## Сборка примеров в один экран

После создания компонентов связываем выбор фото, открытие окна, стикер и сохранение. Ниже приведён полный файл главного экрана для примеров этого README.

### Состояние и действия

| Состояние | Начальное значение | Когда меняется |
| :--- | :--- | :--- |
| `selectedImage` | `undefined` | При выборе фотографии |
| `isEditing` | `false` | При переходе к редактированию и сбросе |
| `pickerVisible` | `false` | При открытии и закрытии окна |
| `pickedSticker` | `undefined` | При выборе стикера |
| `stickerRevision` | `0` | При замене фото, стикера и сбросе |
| `imageReady` | `false` | После загрузки фото |
| `saving` | `false` | Во время экспорта |
| `message` | Пустая строка | После ошибки или сохранения |

`stickerRevision` используется в `key`, чтобы новый стикер создавался с исходными координатами. Иначе React может сохранить shared values прежнего экземпляра.

### Полный главный экран

**Файл: `src/app/(tabs)/index.tsx`**

```tsx
import { useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import ActionButton from '../../components/ActionButton';
import ImageViewer from '../../components/ImageViewer';
import StickerPicker from '../../components/StickerPicker';
import Sticker from '../../components/Sticker';
import type { StickerItem } from '../../constants/stickers';
import { saveComposition } from '../../utils/saveComposition';

const background = require('../../../assets/images/background-image.png');

export default function EditorScreen() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>();
  const [isEditing, setIsEditing] = useState(false);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [pickedSticker, setPickedSticker] = useState<StickerItem | undefined>();
  const [stickerRevision, setStickerRevision] = useState(0);
  const [imageReady, setImageReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const canvasRef = useRef<View>(null);
  const saveLock = useRef(false);
  const { width } = useWindowDimensions();
  const canvasWidth = Math.min(320, Math.max(120, width - 40));

  function resetSticker() {
    setPickedSticker(undefined);
    setStickerRevision((value) => value + 1);
  }

  async function pickImage() {
    if (saveLock.current) return;
    setMessage('');
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });
      if (result.canceled) return;
      const image = result.assets?.[0];
      if (!image) return;
      if (image.uri !== selectedImage) setImageReady(false);
      setSelectedImage(image.uri);
      resetSticker();
      setIsEditing(true);
    } catch (error) {
      console.error(error);
      setMessage('Не удалось открыть выбор фотографии.');
    }
  }

  function resetEditor() {
    if (selectedImage) setImageReady(false);
    setSelectedImage(undefined);
    setIsEditing(false);
    setPickerVisible(false);
    resetSticker();
    setMessage('');
  }

  async function saveImage() {
    if (saveLock.current || !imageReady) return;
    saveLock.current = true;
    setSaving(true);
    setMessage('');
    try {
      await saveComposition(canvasRef);
      setMessage(Platform.OS === 'web'
        ? 'Файл подготовлен для загрузки браузером.'
        : 'Изображение добавлено в медиатеку.');
    } catch (error) {
      console.error(error);
      setMessage(error instanceof Error ? error.message : 'Не удалось сохранить изображение.');
    } finally {
      saveLock.current = false;
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.page} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>StickerSmash</Text>
        <Text style={styles.subtitle}>Фото + стикер = твоя композиция</Text>

        <View
          ref={canvasRef}
          collapsable={false}
          style={[styles.canvas, { width: canvasWidth, height: canvasWidth * 1.25 }]}
        >
          <ImageViewer
            key={selectedImage ?? 'default-photo'}
            fallback={background}
            uri={selectedImage}
            onReady={() => setImageReady(true)}
          />
          {pickedSticker && (
            <Sticker key={stickerRevision} source={pickedSticker.source} />
          )}
        </View>

        <View style={[styles.actions, { width: canvasWidth }]}>
          {isEditing ? (
            <>
              <ActionButton
                label="Добавить стикер"
                primary
                disabled={saving}
                onPress={() => setPickerVisible(true)}
              />
              <ActionButton
                label={saving ? 'Сохранение…' : 'Сохранить композицию'}
                disabled={saving || !imageReady}
                onPress={() => { void saveImage(); }}
              />
              <ActionButton
                label="Выбрать другое фото"
                disabled={saving}
                onPress={() => { void pickImage(); }}
              />
              <ActionButton label="Сбросить" disabled={saving} onPress={resetEditor} />
            </>
          ) : (
            <>
              <ActionButton label="Выбрать фото" primary onPress={() => { void pickImage(); }} />
              <ActionButton label="Использовать это фото" onPress={() => setIsEditing(true)} />
            </>
          )}
          {!!message && <Text style={styles.message} accessibilityLiveRegion="polite">{message}</Text>}
        </View>
      </ScrollView>

      <StickerPicker
        visible={pickerVisible}
        onClose={() => setPickerVisible(false)}
        onSelect={(sticker) => {
          setPickedSticker(sticker);
          setStickerRevision((value) => value + 1);
          setMessage('');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#25292e' },
  content: { alignItems: 'center', padding: 20, gap: 16 },
  title: { color: '#ffd33d', fontSize: 28, fontWeight: '700' },
  subtitle: { color: '#b9c0ca', textAlign: 'center' },
  canvas: { position: 'relative', overflow: 'hidden', borderRadius: 20, backgroundColor: '#3b4149' },
  actions: { gap: 12 },
  message: { color: '#fff', textAlign: 'center', lineHeight: 22 },
});
```

### Почему экран устроен именно так

- `ScrollView` позволяет добраться до кнопок на небольшом экране.
- Размер холста ограничен шириной окна, поэтому он не выходит за края телефона.
- Область `canvasRef` включает только фото и стикер.
- `imageReady` предотвращает экспорт до загрузки фотографии.
- `saving` отключает повторные действия, а `saveLock` блокирует повторный запуск даже до следующего рендера.
- Сообщение об успехе появляется после завершения соответствующего API.
- При смене изображения прежний стикер сбрасывается.
- `finally` снимает блокировку сохранения при успехе и при ошибке.

> Движение стикера и взаимодействие со `ScrollView` проверяем на телефоне. В более сложном редакторе отдельно настраиваем приоритеты жестов и блокировку прокрутки при перетаскивании.

### Итоговая структура файлов

| Каталог | Содержимое |
| :--- | :--- |
| `src/app` | `_layout.tsx`, `+not-found.tsx` |
| `src/app/(tabs)` | `_layout.tsx`, `index.tsx`, `about.tsx` |
| `src/components` | `ActionButton.tsx`, `ImageViewer.tsx`, `StickerPicker.tsx`, `Sticker.tsx` |
| `src/constants` | `stickers.ts` |
| `src/utils` | `saveComposition.ts`, `saveComposition.native.ts`, `saveComposition.web.ts` |
| `assets/images` | Фотография, стикеры, иконка, splash-изображение |

---

## Проверка результата

> Этот список предназначен для проверки приложения после переноса примеров в проект. Наличие кода в README само по себе не означает, что приложение уже собрано и протестировано.

### Проверка инструментами

Из корня Expo-проекта:

```bash
npx tsc --noEmit
npx expo-doctor
npx expo start
```

`tsc` проверяет типы без создания JavaScript-файлов. Expo Doctor помогает найти проблемы зависимостей и конфигурации. Если в проекте есть скрипт `lint`, отдельно запускаем `npm run lint`.

### Ручные сценарии

| № | Действие | Ожидаемый результат |
| :---: | :--- | :--- |
| 1 | Открыть приложение | Видны фото по умолчанию и две кнопки |
| 2 | Переключить вкладку | Открывается описание |
| 3 | Выбрать фото | Новое фото появляется в редакторе |
| 4 | Отменить выбор | Текущее фото не меняется |
| 5 | Использовать фото по умолчанию | Появляются инструменты редактирования |
| 6 | Открыть окно стикеров | Появляется список поверх экрана |
| 7 | Закрыть окно разными способами | Редактор остаётся доступным |
| 8 | Выбрать стикер | Он появляется поверх фотографии |
| 9 | Перетащить его несколько раз | Движение продолжается с текущей позиции |
| 10 | Дважды нажать два раза | Масштаб увеличивается и возвращается |
| 11 | Сохранить на телефоне | PNG появляется в медиатеке |
| 12 | Отказать в разрешении | Появляется понятное сообщение |
| 13 | Сохранить в вебе | Браузер предлагает загрузку PNG |
| 14 | Нажать «Сбросить» | Возвращается начальное состояние |
| 15 | Открыть неизвестный URL | Появляется экран ошибки со ссылкой домой |
| 16 | Проверить маленький экран | Кнопки доступны через прокрутку |

Проверяем отдельно Android, iOS и веб: успех на одной платформе не подтверждает работу остальных.

---

## Частые ошибки

<details>
<summary><strong>Команда Expo выполняется не из того каталога</strong></summary>

В терминале переходим в папку проекта, где находится `package.json`:

```bash
cd StickerSmash
npx expo start
```

Имя каталога подставляем своё. Не создаём новый проект внутри существующего только ради запуска сервера.

</details>

<details>
<summary><strong>Телефон не открывает проект по QR-коду</strong></summary>

Проверяем, что сервер запущен, телефон и компьютер доступны друг другу по сети, VPN не мешает соединению, а версия Expo Go совместима с SDK. На iPhone при требовании входа используем один Expo-аккаунт в CLI и Expo Go.

Если локальная сеть блокирует соединение, можно попробовать туннель:

```bash
npx expo start --tunnel
```

Туннель требует доступа к внешнему сервису и может предложить установить дополнительный пакет.

</details>

<details>
<summary><strong>После установки библиотек остаётся старая ошибка</strong></summary>

Останавливаем Metro и запускаем с очисткой его кеша:

```bash
npx expo start --clear
```

Если это не помогает, читаем текст ошибки и запускаем `npx expo-doctor`. Не удаляем lock-файл без причины: он фиксирует версии зависимостей.

</details>

<details>
<summary><strong>Изображение не найдено или не отображается</strong></summary>

Проверяем расширение, регистр и путь. В нашем примере `src/app/(tabs)/index.tsx` поднимается на три уровня до корня: `../../../assets/images/background-image.png`. Файл `src/constants/stickers.ts` поднимается на два.

У локального `require` путь должен быть статическим. Для URI используем объект `{ uri }`.

</details>

<details>
<summary><strong>Вкладки дублируются или показывают лишние экраны</strong></summary>

Проверяем, не остались ли старые `src/app/index.tsx` и `src/app/about.tsx` после переноса в `(tabs)`. В папке маршрутов не размещаем кнопки, константы и утилиты. Объединяем настройки с фактической структурой проекта.

</details>

<details>
<summary><strong>Жесты не работают или стикер возвращается назад</strong></summary>

Проверяем `GestureHandlerRootView`, установку Reanimated и Worklets, совместимость версий. В обработчике нового drag сохраняем старые координаты. После установки нативной зависимости в собственную development build пересобираем её.

</details>

<details>
<summary><strong>Сохранение завершается ошибкой</strong></summary>

Проверяем разрешение записи, готовность фото, существование `canvasRef.current` и `collapsable={false}`. Для нового MediaLibrary используем `Asset.create`, для старого — API своей версии.

В браузере проверяем работу `dom-to-image`, изображения из других доменов и ограничения браузера. Нативный модуль сохранения не должен подменять веб-реализацию.

</details>

<details>
<summary><strong>Иконка или splash не изменились</strong></summary>

Проверяем пути в `app.json` и наличие файлов. Настройки config plugins требуют новой нативной сборки; перезапуска Metro недостаточно. Проверяем результат в собственной сборке приложения.

</details>

---

## Отправка изменений в Git

В задании требуется отправить изменения в репозиторий. Подготовленный README нужно положить в корень своего проекта и выполнить команды из этого каталога.

### 1. Смотрим состояние

```bash
git status
git diff -- README.md
```

Первая команда показывает изменённые файлы, вторая — изменения конспекта. Если имя файла в репозитории `readme.md`, используем именно этот регистр.

### 2. Добавляем конспект и создаём коммит

```bash
git add README.md
git commit -m "docs: expand Expo tutorial notes"
```

Добавляем конкретный файл, чтобы случайно не включить посторонние изменения.

### 3. Отправляем в текущую ветку

Если у ветки уже настроена связь с удалённой:

```bash
git push
```

Если связь ещё не настроена:

```bash
git branch --show-current
git remote -v
```

После проверки подставляем фактическое имя ветки:

```bash
git push -u origin <имя-ветки>
```

`<имя-ветки>` — обозначение для замены, а не часть команды. Например, для ветки `main` команда будет `git push -u origin main`.

### Если репозиторий ещё не создан

Только в каталоге, который пока не является Git-репозиторием:

```bash
git init
git branch -M main
git add README.md
git commit -m "docs: add Expo tutorial notes"
git remote add origin <URL-вашего-репозитория>
git push -u origin main
```

Создаём пустой удалённый репозиторий заранее. Если он уже содержит другие коммиты, сначала согласуем истории; не применяем принудительную отправку.

> В Git не добавляем `node_modules`, пароли, токены и локальные секреты. Файл зависимостей и lock-файл обычно храним вместе с исходниками приложения. После `push` открываем README в репозитории и проверяем его отображение.

---

## Памятка по Markdown

Конспект оформляем так, чтобы его удобно было читать и в редакторе, и в репозитории.

| Элемент | Запись | Назначение |
| :--- | :--- | :--- |
| Заголовок 1 уровня | `# Название` | Название всего документа |
| Заголовок 2 уровня | `## Раздел` | Основной раздел |
| Заголовок 3 уровня | `### Тема` | Подраздел |
| Жирный текст | `**важно**` | Выделение ключевой мысли |
| Курсив | `*примечание*` | Дополнительный акцент |
| Код в строке | Одинарные обратные кавычки вокруг имени | Файл, команда, переменная |
| Ссылка | `[название](https://example.com)` | Переход к источнику |
| Цитатный блок | `> Примечание` | Пояснение рядом с шагом |
| Маркированный список | `- Элемент` | Набор равноправных пунктов |
| Нумерованный список | `1. Шаг` | Порядок действий |
| Задача | `- [ ] Проверить` | Незавершённый пункт проверки |
| Выполненная задача | `- [x] Проверено` | Только реально выполненная проверка |
| Разделитель | `---` | Визуальная граница разделов |

### Блоки кода

Открываем блок тремя обратными кавычками и указываем язык: `bash`, `tsx`, `ts`, `json`, `text` или `diff`. Закрываем блок такими же тремя кавычками. Метка языка включает подсветку, но не выполняет код.

### Правила аккуратного конспекта

- Оставляем пустую строку после заголовка и перед списком или кодом.
- Соблюдаем последовательность уровней заголовков.
- У каждого полного примера указываем путь файла.
- Отделяем фрагменты от полных файлов.
- Для таблиц используем строку заголовков и разделительную строку.
- Ссылки называем по смыслу, а не «нажми сюда».
- Не отмечаем задачи выполненными до проверки результата.

---

## Словарь терминов

| Термин | Простое объяснение |
| :--- | :--- |
| SDK | Набор библиотек и инструментов определённой версии |
| CLI | Программа, которой управляют командами в терминале |
| Metro | Сборщик, используемый в разработке React Native |
| Компонент | Часть интерфейса с собственными свойствами и поведением |
| Props | Данные, переданные компоненту снаружи |
| State | Данные компонента, изменение которых обновляет интерфейс |
| Hook | Функция React для состояния, ссылок и других возможностей |
| Render | Получение описания интерфейса из компонентов |
| Route | Маршрут, по которому открывается экран |
| Layout | Общий каркас группы экранов |
| Stack | Навигатор со стеком экранов |
| Tabs | Навигатор с вкладками |
| URI | Адрес ресурса, например выбранной фотографии |
| Asset | Ресурс приложения или элемент медиатеки, в зависимости от контекста |
| Modal | Окно поверх текущего интерфейса |
| Gesture | Распознаваемое действие пальцем или указателем |
| Shared value | Значение Reanimated для анимированного состояния |
| Ref | Ссылка на экземпляр элемента или сохраняемое значение |
| DOM | Представление элементов страницы в браузере |
| Config plugin | Инструмент изменения нативной конфигурации при сборке |
| Development build | Собственная сборка с инструментами разработки |
| Commit | Зафиксированный набор изменений Git |
| Push | Отправка локальных коммитов в удалённый репозиторий |

---


