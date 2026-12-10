<?php

/**
 * Fires after Users_Endorsement revokes a role (from recount or withdraw).
 * Posts a Streams/contacts/threshold/revoked audit message.
 */
function Streams_after_Users_Endorsement_revoke($params)
{
	try {
		$threshold = isset($params['threshold']) ? $params['threshold']
			: (isset($params['config']['count']) ? $params['config']['count'] : 0);
		Streams_Message::post(null, $params['communityId'], 'Streams/contacts', array(
			'type' => 'Streams/contacts/threshold/revoked',
			'instructions' => array(
				'endorseeId' => $params['endorseeId'],
				'targetLabel' => $params['targetLabel'],
				'endorsementCount' => $params['count'],
				'threshold' => $threshold,
				'reason' => $params['reason']
			)
		), true);
	} catch (Exception $e) {
		// Best-effort audit trail
	}
}
