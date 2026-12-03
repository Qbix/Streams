<?php

/**
 * Fires after Users_Contact::removeContact() completes.
 *
 * Clears the context cache keys set by the before handler, in case
 * the ORM removeExecute handler did not run (e.g. nothing was removed).
 */
function Streams_after_Users_Contact_removeContact($params)
{
	unset(Streams::$cache['contact_asUserId']);
	unset(Streams::$cache['contact_reason']);
}
