# THEME

# DAISY UI CLASSES

### Global CSS (`@src/global.css`)

The global stylesheet centralizes all theme variables, base styles, and utility classes used across the component library. It is imported once via `src/global.css` and provides:

- **Tailwind & daisyUI setup** — imports `tailwindcss` and registers the `daisyui` plugin with the `light` theme (default).
- **CSS variables** — defines the custom theme colors, Daisy theme tokens, font families, border radius, font sizes, and box shadows used by both Tailwind and component classes.
- **Base body styles** — sets scrollbar colors, smooth scrolling, and the default light/dark body backgrounds.
- **Skeleton loading** — `[data-loading]` attribute support with shimmer animation.
- **Text color utilities** — `.text-main`, `.text-primary`, `.text-fg1`–`.text-fg4`, `.text-yellow`, `.text-red`, `.text-green`, `.text-gray`, `.text-blue`, `.text-white`, `.text-black`, `.text-dual-tone`.
- **Background utilities** — `.bg-main`, `.bg-base-100`–`.bg-base-300`, `.bg-bg4`, `.bg-yellow`, `.bg-red`, `.bg-green`, `.bg-gray`, `.bg-blue`, `.bg-white`, `.bg-black`, `.bg-base-100-transparent`, plus `.hover:\:bg-*` variants.
- **Border utilities** — `.border-sm`, `.border-md`, `.border-lg`.
- **Shadow utilities** — `.shadow-xs`–`.shadow-xl`.
- **Text divider** — `.text-divisor` with decorative borders.
- **Animations** — keyframes for `slide-down`, `slide-left`, `slide-up`, `skeleton-shimmer`, plus `.transition`, `.slide-down`, `.slide-left`, `.slide-up`, `.slide-up-delay-500`, `.slide-up-delay-1000`.
- **Line decorations** — `.line-top-left`, `.line-bottom-right`, `.line-bottom-hover`, `.clicle-bottom-right`, `.square-back-shadow`.

### Daisy UI Classes

The `daisyui` plugin generates utility classes from the theme tokens defined in `global.css`. The following classes are available:

- **Colors** — `.bg-primary`, `.text-primary`, `.border-primary`, `.bg-secondary`, `.text-secondary`, `.bg-accent`, `.text-accent`, `.bg-neutral`, `.text-neutral`, `.bg-info`, `.text-info`, `.bg-success`, `.text-success`, `.bg-warning`, `.text-warning`, `.bg-error`, `.text-error`
- **Sizes** — `.text-xs`, `.text-sm`, `.text-base`, `.text-lg`, `.text-xl`, `.text-2xl`, `.text-3xl`, `.text-4xl`
- **Radius** — `.rounded-sm`, `.rounded-md`, `.rounded-lg`, `.rounded-xl`, `.rounded-2xl`
- **Shadows** — `.shadow-xs`, `.shadow-sm`, `.shadow-md`, `.shadow-lg`, `.shadow-xl`
- **Backgrounds** — `.bg-base-100`, `.bg-base-200`, `.bg-base-300`, `.bg-bg4`, `.bg-main`, `.bg-white`, `.bg-black`, `.bg-yellow`, `.bg-red`, `.bg-green`, `.bg-gray`, `.bg-blue`, `.bg-base-100-transparent`
- **Text colors** — `.text-main`, `.text-fg1`, `.text-fg2`, `.text-fg3`, `.text-fg4`, `.text-yellow`, `.text-red`, `.text-green`, `.text-gray`, `.text-blue`, `.text-white`, `.text-black`, `.text-dual-tone`
- **Hover backgrounds** — `.hover:\:bg-base-100`, `.hover:\:bg-base-200`, `.hover:\:bg-base-300`, `.hover:\:bg-bg4`
- **Borders** — `.border-sm`, `.border-md`, `.border-lg`
- **Transitions** — `.transition`
- **Animations** — `.slide-down`, `.slide-left`, `.slide-up`, `.slide-up-delay-500`, `.slide-up-delay-1000`

# COMPONENTS

### Card

```tsx
import { Card } from '@apps/daisy-ui-storybook/components/common/common.card';

<Card>
  // Root className: w-full card border-sm rounded-sm p-4
  <Text bold>Default Card</Text>
  <Text>
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo amet aperiam vel rerum facere sit
    atque mollitia, eligendi molestiae placeat nulla? Eaque obcaecati laborum repellendus, sunt ut
    autem labore ipsa.
  </Text>
</Card>;
```

