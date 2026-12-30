# ozi-device-audio

> **Parte do OZI Device · requer `ozi-ui/core` ^3.0** (o áudio é a exceção do OZI Device: precisa do OZI-UI)

Pacote **`ozi-device/audio`**: o componente `ozi-audio` (player + gravador), fora do core a partir da 3.0.
Versão própria (semver, linha `1.x`), lançado junto da 3.0 do core. Licença MIT.

**Estado:** 1.0.0 em montagem (branch `1.x`), ainda não publicado no Packagist.

## Instalação

Laravel:

```bash
composer require ozi-device/audio
```

O provider (`OziDevice\Audio\OziAudioServiceProvider`, descoberto pelo Laravel) registra o descritor
`ozi-satellite.json` no core (`OziSatellites::register`). Depois disso a chave `audio` vale como as do core:

```blade
@oziStyles(['audio'])
@oziScripts(['audio'])
```

O `@oziScripts` sem lista carrega tudo, o audio incluído; o grupo `livewire` também o traz.

Sem Laravel (CDN/standalone), o core carrega o satélite antes da lista de plugins:

```html
<script src="…/ozi-ui/ozi.js"></script>
<script>
    oziConf({ satellites: ['…/ozi-device-audio/ozi-satellite.js'], plugins: ['audio'] });
</script>
```

Sem o satélite, o core avisa: `data-ozi-audio*` na página, `'audio'` na lista do `oziConf`, a chave no
`@oziScripts` (W002) e o `ozi:check` dizem "instale com composer require ozi-device/audio".

## O que o pacote tem

```
ozi-satellite.json          descritor (formato 1): entrada audio, deps, js, css, lang, ícones, manifesto, themes
public/
  ozi-satellite.js          o descritor para o CDN (gerado: node tools/build.mjs)
  js/ozi-audio.js           o componente (com a fatia do manifesto entre os marcadores)
  css/ozi-audio.css         o CSS do componente
  lang/{pt-BR,en,es}.js     textos
  svg/                      ícones (icons.json)
  ozi-audio.manifest.json   manifesto completo (OZI.manifest('audio'))
  themes/<tema>/ozi-audio.css   tokens e ajustes do audio por tema do core (default, bootstrap5, tailwind;
                            _template é o modelo). O core põe o do tema ativo (entrada themes) e troca no oziConf({ theme }).
  themes/clarity/           skin clarity (opcional): tokens, overrides, dark e js/ozi-audio-clarity.js
src/OziAudioServiceProvider.php
```

## Desenvolvimento

- `node tools/build.mjs` gera o `public/ozi-satellite.js` e a fatia do manifesto no `ozi-audio.js` (usa o
  `tools/build-manifest.mjs --satellite` do core: `OZI_CORE`, `../ozi-ui-pkg` ou `vendor/ozi-ui/core`).
  `--check` só confere.
- Aceites em `tests/aceites/`, rodados pelo runner do core:
  `node tests/aceites/run.mjs --satellite ../ozi-ui-satellite-audio` (no `ozi-ui-pkg`).

Histórico: [CHANGELOG.md](CHANGELOG.md).
