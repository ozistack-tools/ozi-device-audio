# ozi-device-audio

> **Beta. Do not use in production.** Not on Packagist yet: install it from GitHub, as shown below.

**`ozi-device/audio` is an audio player and recorder for Laravel and Livewire, configured in HTML.** It plays a file, records from
the microphone and sends the recording to your server. No JavaScript to write, no build step.

It needs **[OZI-UI](https://github.com/thomaz-ozi/ozi-ui-next)** (`ozi-ui/core` 3.0). In 2.x this component came inside the core;
in 3.0 it is a package of its own, and the attributes are the same.

## Install the beta

PHP 8.2+, Laravel 10+ and Git. In a branch or a copy of your app:

```bash
composer config repositories.ozi-ui git https://github.com/thomaz-ozi/ozi-ui-next
composer config repositories.ozi-device-audio git https://github.com/ozistack-tools/ozi-device-audio
composer require "ozi-ui/core:^3.0@beta" "ozi-device/audio:^1.0@beta"
```

Use `git`, not `vcs`: with `vcs`, Composer asks GitHub about every tag and stops at the limit for those without a token.

## Example: record, save and play

The page:

```blade
<head>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @oziStyles(['audio'])
    @oziScripts(['audio'])
</head>

<div id="message"
     data-ozi-audio="full"
     data-ozi-audio-title="Voice message"
     data-ozi-audio-save-url="/audios"
     data-ozi-audio-save-field="audio"></div>
```

The route that receives the recording, in `routes/web.php`:

```php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;

Route::post('/audios', function (Request $request) {
    $request->validate(['audio' => 'required|file|max:2048']);   // 2 MB, the default limit of PHP
    $path = $request->file('audio')->store('audios', 'public');

    return ['value' => $path, 'url' => Storage::disk('public')->url($path)];
})->middleware('auth');   // anyone who reaches this route can store files: keep it protected
```

Run `php artisan storage:link` once, so the browser can play the saved file. `value` becomes the value of the field
(`el.value`, `wire:model`); `url` is the address that plays. The browser only opens the microphone over HTTPS or on `localhost`.

## The three modes

| `data-ozi-audio` | What it shows |
|---|---|
| `player` | Plays the file in `data-ozi-audio-url` |
| `recorder` | Records and sends to `data-ozi-audio-save-url` |
| `full` | Both, in the same widget |

Other attributes: `data-ozi-audio-max-duration` (seconds), `data-ozi-audio-required`, `data-ozi-audio-volume="false"` and
`data-ozi-audio-speed="false"`. With Livewire, put `wire:model` on the same `<div>`.

There is also an optional dark skin, [clarity](public/themes/clarity/README.md).

## Help and changes

- What changed since 2.x: [CHANGELOG.md](CHANGELOG.md)
- Found a problem? [Open an issue](https://github.com/ozistack-tools/ozi-device-audio/issues) with the output of `php artisan ozi:check`.

## Working on this package

Keep `ozi-ui-next` beside this folder, as `ozi-ui-pkg`. `node tools/build.mjs` writes `public/ozi-satellite.js` and the manifest inside
`ozi-audio.js` (`--check` only compares). The browser tests run from the core:
`node tests/aceites/run.mjs --satellite ../ozi-device-audio`.

MIT license.
