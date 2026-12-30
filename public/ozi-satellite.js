/*
 * ozi-device/audio: forma do CDN/standalone, gerada de ozi-satellite.json por tools/build.mjs; não editar à mão.
 * Uso: oziConf({ satellites: ['…/ozi-satellite.js'] }) (o ozi.js carrega este arquivo depois do core e
 * antes dos plugins). Base = a pasta deste arquivo; a versão vem da URL do CDN (…@1.0.0/…).
 */
(function (window, document) {
    'use strict';
    var me   = document.currentScript;
    var base = me && me.src ? String(me.src).replace(/[^\/]*(?:[?#].*)?$/, '') : '';
    (window.__oziSatellites = window.__oziSatellites || []).push({
        package: 'ozi-device/audio',
        core:    '3.0',
        base:    base,
        plugins: {
            audio: {
                deps: ['load'],
                js: 'js/ozi-audio.js',
                css: 'css/ozi-audio.css',
                lang: 'lang/{lang}.js',
                icons: 'svg/',
                manifest: 'ozi-audio.manifest.json',
                themes: {
                    default: 'themes/default/ozi-audio.css',
                    bootstrap5: 'themes/bootstrap5/ozi-audio.css',
                    tailwind: 'themes/tailwind/ozi-audio.css'
                }
            }
        }
    });
})(window, document);
