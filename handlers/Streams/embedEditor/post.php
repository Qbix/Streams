<?php

/**
 * @module Streams
 */

/**
 * Save a stream's embed override. The posted HTML is run through
 * Q_Embed_Sanitizer::sanitize in strict mode first; any violation
 * throws a Q_Embed_Exception subclass with the offending node named,
 * and the attribute is NOT written. Passing an empty string clears
 * the override (the stream then falls back to the type default from
 * Q/Config Streams/embed/types/<type>/html).
 *
 * @class HTTP Streams embedEditor
 * @method post
 */
function Streams_embedEditor_post()
{
    Q_Request::requireFields(array('publisherId', 'streamName'));
    $publisherId = $_REQUEST['publisherId'];
    $streamName  = $_REQUEST['streamName'];
    $html = isset($_REQUEST['html']) ? (string)$_REQUEST['html'] : '';

    $user = Users::loggedInUser(true);
    $stream = Streams_Stream::fetch($user->id, $publisherId, $streamName, true);
    if (!$stream->testAdminLevel('manage')) {
        throw new Users_Exception_NotAuthorized();
    }

    if (trim($html) === '') {
        // Clear the override. Stream falls back to the type default.
        $stream->clearAttribute('Streams.embed.html');
    } else {
        // Strict sanitize. If this throws, we never touch the stored
        // attribute -- the author gets the diagnostic and the live
        // embed keeps working with whatever was there before.
        $cleaned = Q_Embed_Sanitizer::sanitize($html);
        $stream->setAttribute('Streams.embed.html', $cleaned);
    }
    $stream->changed();

    Q_Response::setSlot('result', array(
        'ok' => true,
        'previewUrl' => Q_Request::baseUrl() . '/embed/'
            . urlencode($publisherId) . '/' . urlencode($streamName)
    ));
}