### Text

```tsx
import { Text } from '@apps/daisy-ui-storybook/components/common/common.text';

<Text tag="h1" size="2xl" bold children="Sample Text" opacity="90" color="main" />;
```

### InputField

```tsx
import { InputField } from '@apps/daisy-ui-storybook/components/common/common.input';

<InputField
  // Root className: fieldset w-full
  label="Input Label"
  type="text"
  size="md"
  error="input can't be empty"
  placeholder="Enter text here"
/>;
```

### AreaInputField

```tsx
import { AreaInputField } from '@apps/daisy-ui-storybook/components/common/common.input.area';

<AreaInputField
  // Root className: fieldset w-full
  label="Input Label"
  size="md"
  error="input can't be empty"
  placeholder="Enter text here"
/>;
```

### CurrencyInputField

```tsx
import { CurrencyInputField } from '@apps/daisy-ui-storybook/components/common/common.input.currency';

<CurrencyInputField
  // Root className: fieldset w-full
  label="Input Label"
  size="md"
  error="input can't be empty"
  inputProps={{ value: '0.00' }}
/>;
```

### RadioInputField

```tsx
import { RadioInputField } from '@apps/daisy-ui-storybook/components/common/common.input.radio';

<RadioInputField
  size="sm"
  defaultValue="option1"
  options={[
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
  ]}
/>;
```

### SelectField

```tsx
import { SelectField } from '@apps/daisy-ui-storybook/components/common/common.input.select';

<SelectField
  // Root className: fieldset w-full
  label="Select Label"
  size="md"
  error="select can't be empty"
  description="This is a description for the select input."
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ]}
/>;
```

### Menu

```tsx
import { Menu } from '@apps/daisy-ui-storybook/components/common/common.menu';

<Menu
  // Root className: menu w-full h-full min-w-60 bg-base-100
  items={[
    { icon: 'home', label: 'Home', href: '/' },
    { icon: 'settings', label: 'Settings', href: '/settings' },
    { icon: 'user', label: 'Profile', href: '/profile' },
  ]}
/>;
```

### DescriptionMenu

```tsx
import { DescriptionMenu } from '@apps/daisy-ui-storybook/components/common/common.menu.description';

<DescriptionMenu
  // Root className: menu w-full h-full gap-1 lg:min-w-md bg-base-100
  items={[
    { icon: 'home', label: 'Home', description: 'Go to the home page', href: '/' },
    {
      icon: 'settings',
      label: 'Settings',
      description: 'Adjust your preferences',
      href: '/settings',
    },
    { icon: 'user', label: 'Profile', description: 'View your profile', href: '/profile' },
  ]}
/>;
```

### ConfirmModal

```tsx
import { ConfirmModal } from '@apps/daisy-ui-storybook/components/common/common.modal';

<ConfirmModal
  color="success"
  message="Are you sure you want to proceed?"
  confirmLabel="Confirm"
  closeLabel="Close"
  children="This is a confirm modal. Please confirm your action."
/>;
```

### Pagination

```tsx
import { Pagination } from '@apps/daisy-ui-storybook/components/common/common.pagination';

<Pagination currentPage={3} lastPage={10} />;
```

### Paper

```tsx
import { Paper } from '@apps/daisy-ui-storybook/components/common/common.paper';

<Paper>
  // Root className: paper w-full space-y-4 rounded-sm bg-base-100 p-6 shadow-sm slide-up
  <Text bold>Default Paper</Text>
  <Text>
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo amet aperiam vel rerum facere sit
    atque mollitia, eligendi molestiae placeat nulla? Eaque obcaecati laborum repellendus, sunt ut
    autem labore ipsa.
  </Text>
</Paper>;
```

### Row

```tsx
import { Row } from '@apps/daisy-ui-storybook/components/common/common.container.flex';

<Row
  // Root className: flex flex-row w-full
  gap={4}
  responsive="lg"
  flexX="center"
  flexY="center"
  children={
    <>
      <Button>Button 1</Button>
      <Button>Button 2</Button>
      <Button>Button 3</Button>
    </>
  }
/>;
```

### Column

```tsx
import { Column } from '@apps/daisy-ui-storybook/components/common/common.container.flex';

<Column
  // Root className: w-full h-full flex flex-col
  gap={4}
  responsive="lg"
  flexX="center"
  flexY="center"
  children={
    <>
      <Button>Button 1</Button>
      <Button>Button 2</Button>
      <Button>Button 3</Button>
    </>
  }
/>;
```

