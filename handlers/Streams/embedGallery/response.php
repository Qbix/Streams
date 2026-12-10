<?php

/**
 * @module Streams
 */

/**
 * Serve the discovery/gallery page for Qbix embeds. No auth; this is a
 * public landing page that explains the embed system and lets a visitor
 * see the registered types with ready-to-copy snippets. Lists every
 * entry in Streams/embed/types from config plus a short description of
 * the vocabulary roots each type exposes.
 *
 * URL: /embed  (route in config/plugin.json)
 *
 * @class HTTP Streams embedGallery
 * @method response
 */
function Streams_embedGallery_response()
{
    $types = Q_Config::get('Streams', 'embed', 'types', array());
    $vocabulary = Q_Config::get('Q', 'Embed', 'vocabulary', array());
    $actions = Q_Config::get('Q', 'Embed', 'actions', array());
    $allowedTools = Q_Config::get('Q', 'Embed', 'tools', array());

    $origin = Q_Request::baseUrl();

    return Q::view('Streams/content/embedGallery.php', array(
        'types' => $types,
        'vocabulary' => $vocabulary,
        'actions' => $actions,
        'allowedTools' => $allowedTools,
        'origin' => $origin
    ));
}
