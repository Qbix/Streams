<?php

/**
 * Fires after Users_Endorsement::recount() grants a role via threshold.
 * Posts a Streams/contacts/threshold/granted audit message.
 */
function Streams_after_Users_Endorsement_grant($params)
{
	try {
		Streams_Message::post(null, $params['communityId'], 'Streams/contacts', array(
			'type' => 'Streams/contacts/threshold/granted',
			'instructions' => array(
				'endorseeId' => $params['endorseeId'],
				'targetLabel' => $params['targetLabel'],
				'endorsementCount' => $params['count'],
				'threshold' => $params['threshold'],
				'reason' => $params['reason']
			)
		), true);
	} catch (Exception $e) {
		// Best-effort audit trail
	}
}