### SquareSkeleton

```tsx
import { SquareSkeleton } from '@apps/daisy-ui-storybook/components/common/common.skeleton.square';

<SquareSkeleton 
  // Root className: skeleton w-full h-40 rounded-sm
  className="w-60 h-60" show />;
```

### Button

```tsx
import { Button } from '@apps/daisy-ui-storybook/components/common/common.button';

<Button
  // Root className: btn rounded-sm
>Button 1</Button>;
```

### ResponsiveButton

```tsx
import { ResponsiveButton } from '@apps/daisy-ui-storybook/components/common/common.responsive.buttons';

<ResponsiveButton
  // Root className: relative
  position="bottomRight"
  children={
    <Row responsive="lg">
      <Button>Button 1</Button>
      <Button>Button 2</Button>
      <Button>Button 3</Button>
    </Row>
  }
/>;
```

### ResponsiveMenu

```tsx
import { ResponsiveMenu } from '@apps/daisy-ui-storybook/components/common/common.responsive.menu';

<ResponsiveMenu
  // Root className: relative
  position="bottom"
  children={
    <Menu
      items={[
        { icon: 'home', label: 'Home', href: '/' },
        { icon: 'settings', label: 'Settings', href: '/settings' },
        { icon: 'user', label: 'Profile', href: '/profile' },
      ]}
    />
  }
/>;
```

### StepBar

```tsx
import { StepBar } from '@apps/daisy-ui-storybook/components/common/common.step.bar';

<StepBar
  className="bg-blue"
  direction="horizontal"
  stepItems={[
    { active: true },
    { active: true },
    { active: false },
    { active: false },
    { active: false },
    { active: false },
  ]}
/>;
```

### Steps

```tsx
import { Steps } from '@apps/daisy-ui-storybook/components/common/common.step';

<Steps
  // Root className: steps
  direction="horizontal"
  steps={[
    { label: 'Step 1', active: true },
    { label: 'Step 2', active: false },
    { label: 'Step 3', active: false },
  ]}
/>;
```

### Switch

```tsx
import { Switch } from '@apps/daisy-ui-storybook/components/common/common.switch';

<Switch label="Switch Label" checked />;
```

### Navbar

```tsx
import { Navbar } from '@apps/daisy-ui-storybook/components/navbars/navbar';

<Navbar
  // Root className: topnavbar px-4 sticky shadow-xs top-0 z-40 backdrop-blur-xl bg-base-100-transparent
  className="bg-blue text-white"
  leftComponent={
    <Row gap={4}>
      <Icons iconType="menu" iconSize="1.4rem" />
      <Text bold size="lg">
        Navbar
      </Text>
    </Row>
  }
  centerComponent={
    <Row flexX="center" gap={4}>
      <Text size="md">Navbar</Text>
      <Text size="md">Navbar</Text>
      <Text size="md">Navbar</Text>
    </Row>
  }
  rightComponent={<UserInitials name="Joe Due" />}
/>;
```

### BarChart

```tsx
import { BarChartComponent } from '@apps/daisy-ui-storybook/components/charts/chart.bar';

<BarChartComponent
  // Root className: min-h-120 p-4 border-sm border-default
  data={[
    { name: 'Jan', value: 30, value2: 20 },
    { name: 'Feb', value: 20, value2: 50 },
    { name: 'Mar', value: 50, value2: 40 },
    { name: 'Apr', value: 40, value2: 10 },
    { name: 'May', value: 60, value2: 30 },
  ]}
  dataFields={['value', 'value2']}
  xField="name"
  title="Bar Chart Example"
/>;
```

### LineChart

```tsx
import { LineChartComponent } from '@apps/daisy-ui-storybook/components/charts/chart.line';

<LineChartComponent
  // Root className: min-h-120 p-4 border-sm border-default
  data={[
    { name: 'Jan', value: 30, value2: 20 },
    { name: 'Feb', value: 20, value2: 50 },
    { name: 'Mar', value: 50, value2: 40 },
    { name: 'Apr', value: 40, value2: 10 },
    { name: 'May', value: 60, value2: 30 },
  ]}
  dataFields={['value', 'value2']}
  xField="name"
  title="Line Chart Example"
/>;
```

### PieChart

