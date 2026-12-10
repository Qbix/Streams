<?php

/**
 * Fires after Users_Contact::addContact() completes.
 *
 * Clears the context cache keys set by the before handler, in case
 * any were not consumed by the ORM saveExecute handler (e.g. when
 * unlessExists skipped all saves).
 */
function Streams_after_Users_Contact_addContact($params)
{
	unset(Streams::$cache['contact_asUserId']);
	unset(Streams::$cache['contact_reason']);
}
