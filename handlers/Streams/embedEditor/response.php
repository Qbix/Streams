<?php

/**
 * @module Streams
 */

/**
 * Serve the embed authoring page for a stream. Admin-gated: only a user
 * with manage access on the stream can open this. Shows the current
 * stream-level override (stored as the Streams.embed.html attribute) in
 * a textarea, resolves the active source via Streams_embed_loadSource
 * as a reference, and exposes a link to the live embed view. Save goes
 * through Streams_embedEditor_post, which re-runs the sanitizer.
 *
 * URL: /Q/plugins/Streams/embedEditor?publisherId=X&streamName=Y
 *
 * @class HTTP Streams embedEditor
 * @method response
 */
function Streams_embedEditor_response()
{
    $publisherId = Q::ifset($_REQUEST, 'publisherId', null);
    $streamName  = Q::ifset($_REQUEST, 'streamName', null);
    if (!$publisherId || !$streamName) {
        throw new Q_Exception_RequiredField(array(
            'field' => 'publisherId, streamName'
        ));
    }

    $user = Users::loggedInUser(true);
    $stream = Streams_Stream::fetch($user->id, $publisherId, $streamName, true);
    if (!$stream->testAdminLevel('manage')) {
        throw new Users_Exception_NotAuthorized();
    }

    // The current override (if any) vs the type default (from config).
    $override = $stream->getAttribute('Streams.embed.html');
    $typeDefault = Q_Config::get(
        'Streams', 'embed', 'types', $stream->type, 'html', ''
    );
    $active = ($override !== null && $override !== '') ? $override : $typeDefault;

    $previewUrl = Q_Request::baseUrl() . '/embed/'
        . urlencode($publisherId) . '/' . urlencode($streamName);

    Q_Response::setToolOptions(array(
        'publisherId' => $publisherId,
        'streamName'  => $streamName,
        'streamType'  => $stream->type,
        'override'    => (string)$override,
        'typeDefault' => (string)$typeDefault,
        'active'      => (string)$active,
        'previewUrl'  => $previewUrl
    ));

    return Q::view('Streams/content/embedEditor.php', array(
        'stream'     => $stream,
        'override'   => (string)$override,
        'typeDefault'=> (string)$typeDefault,
        'active'     => (string)$active,
        'previewUrl' => $previewUrl
    ));
}