```tsx
import { PieChartComponent } from '@apps/daisy-ui-storybook/components/charts/chart.pie';

<PieChartComponent
  // Root className: min-h-120 p-4 border-sm border-default
  data={[
    { name: 'Jan', value: 30 },
    { name: 'Feb', value: 20 },
    { name: 'Mar', value: 50 },
    { name: 'Apr', value: 40 },
    { name: 'May', value: 60 },
  ]}
  dataField="value"
  title="Pie Chart Example"
/>;
```

### RadarChart

```tsx
import { RadarChartComponent } from '@apps/daisy-ui-storybook/components/charts/chart.radar';

<RadarChartComponent
  // Root className: min-h-120 p-4 border-sm border-default
  data={[
    { name: 'Jan', value: 30, value2: 20 },
    { name: 'Feb', value: 20, value2: 50 },
    { name: 'Mar', value: 50, value2: 40 },
    { name: 'Apr', value: 40, value2: 10 },
    { name: 'May', value: 60, value2: 30 },
  ]}
  title="Radar Chart Example"
  dataFields={['value', 'value2']}
  nameField="name"
/>;
```

### RadialChart

```tsx
import { RadialChartComponent } from '@apps/daisy-ui-storybook/components/charts/chart.radial';

<RadialChartComponent
  // Root className: min-h-120 p-4 border-sm border-default
  data={[
    { name: 'Jan', value: 30 },
    { name: 'Feb', value: 20 },
    { name: 'Mar', value: 50 },
    { name: 'Apr', value: 40 },
    { name: 'May', value: 60 },
  ]}
  dataField="value"
  title="Radial Chart Example"
/>;
```

### CurrencyCard

```tsx
import { CurrencyCard } from '@apps/daisy-ui-storybook/components/cards/card.currency';

<CurrencyCard
  // Root className: w-full lg:max-w-70
  total="Total Revenue"
  percentage={12}
  amount="12,345"
  percentageClassName="text-green"
  iconType="coin"
/>;
```

### UserInitials

```tsx
import { UserInitials } from '@apps/daisy-ui-storybook/components/users/user.avatar';

<UserInitials 
  // Root className: h-9 w-9 min-w-9 min-h-9 rounded-full border-sm text-fg3
  name="Jane Doe" />;
```

### ThemeSettings

```tsx
import { ThemeSettings } from '@apps/daisy-ui-storybook/components/settings/settings.theme';

<ThemeSettings 
  // Root className: btn rounded-sm
 />;
```

### LangSettings

```tsx
import { LangSettings } from '@apps/daisy-ui-storybook/components/settings/settings.lang';

<LangSettings 
  // Root className: btn rounded-sm
 />;
```

### ReadSettings

```tsx
import { ReadSettings } from '@apps/daisy-ui-storybook/components/settings/settings.load';

<ReadSettings />;
```

### TitleIcon

```tsx
import { TitleIcon } from '@apps/daisy-ui-storybook/components/common/common.title.Icon';

<TitleIcon 
  // Root className: border-b pb-2 mb-2
  title="Section Title" icon="settings" />;
```

### TabList

```tsx
import { TabList } from '@apps/daisy-ui-storybook/components/common/common.tab.nav';

<TabList 
  // Root className: w-full
  items={[{ label: 'Tab 1', icon: 'home', content: <div>Content 1</div> }]} />;
```

### InnerHTML

```tsx
import { InnerHTML } from '@apps/daisy-ui-storybook/components/common/common.container.innerHTML';

<InnerHTML html="<p>Hello <b>World</b></p>" />;
```

### LoadScreen

```tsx
import { LoadScreen } from '@apps/daisy-ui-storybook/components/common/common.load.screen';

<LoadScreen 
  // Root className: absolute w-screen h-screen bg-black z-50
  title="Loading..." />;
```

### Icons

```tsx
import { Icons } from '@apps/daisy-ui-storybook/components/common/common.icon';

<Icons 
  // Root className: icon block
  iconType="home" iconSize="1.2rem" />;
```

### Table

```tsx
import { Table } from '@apps/daisy-ui-storybook/components/common/common.table';

<Table 
  // Root className: w-full
  items={[{ id: 1, name: 'Test' }]} columns={[{ label: 'Name', key: 'name' }]} />;
```

### Page

```tsx
import { Page } from '@apps/daisy-ui-storybook/components/common/common.container.page';

<Page>
  // Root className: flex flex-col items-center gap-2 pb-20 max-w-350 m-auto
  <div>Content</div>
</Page>;
```

