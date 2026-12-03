<?php

/**
 * Fires after Users_Endorsement::withdraw() removes an endorsement row.
 * Posts a Streams/contacts/endorsement/withdrawn audit message.
 */
function Streams_after_Users_Endorsement_withdraw($params)
{
	try {
		$config = $params['config'];
		Streams_Message::post(null, $params['communityId'], 'Streams/contacts', array(
			'type' => 'Streams/contacts/endorsement/withdrawn',
			'instructions' => array(
				'byUserId' => $params['endorserId'],
				'endorseeId' => $params['endorseeId'],
				'targetLabel' => $params['targetLabel'],
				'endorsementCount' => $params['count'],
				'threshold' => $config ? $config['count'] : 0
			)
		), true);
	} catch (Exception $e) {
		// Best-effort audit trail
	}
}
