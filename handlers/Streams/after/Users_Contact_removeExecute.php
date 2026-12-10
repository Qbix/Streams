<?php

function Streams_after_Users_Contact_removeExecute($params)
{
	// Actor and reason are set in Streams::$cache by the high-level
	// Streams/before/Users_Contact_removeContact handler before each delete.
	$asUserId = Q::ifset(Streams::$cache, 'contact_asUserId', null);
	$reason = Q::ifset(Streams::$cache, 'contact_reason', array('type' => 'manual'));

	// Update avatar as viewed by everyone who was in that contacts list
	$contacts = Streams::$cache['contacts_removed'];
	foreach ($contacts as $contact) {
		Streams_Avatar::updateAvatar($contact->contactUserId, $contact->userId);
		$instructions = array('contacts' => Db::exportArray($contacts));
		if ($asUserId) {
			$instructions['byUserId'] = $asUserId;
		}
		$instructions['reason'] = $reason;
		Streams_Message::post(null, $contact->userId, 'Streams/contacts', array(
			'type' => 'Streams/contacts/removed',
			'instructions' => $instructions
		), true);
	}
}
