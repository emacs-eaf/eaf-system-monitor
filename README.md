### EAF System Monitor
<p align="center">
  <img width="800" src="./screenshot.png">
</p>

System Monitor application for the [Emacs Application Framework](https://github.com/emacs-eaf/emacs-application-framework).

### Load application
[Install EAF](https://github.com/emacs-eaf/emacs-application-framework#install) first, then add below code in your emacs config:

```Elisp
(add-to-list 'load-path "~/.emacs.d/site-lisp/emacs-application-framework/")
(require 'eaf)
(require 'eaf-system-monitor)
```

### Dependency List

| Package       | Description                                                        |
| :--------     | :------                                                            |
| python-psutil | Retrieving information on running processes and system utilization |

### Build the frontend

Use npm with Node.js 20.x (20.19+), 22.x (22.13+) or 24 and later.
EAF's installer runs the build automatically. To build locally, run

```sh
npm ci
npm run lint
npm run build
```

The generated `dist/index.html` uses a deferred classic script because EAF
loads local files through Qt WebEngine. Run `npm run serve` for development.
CPU, memory and process data come from EAF's Python buffer.

ApexCharts and its Vue wrapper are pinned to their last MIT releases
(4.7.0 and 1.8.0). Check the package licenses before updating either pin.

### The keybinding of EAF System Monitor.

| Key   | Event   |
| :---- | :------ |
| `<f12>` | open_devtools |
| `C-n` | js_scroll_up |
| `C-p` | js_scroll_down |
| `C-v` | js_scroll_up_page |
| `M-v` | js_scroll_down_page |
| `M-<` | js_scroll_to_begin |
| `M->` | js_scroll_to_bottom |

