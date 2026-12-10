<?php

/**
 * Fires after Users_Endorsement::cascade() begins BFS revocation.
 * Posts a Streams/contacts/cascade audit message noting scope.
 */
function Streams_after_Users_Endorsement_cascade($params)
{
	try {
		Streams_Message::post(null, $params['communityId'], 'Streams/contacts', array(
			'type' => 'Streams/contacts/cascade',
			'instructions' => array(
				'triggerUserId' => $params['userId'],
				'triggerLabel' => $params['lostLabel'],
				'affectedCount' => $params['affectedCount']
			)
		), true);
	} catch (Exception $e) {
		// Best-effort audit trail
	}
}
