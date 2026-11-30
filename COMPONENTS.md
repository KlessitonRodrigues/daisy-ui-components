# THEME

# DAISY UI CLASSES

### Global CSS (`@src/global.css`)

The global stylesheet centralizes all theme variables, base styles, and utility classes used across the component library. It is imported once via `src/global.css` and provides:

- **Tailwind & daisyUI setup** — imports `tailwindcss` and registers the `daisyui` plugin with the `light` theme (default).
- **CSS variables** — defines the custom theme colors, Daisy theme tokens, font families, border radius, font sizes, and box shadows used by both Tailwind and component classes.
- **Base body styles** — sets scrollbar colors, smooth scrolling, and the default light/dark body backgrounds.
- **Skeleton loading** — `[data-loading]` attribute support with shimmer animation.
- **Text color utilities** — `.text-main`, `.text-primary`, `.text-fg1`–`.text-fg4`, `.text-yellow`, `.text-red`, `.text-green`, `.text-gray`, `.text-blue`, `.text-white`, `.text-black`, `.text-dual-tone`.
- **Background utilities** — `.bg-main`, `.bg-bg1`–`.bg-bg4`, `.bg-yellow`, `.bg-red`, `.bg-green`, `.bg-gray`, `.bg-blue`, `.bg-white`, `.bg-black`, `.bg-bg1-transparent`, plus `.hover:\:bg-*` variants.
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
- **Backgrounds** — `.bg-bg1`, `.bg-bg2`, `.bg-bg3`, `.bg-bg4`, `.bg-main`, `.bg-white`, `.bg-black`, `.bg-yellow`, `.bg-red`, `.bg-green`, `.bg-gray`, `.bg-blue`, `.bg-bg1-transparent`
- **Text colors** — `.text-main`, `.text-fg1`, `.text-fg2`, `.text-fg3`, `.text-fg4`, `.text-yellow`, `.text-red`, `.text-green`, `.text-gray`, `.text-blue`, `.text-white`, `.text-black`, `.text-dual-tone`
- **Hover backgrounds** — `.hover:\:bg-bg1`, `.hover:\:bg-bg2`, `.hover:\:bg-bg3`, `.hover:\:bg-bg4`
- **Borders** — `.border-sm`, `.border-md`, `.border-lg`
- **Transitions** — `.transition`
- **Animations** — `.slide-down`, `.slide-left`, `.slide-up`, `.slide-up-delay-500`, `.slide-up-delay-1000`

# COMPONENTS

### Card

```tsx
import { Card } from '@apps/daisy-ui-storybook/components/common/common.card';

<Card>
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

<SquareSkeleton className="w-60 h-60" show />;
```

### Button

```tsx
import { Button } from '@apps/daisy-ui-storybook/components/common/common.button';

<Button>Button 1</Button>;
```

### ResponsiveButton

```tsx
import { ResponsiveButton } from '@apps/daisy-ui-storybook/components/common/common.responsive.buttons';

<ResponsiveButton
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

### NavbarTop

```tsx
import { NavbarTop } from '@apps/daisy-ui-storybook/components/navbars/navbar.top';

<NavbarTop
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

<UserInitials name="Jane Doe" />;
```

### ThemeSettings

```tsx
import { ThemeSettings } from '@apps/daisy-ui-storybook/components/settings/settings.theme';

<ThemeSettings />;
```

### LangSettings

```tsx
import { LangSettings } from '@apps/daisy-ui-storybook/components/settings/settings.lang';

<LangSettings />;
```

### ReadSettings

```tsx
import { ReadSettings } from '@apps/daisy-ui-storybook/components/settings/settings.load';

<ReadSettings />;
```

### NavBar

```tsx
import { NavBar } from '@apps/daisy-ui-storybook/components/navbars/navbar.fixed';

<NavBar title="App" userName="John Doe" userNotifications={5} />;
```

### ImageRightHeader

```tsx
import { ImageRightHeader } from '@apps/daisy-ui-storybook/components/showcase/showcase.image.right.header';

<ImageRightHeader
  title="Welcome"
  description="Hello world"
  imgSrc="/img.jpg"
  buttonText="Start"
  button2Text="Learn More"
/>;
```

### CardListAndImagesSection

```tsx
import { CardListAndImagesSection } from '@apps/daisy-ui-storybook/components/showcase/showcase.card.list.images';

<CardListAndImagesSection
  title="Features"
  description="Check out our features"
  buttonText="View All"
  features={[{ title: 'F1', description: 'Desc 1', imgSrc: '/f1.jpg' }]}
/>;
```

### HorizontalCarouselSection

```tsx
import { HorizontalCarouselSection } from '@apps/daisy-ui-storybook/components/showcase/showcase.horizontal.carousel';

<HorizontalCarouselSection
  title="Testimonials"
  items={[{ title: 'Great!', imageSrc: '/u1.jpg' }]}
/>;
```

### SimpleFooter

```tsx
import { SimpleFooter } from '@apps/daisy-ui-storybook/components/showcase/showcase.simple.footer';

<SimpleFooter companyName="Company" year={2026} companyEmail="info@company.com" />;
```

### CardListTimeline

```tsx
import { CardListTimeline } from '@apps/daisy-ui-storybook/components/showcase/showcase.card.timeline';

