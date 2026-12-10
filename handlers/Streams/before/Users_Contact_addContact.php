<?php

/**
 * Fires before Users_Contact::addContact() begins saving rows.
 *
 * Sets Streams::$cache['contact_asUserId'] and ['contact_reason'] so the
 * ORM-layer handler (Streams/after/Users_Contact_saveExecute) can include
 * actor and reason in Streams/contacts/inserted and /updated messages.
 *
 * Only sets the default reason ('manual') if the caller has not already
 * provided a richer reason — e.g. Users_Endorsement sets
 * 'endorsement_threshold' in the cache before calling addContact.
 */
function Streams_before_Users_Contact_addContact($params)
{
	if (!isset(Streams::$cache['contact_reason'])) {
		Streams::$cache['contact_reason'] = array(
			'type' => 'manual',
			'byUserId' => Q::ifset($params, 'asUserId', null)
		);
	}
	Streams::$cache['contact_asUserId'] = Q::ifset($params, 'asUserId', null);
}
