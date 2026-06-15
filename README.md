# CustomDirectiveFeature

An Angular feature demonstrating the creation and implementation of a custom **Attribute Directive** (`appColorHighlight`) to dynamically manipulate DOM behavior and styles reactively.

## 🚀 Feature Overview

The `appColorHighlight` directive changes the background color of any host element when a user hovers over it (`mouseenter`) and smoothly removes the styling when the mouse leaves (`mouseleave`).

### Key Angular Mechanics Used:
* **`inject()` (Functional DI):** Utilizes Angular's modern `inject` function instead of constructor injection to retrieve core DOM manipulation utilities.
* **`ElementRef`:** References the specific host element the directive is applied to.
* **`Renderer2`:** Safely manipulates the DOM elements without directly touching the native abstraction layer, maintaining compatibility with Server-Side Rendering (SSR).
* **`@HostListener`:** Listens to native DOM events directly from the host element cleanly without manual subscription management.

---

## 🛠️ Implementation

### 1. Directive Code (`color-highlight.directive.ts`)

```typescript
import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appColorHighlight]',
})
export class ColorHighlight {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  // Triggers when mouse hovers over the element
  @HostListener('mouseenter')
  onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', '#ff5f5f');
  }

  // Triggers when mouse leaves the element
  @HostListener('mouseleave')
  onMouseLeave() {
    this.renderer.removeStyle(this.el.nativeElement, 'background-color');
  }
}