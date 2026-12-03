<?php

function Streams_after_Users_Contact_saveExecute($params)
{
	$inserted = $params['inserted'];
	$modifiedFields = $params['modifiedFields'];
	$contact = $params['row'];

	// Actor and reason are set in Streams::$cache by the high-level
	// Streams/before/Users_Contact_addContact handler before each save.
	$asUserId = Q::ifset(Streams::$cache, 'contact_asUserId', null);
	$reason = Q::ifset(Streams::$cache, 'contact_reason', array('type' => 'manual'));

	if ($inserted) {
		$instructions = array('contact' => $contact->exportArray());
		if ($asUserId) {
			$instructions['byUserId'] = $asUserId;
		}
		$instructions['reason'] = $reason;
		Streams_Message::post(null, $contact->userId, 'Streams/contacts', array(
			'type' => 'Streams/contacts/inserted',
			'instructions' => $instructions
		), true);
	} else {
		$updates = Q::take($modifiedFields, array('nickname'));
		$updates = array_merge($contact->toArray(), $updates);
		$instructions = @compact('updates');
		if ($asUserId) {
			$instructions['byUserId'] = $asUserId;
		}
		$instructions['reason'] = $reason;
		Streams_Message::post(null, $contact->userId, 'Streams/contacts', array(
			'type' => 'Streams/contacts/updated',
			'instructions' => $instructions
		), true);
	}
}
