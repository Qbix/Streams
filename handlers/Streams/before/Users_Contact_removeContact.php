<?php

/**
 * Fires before Users_Contact::removeContact() deletes the row.
 *
 * Sets Streams::$cache['contact_asUserId'] and ['contact_reason'] so the
 * ORM-layer handler (Streams/after/Users_Contact_removeExecute) can include
 * actor and reason in Streams/contacts/removed messages.
 *
 * Only sets the default reason ('manual') if the caller has not already
 * provided a richer reason — e.g. Users_Endorsement sets
 * 'endorsement_lost' in the cache before calling removeContact.
 */
function Streams_before_Users_Contact_removeContact($params)
{
	if (!isset(Streams::$cache['contact_reason'])) {
		Streams::$cache['contact_reason'] = array(
			'type' => 'manual',
			'byUserId' => Q::ifset($params, 'asUserId', null)
		);
	}
	Streams::$cache['contact_asUserId'] = Q::ifset($params, 'asUserId', null);
}
