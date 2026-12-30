# ![Toast UI ImageEditor](https://user-images.githubusercontent.com/35218826/40895380-0b9f4cd6-67ea-11e8-982f-18121daa3a04.png)

> Full featured image editor using HTML5 Canvas. It's easy to use and provides powerful filters.

[![npm version](https://img.shields.io/npm/v/@jacob3/tui-image-editor.svg)](https://www.npmjs.com/package/@jacob3/tui-image-editor)

This is a fork of [TOAST UI Image Editor](https://github.com/nhn/tui.image-editor) by [NHN Cloud](https://github.com/nhn).

## 🚩 Table of Contents

- [Collect statistics on the use of open source](#Collect-statistics-on-the-use-of-open-source)
- [Install](#-install)
- [Upgrading to v4](#-upgrading-to-v4)
- [Usage](#-usage)
  - [Angular](#angular)
  - [Menu svg icon setting](#menu-svg-icon-setting)

## Collect statistics on the use of open source

TOAST UI ImageEditor applies Google Analytics (GA) to collect statistics on the use of open source, in order to identify how widely TOAST UI ImageEditor is used throughout the world. It also serves as important index to determine the future course of projects. location.hostname (e.g. > “ui.toast.com") is to be collected and the sole purpose is nothing but to measure statistics on the usage. To disable GA, use the following `usageStatistics` option when creating the instance.

```js
const options = {
  //...
  usageStatistics: false,
};

const imageEditor = new tui.ImageEditor('#tui-image-editor-container', options);
```

Or, include [`tui-code-snippet`](https://github.com/nhn/tui.code-snippet)(**v1.4.0** or **later**) and then immediately write the options as follows:

```js
tui.usageStatistics = false;
```

## 💾 Install

```sh
npm install @jacob3/tui-image-editor
```

Add the styles to the `build` options in `angular.json`. The editor is not an ES module, `allowedCommonJsDependencies` turns off the warning that Angular gives for that:

```json
"allowedCommonJsDependencies": ["@jacob3/tui-image-editor"],
"styles": [
  "node_modules/tui-color-picker/dist/tui-color-picker.css",
  "node_modules/@jacob3/tui-image-editor/dist/tui-image-editor.css",
  "src/styles.css"
]
```

## 🚀 Upgrading to v4

Version 4 bundles [fabric.js](https://fabricjs.com) 7 instead of 5, which resolves two security advisories. The options, methods and events of the editor work as in version 3, except for the following:

- Internet Explorer is no longer supported.
- `changeShape()` ignores the `type` option. In version 3 it only changed the name of the type, not the shape itself.
- Fabric is part of the bundle and is no longer installed as a separate dependency.
- If you use the fabric objects or the fabric canvas of the editor directly, read the fabric upgrade guides for [version 6](https://fabricjs.com/docs/upgrading/upgrading-to-fabric-60/) and [version 7](https://fabricjs.com/docs/upgrading/upgrading-to-fabric-70/).
- The React and Vue wrappers are removed.

## 🔨 Usage

### Angular

Create the editor in a component of your application. This example is tested with Angular 22:

```ts
import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  output,
  viewChild,
} from '@angular/core';
import ImageEditor from '@jacob3/tui-image-editor';

@Component({
  selector: 'app-image-editor',
  template: `
    <div #container></div>
    <button type="button" (click)="save()">Save</button>
  `,
})
export class ImageEditorComponent {
  /** Emits the edited image as a data URL */
  readonly saved = output<string>();
  readonly undoStackChanged = output<number>();

  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  private editor?: ImageEditor;

  constructor() {
    afterNextRender(() => {
      this.editor = new ImageEditor(this.container().nativeElement, {
        includeUI: {
          loadImage: { path: 'sampleImage.png', name: 'Sample image' },
          menuBarPosition: 'bottom',
          uiSize: { width: '1000px', height: '700px' },
        },
        cssMaxWidth: 700,
        cssMaxHeight: 500,
        usageStatistics: false,
      });
      this.editor.on('undoStackChanged', (length: number) => this.undoStackChanged.emit(length));
    });

    inject(DestroyRef).onDestroy(() => this.editor?.destroy());
  }

  protected save(): void {
    if (this.editor) {
      this.saved.emit(this.editor.toDataURL());
    }
  }
}
```

The editor is about 750 kB. Load the component with `@defer`, otherwise the application can exceed the default size limit of Angular for the initial bundle:

```html
@defer {
<app-image-editor (saved)="upload($event)" />
}
```

Leave out `includeUI` to use the editor without its default interface and control it with its [methods](https://nhn.github.io/tui.image-editor/latest/ImageEditor).

### Menu svg icon setting

#### There are two ways to set icons.

1. **Use default svg built** into imageEditor without setting svg file path (Features added since version v3.9.0).
2. There is a way to use the **actual physical svg file** and **set the file location manually**.

Can find more details in [this document](https://github.com/nhn/tui.image-editor/blob/master/docs/Basic-Tutorial.md#4-menu-submenu-svg-icon-setting).

See [details](https://nhn.github.io/tui.image-editor/latest) for additional information.
