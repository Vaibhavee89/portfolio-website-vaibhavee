import { Suspense, lazy, createElement, type ComponentType } from 'react';
import type { LucideIcon, LucideProps } from 'lucide-react';
import {
  Award, Brain, Cloud, Code, Code2, Cpu, Database, GitBranch, Package, Search, Server, Terminal, Workflow,
} from 'lucide-react';
import dynamicIconImports from 'lucide-react/dynamicIconImports';

// Importing the whole lucide set (`import * as`) pulls hundreds of KB into the
// main bundle. Icons used by the default content are bundled; any other icon
// name entered in the admin panel is loaded on demand.
const STATIC_ICONS: Record<string, LucideIcon> = {
  Award, Brain, Cloud, Code, Code2, Cpu, Database, GitBranch, Package, Search, Server, Terminal, Workflow,
};

const lazyCache = new Map<string, LucideIcon>();

const toKebab = (name: string) =>
  name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([a-zA-Z])([0-9])/g, '$1-$2').toLowerCase();

export function resolveIcon(name: string, fallback: LucideIcon): LucideIcon {
  if (STATIC_ICONS[name]) return STATIC_ICONS[name];
  const key = toKebab(name);
  const loader = (dynamicIconImports as Record<string, () => Promise<{ default: ComponentType<LucideProps> }>>)[key];
  if (!loader) return fallback;
  let icon = lazyCache.get(key);
  if (!icon) {
    const Lazy = lazy(loader);
    icon = ((props: LucideProps) =>
      createElement(Suspense, { fallback: createElement(fallback as ComponentType<LucideProps>, props) }, createElement(Lazy as ComponentType<LucideProps>, props))) as unknown as LucideIcon;
    lazyCache.set(key, icon);
  }
  return icon;
}
