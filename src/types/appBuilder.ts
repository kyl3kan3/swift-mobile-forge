
export interface AppProject {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  template: AppTemplate;
  icon: string;
  screens: AppScreen[];
}

export type AppTemplate = 
  | 'blank'
  | 'ecommerce'
  | 'social'
  | 'blog'
  | 'business';

export type PlatformType = 
  | 'ios'
  | 'android'
  | 'both';

export interface AppScreen {
  id: string;
  name: string;
  components: AppComponent[];
}

export interface ListItem {
  id: string;
  title: string;
  price?: string;
}

export interface AppComponent {
  id: string;
  type: ComponentType;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- per-component props vary by type; strict typing is a larger refactor
  props: Record<string, any>;
}

export type ComponentType =
  | 'text'
  | 'button'
  | 'image'
  | 'input'
  | 'list'
  | 'card'
  | 'navbar'
  | 'tabbar';

export interface ComponentDefinition {
  type: ComponentType;
  label: string;
  icon: string;
  description: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- mirrors AppComponent.props
  defaultProps: Record<string, any>;
}
