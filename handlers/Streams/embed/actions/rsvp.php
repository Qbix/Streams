<?php

/**
 * @module Streams
 */

/**
 * RSVP action for the declarative embed layer. Joins the logged-in user
 * to the stream named in scope as a participant with state "yes" (or
 * updates to whichever state the posted selections name, if the embed
 * offers choices). The returnShape in config is "inline", so the
 * returned payload merges into the embed's reactive page scope and any
 * @{page.event.rsvpState} / @{page.event.myStatus} binding updates in
 * place without a reload.
 *
 * Scope expectations match Streams_embed_actions_invite.
 *
 * @class HTTP Streams embed_actions_rsvp
 * @method handler
 * @param {array} $params
 *   @param {array} $params.selections Optional: one target q-each may
 *     name a chosen RSVP option (its key becomes the new status).
 *   @param {array} $params.scope
 * @return {array} { payload: { page: { event: { rsvpState, myStatus } } } }
 */
function Streams_embed_actions_rsvp($params)
{
    $scope = isset($params['scope']) ? $params['scope'] : array();
    $selections = isset($params['selections']) ? $params['selections'] : array();

    $publisherId = null;
    $streamName = null;
    if (isset($scope['stream']['publisherId'])) {
        $publisherId = $scope['stream']['publisherId'];
        $streamName = isset($scope['stream']['name']) ? $scope['stream']['name'] : null;
    }
    if (!$publisherId || !$streamName) {
        throw new Q_Exception("embed rsvp: no stream in scope");
    }

    // If the author offered RSVP choices via a selectable q-each, honor
    // the first selected key. Otherwise default to "yes".
    $chosen = 'yes';
    foreach ($selections as $keys) {
        if (is_array($keys) && !empty($keys)) {
            $first = reset($keys);
            if (is_string($first) && $first !== '') {
                $chosen = $first;
                break;
            }
        }
    }

    $user = Users::loggedInUser(true);
    $stream = Streams_Stream::fetch($user->id, $publisherId, $streamName, true);
    if (!$stream) {
        throw new Q_Exception_MissingRow(array(
            'table' => 'Stream',
            'criteria' => "{publisherId: '$publisherId', name: '$streamName'}"
        ));
    }
    if (!$stream->testReadLevel('join')) {
        throw new Users_Exception_NotAuthorized();
    }

    // Join is idempotent; subscribe records extras on the participant
    // row. Streams::subscribe signature varies by plugin version -- the
    // common form takes (userId, publisher, name, options).
    Streams::subscribe($user->id, $publisherId, array($streamName), array(
        'extra' => array('rsvp' => $chosen)
    ));

    return array(
        'payload' => array(
            'page' => array(
                'event' => array(
                    'rsvpState' => 'confirmed',
                    'myStatus'  => $chosen
                )
            )
        )
    );
}
