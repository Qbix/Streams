<?php

/**
 * @module Streams
 */

/**
 * Invite action for the declarative embed layer. Selected userIds (from
 * the multiselectable <q-each id="attendees"> rows, or any other target
 * q-each) are passed to Streams::invite against the stream named in the
 * enclosing Q_scope. Returns a redirect URL -- the action's returnShape
 * in config is "redirect" and requiredSelection is true, so an empty
 * selection is rejected at the dispatcher before this handler runs.
 *
 * Expected scope shape: scope.stream.publisherId + scope.stream.name
 * (populated by the Streams/embed tool's buildPage). Any other data-
 * action-target would send its own qeachId -> [keys]; this handler
 * flattens them all into one invitee list.
 *
 * @class HTTP Streams embed_actions_invite
 * @method handler
 * @param {array} $params
 *   @param {array} $params.selections {qeachId => [userId, ...]}
 *   @param {array} $params.scope
 * @return {array} { redirect: "<stream-page>?invited=N" }
 */
function Streams_embed_actions_invite($params)
{
    $selections = isset($params['selections']) ? $params['selections'] : array();
    $scope = isset($params['scope']) ? $params['scope'] : array();

    // Stream identity comes from the embed tool's page scope.
    $publisherId = null;
    $streamName = null;
    if (isset($scope['stream']['publisherId'])) {
        $publisherId = $scope['stream']['publisherId'];
        $streamName = isset($scope['stream']['name']) ? $scope['stream']['name'] : null;
    }
    if (!$publisherId || !$streamName) {
        throw new Q_Exception("embed invite: no stream in scope");
    }

    // Flatten every selected key across every target q-each into one list.
    $userIds = array();
    foreach ($selections as $keys) {
        if (!is_array($keys)) continue;
        foreach ($keys as $k) {
            if (is_string($k) && $k !== '') $userIds[$k] = true;
        }
    }
    $userIds = array_keys($userIds);
    if (empty($userIds)) {
        throw new Q_Embed_Exception_EmptySelection(array('name' => 'invite'));
    }

    $user = Users::loggedInUser(true);
    $stream = Streams_Stream::fetch($user->id, $publisherId, $streamName, true);
    if (!$stream) {
        throw new Q_Exception_MissingRow(array(
            'table' => 'Stream',
            'criteria' => "{publisherId: '$publisherId', name: '$streamName'}"
        ));
    }
    if (!$stream->testWriteLevel('invite')) {
        throw new Users_Exception_NotAuthorized();
    }

    // Streams::invite's signature varies by plugin version; this is the
    // common form (publisher, name, {userId}). Confirm against your
    // installed Streams plugin.
    Streams::invite($publisherId, $streamName, array('userId' => $userIds));

    $redirect = Q_Request::baseUrl() . '/' . urlencode($publisherId)
        . '/' . urlencode($streamName) . '?invited=' . count($userIds);
    return array('redirect' => $redirect);
}
