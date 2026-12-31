<?php

/** The picker list and the design folders must match, or a couple could choose a design that does not open. */
it('has a design folder for every new design in the picker', function () {
    $root = dirname(__DIR__, 2).'/resources/js';
    preg_match_all('/^  \["([a-z0-9-]+)"/m', file_get_contents("{$root}/data/collectionTemplates.ts"), $rows);
    $listed = $rows[1];
    $folders = array_map(fn ($file) => basename(dirname($file)), glob("{$root}/components/invitation-collection/designs/*/index.tsx"));

    expect($listed)->toHaveCount(49)
        ->and(array_unique($listed))->toHaveCount(49)
        ->and(array_diff($listed, $folders))->toBe([]);

    $constants = file_get_contents("{$root}/data/invitationConstants.ts");
    foreach (array_diff($folders, $listed) as $pilot) {
        expect($constants)->toContain("\"{$pilot}\"");
    }
});
