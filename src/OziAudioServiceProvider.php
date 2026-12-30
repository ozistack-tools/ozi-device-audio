<?php

namespace OziDevice\Audio;

use Illuminate\Support\ServiceProvider;
use OziUI\Core\OziSatellites;

/**
 * ozi-device/audio: satélite do ozi-ui/core (porta interna, #63). Todo o contrato PHP é registrar o descritor no
 * register(), antes do boot do core (que monta a rota e o vendor:publish de satellites/audio).
 */
class OziAudioServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        if (class_exists(OziSatellites::class)) {
            OziSatellites::register(__DIR__ . '/../ozi-satellite.json');
        }
    }
}
