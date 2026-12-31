# Changelog

All notable changes to `ozi-device/audio`. The package follows [Semantic Versioning](https://semver.org), with its own version
number. Up to 2.x this component (`ozi-audio`) came inside [`ozi-ui/core`](https://github.com/thomaz-ozi/ozi-ui); the changes below
are for those who come from there.

## [1.0.0-beta.1] — 2026-12-31

First public beta, for `ozi-ui/core` 3.0. **Do not use it in production.**

**Coming from 2.x, check these first**

| In `ozi-ui/core` 2.x | Now |
|---|---|
| `ozi-audio` came with the core | Install `ozi-device/audio`. The `audio` key, the attributes and the address `plugins/ozi-ui/…` of the core stay; the files of the audio are in `plugins/ozi-ui/satellites/audio` |
| The value was the recorded `File`, sent with the form | The value is the text your server answers when saving: `{ "value": "audios/123.webm" }`. A recording that was not saved does not go with the form |
| Your server read the duration and the size in `zldJson` | Reads them in `ozi_json`. The request header is `X-OZI-Load`, not `X-ZLD` |
| `ozi:change` fired after recording, with `file` and `duration` | Fires only when the value changes. For the file, listen to `ozi:audio-recorded` |
| The form could be sent while recording | The submit is blocked until the recording stops |
| Dark mode followed the operating system | Follows your page, as in the core 3.0 |

### Added

- **`el.value` and `wire:model` on the widget itself.** In `player` and `full`, changing the value loads the audio.
- **`data-ozi-audio-required`** and `data-ozi-audio-required-message` (`data-ozi-required` also works).
- **`data-ozi-audio-max-duration`** (seconds): at the limit the recording stops by itself and the widget says so.
- **Discard button** after a recording, in `recorder` and `full`, with the `ozi:audio-discard` event and `discard()` in the API.
- **One message per cause** when recording fails: permission denied, no microphone, not supported in this browser, microphone
  unavailable. `ozi:audio-record-error` carries the cause in `reason`.
- **Keyboard and screen readers:** the timeline and the volume are sliders (arrows, Home, End; Page Up and Page Down on the
  timeline), the mute button and the speed announce their state, and the status is read aloud. The keyboard focus is visible, and
  `prefers-reduced-motion` turns the transitions off.
- **CSS for each theme of the core** (`default`, `bootstrap5`, `tailwind`), loaded with the active theme.
- Eleven public CSS parts to style, such as `.ozi-audio__play` and `.ozi-audio__timeline`. Other classes may change.

### Changed

- **Saving goes only through `ozi-load`,** which loads with the plugin.
- `OZI.components.audio` is the API. `get()` takes the `id`, the element or a selector.
- A server error printed in `data-ozi-error` shows its own text, not the "required" message.
- Sizes follow `--ozi-rem`.
- An invalid mode, a player without audio and errors while playing warn in the console, once, only in development.
  `data-ozi-audio-log` writes to the history of `OZI.inspect()`, not to the console.

### Deprecated

- `window.OziAudio`, `refresh()` and `setIconBase()` still work, with a warning, until 4.0 of the core. Use `OZI.components.audio`,
  `init()` and `oziConf({ core: { urlBase } })`.

### Removed

- The `audio-plugin` integration file of 2.x: `wire:model` goes directly on the widget. Asking for it in `@oziScripts` warns.
- The text key `audio.senderError`.

### Fixed

- `clarity` skin: the trash button discards the recording for real, widgets that arrive later (`ozi-load`, `wire:navigate`) get the
  skin, and the saved value reaches `wire:model`.
- The microphone closes when the recording fails to start after the permission.
