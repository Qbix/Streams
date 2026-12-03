<?php

/**
 * Fires after Users_Endorsement::endorse() saves the endorsement row.
 * Posts a Streams/contacts/endorsed audit message to the community stream.
 */
function Streams_after_Users_Endorsement_endorse($params)
{
	try {
		Streams_Message::post(null, $params['communityId'], 'Streams/contacts', array(
			'type' => 'Streams/contacts/endorsed',
			'instructions' => array(
				'byUserId' => $params['endorserId'],
				'endorseeId' => $params['endorseeId'],
				'targetLabel' => $params['targetLabel'],
				'endorserLabel' => $params['requiredLabel'],
				'endorsementCount' => $params['endorsementCount'],
				'threshold' => $params['threshold']
			)
		), true);
	} catch (Exception $e) {
		// Best-effort audit trail — don't break the endorsement operation
		// if the Streams/contacts stream doesn't exist yet
	}
}