### If

```tsx
import { If } from '@apps/daisy-ui-storybook/components/common/common.container.if';

<If condition={true} true={<div>True</div>} false={<div>False</div>} />;
```

### IconButton

```tsx
import { IconButton } from '@apps/daisy-ui-storybook/components/common/common.button.icon';

<IconButton 
  // Root className: btn rounded-sm
  iconType="save" size="md">
  Save
</IconButton>;
```

### SwapElements

```tsx
import { SwapElements } from '@apps/daisy-ui-storybook/components/common/common.swap.elements';

<SwapElements
  // Root className: swap
  active={false}
  swapEffect="rotate"
  offElement={<div>Off</div>}
  onElement={<div>On</div>}
/>;
```

### PageSection

```tsx
import { PageSection } from '@apps/daisy-ui-storybook/components/common/common.container.section';

<PageSection 
  // Root className: w-full p-12 my-6
  id="section1">
  <div>Content</div>
</PageSection>;
```

### Chart

```tsx
import { Chart } from '@apps/daisy-ui-storybook/components/common/common.container.chart';

<Chart>
  // Root className: min-h-120 p-4 border-sm border-default
  <div>Chart Content</div>
</Chart>;
```

### MaskInputField

```tsx
import { MaskInputField } from '@apps/daisy-ui-storybook/components/common/common.input.mask';

<MaskInputField 
  // Root className: fieldset w-full
  label="Phone" mask="(xx) xxxxx-xxxx" />;
```

### Badge

```tsx
import { Badge } from '@apps/daisy-ui-storybook/components/common/common.badge';

<Badge 
  // Root className: indicator
  content={5} color="red">
  <div>Item</div>
</Badge>;
```

### ImageBox

```tsx
import { ImageBox } from '@apps/daisy-ui-storybook/components/common/ImageBox';

<ImageBox 
  // Root className: w-full max-w-md md:max-w-4xl bg-gray-200 overflow-hidden
  src="/img.jpg" alt="Example" width={200} height={200} />;
```

### Form

```tsx
import { Form } from '@apps/daisy-ui-storybook/components/common/common.container.forms';

<Form 
  // Root className: w-full h-full flex flex-col justify-start gap-4
  onSubmit={e => e.preventDefault()}>
  <div>Inputs</div>
</Form>;
```

### NotificationList

```tsx
import { NotificationList } from '@apps/daisy-ui-storybook/components/common/common.notification';

<NotificationList 
  // Root className: p-4 bg-base-100 shadow-lg
  title="Alerts" notifications={[{ id: '1', message: 'Hello' }]} />;
```

### Breadcumbs

```tsx
import { Breadcumbs } from '@apps/daisy-ui-storybook/components/common/common.breadcumbs';

<Breadcumbs 
  // Root className: breadcrumbs text-sm bg-base-100 px-4 py-2 rounded-md shadow-sm
  items={[{ label: 'Home', href: '/', icon: 'home' }]} />;
```

### Alert

```tsx
import { Alert } from '@apps/daisy-ui-storybook/components/common/common.alert';

<Alert 
  // Root className: alert alert-success
>This is an alert message</Alert>;
```

### Toastify

```tsx
import { Toastify } from '@apps/daisy-ui-storybook/components/common/common.toastify';

<Toastify />;
```

### DataDisplay

```tsx
import { DataDisplay } from '@apps/daisy-ui-storybook/components/common/common.display.data';

<DataDisplay label="Name" value="John Doe" direction="row" />;
```

### SignInScreenV2

```tsx
import { SignInScreenV2 } from '@apps/daisy-ui-storybook/components/authetication/auth.signin.container';

<SignInScreenV2
  // Root className: flex w-full lg:h-full
  data={{ title: 'Welcome', bgImageUrl: '/bg.jpg' }}
  loginForm={<div>Form</div>}
  bgColors={{ from: 'red', to: 'blue' }}
/>;
```

### SignInCarouselScreen

```tsx
import { SignInCarouselScreen } from '@apps/daisy-ui-storybook/components/authetication/auth.signin.container2';

<SignInCarouselScreen
  // Root className: flex w-full lg:h-full
  data={[{ title: 'Welcome', description: 'Hi', imgUrl: '/bg.jpg' }]}
  loginForm={<div>Form</div>}
  bgColors={{ from: 'red', to: 'blue' }}
/>;
```