<CardListTimeline items={[{ title: 'Event 1', description: 'Desc 1', imageSrc: '/img1.jpg' }]} />;
```

### CardListSection

```tsx
import { CardListSection } from '@apps/daisy-ui-storybook/components/showcase/showcase.card.list';

<CardListSection
  title="Services"
  buttonText="More"
  features={[{ title: 'S1', description: 'Desc 1' }]}
/>;
```

### Carousel

```tsx
import { Carousel } from '@apps/daisy-ui-storybook/components/common/common.carousel';

<Carousel items={[{ imgUrl: '/img1.jpg', content: <div>Content 1</div> }]} height={500} />;
```

### TitleIcon

```tsx
import { TitleIcon } from '@apps/daisy-ui-storybook/components/common/common.title.Icon';

<TitleIcon title="Section Title" icon="settings" />;
```

### TabList

```tsx
import { TabList } from '@apps/daisy-ui-storybook/components/common/common.tab.nav';

<TabList items={[{ label: 'Tab 1', icon: 'home', content: <div>Content 1</div> }]} />;
```

### InnerHTML

```tsx
import { InnerHTML } from '@apps/daisy-ui-storybook/components/common/common.container.innerHTML';

<InnerHTML html="<p>Hello <b>World</b></p>" />;
```

### LoadScreen

```tsx
import { LoadScreen } from '@apps/daisy-ui-storybook/components/common/common.load.screen';

<LoadScreen title="Loading..." />;
```

### Icons

```tsx
import { Icons } from '@apps/daisy-ui-storybook/components/common/common.icon';

<Icons iconType="home" iconSize="1.2rem" />;
```

### Table

```tsx
import { Table } from '@apps/daisy-ui-storybook/components/common/common.table';

<Table items={[{ id: 1, name: 'Test' }]} columns={[{ label: 'Name', key: 'name' }]} />;
```

### Page

```tsx
import { Page } from '@apps/daisy-ui-storybook/components/common/common.container.page';

<Page>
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

<IconButton iconType="save" size="md">
  Save
</IconButton>;
```

### HorizontalCarousel

```tsx
import { HorizontalCarousel } from '@apps/daisy-ui-storybook/components/common/common.carousel.horizontal';

<HorizontalCarousel
  items={[{ imageSrc: '/1.jpg' }]}
  selected={0}
  handleChangeSelected={i => console.log(i)}
/>;
```

### SwapElements

```tsx
import { SwapElements } from '@apps/daisy-ui-storybook/components/common/common.swap.elements';

<SwapElements
  active={false}
  swapEffect="rotate"
  offElement={<div>Off</div>}
  onElement={<div>On</div>}
/>;
```

### PageSection

```tsx
import { PageSection } from '@apps/daisy-ui-storybook/components/common/common.container.section';

<PageSection id="section1">
  <div>Content</div>
</PageSection>;
```

### Chart

```tsx
import { Chart } from '@apps/daisy-ui-storybook/components/common/common.container.chart';

<Chart>
  <div>Chart Content</div>
</Chart>;
```

### MaskInputField

```tsx
import { MaskInputField } from '@apps/daisy-ui-storybook/components/common/common.input.mask';

<MaskInputField label="Phone" mask="(xx) xxxxx-xxxx" />;
```

### Badge

```tsx
import { Badge } from '@apps/daisy-ui-storybook/components/common/common.badge';

<Badge content={5} color="red">
  <div>Item</div>
</Badge>;
```

### ImageBox

```tsx
import { ImageBox } from '@apps/daisy-ui-storybook/components/common/ImageBox';

<ImageBox src="/img.jpg" alt="Example" width={200} height={200} />;
```

### Form

```tsx
import { Form } from '@apps/daisy-ui-storybook/components/common/common.container.forms';

<Form onSubmit={e => e.preventDefault()}>
  <div>Inputs</div>
</Form>;
```

### NotificationList

```tsx
import { NotificationList } from '@apps/daisy-ui-storybook/components/common/common.notification';

<NotificationList title="Alerts" notifications={[{ id: '1', message: 'Hello' }]} />;
```

### Breadcumbs

```tsx
import { Breadcumbs } from '@apps/daisy-ui-storybook/components/common/common.breadcumbs';

<Breadcumbs items={[{ label: 'Home', href: '/', icon: 'home' }]} />;
```

### Alert

```tsx
import { Alert } from '@apps/daisy-ui-storybook/components/common/common.alert';

<Alert>This is an alert message</Alert>;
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
  data={{ title: 'Welcome', bgImageUrl: '/bg.jpg' }}
  loginForm={<div>Form</div>}
  bgColors={{ from: 'red', to: 'blue' }}
/>;
```

### SignInCarouselScreen

```tsx
import { SignInCarouselScreen } from '@apps/daisy-ui-storybook/components/authetication/auth.signin.container2';

<SignInCarouselScreen
  data={[{ title: 'Welcome', description: 'Hi', imgUrl: '/bg.jpg' }]}
  loginForm={<div>Form</div>}
  bgColors={{ from: 'red', to: 'blue' }}
/>;
```
