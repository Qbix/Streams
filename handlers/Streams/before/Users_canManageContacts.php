<?php

function Streams_before_Users_canManageContacts($params, &$result)
{
	$asUserId = $params['asUserId'];
	$userId = $params['userId'];
	$label = $params['label'];
	$readOnly = $params['readOnly'];
	$throwIfNotAuthorized = $params['throwIfNotAuthorized'];
	if ($asUserId === $userId) {
		if ($readOnly or substr($label, 0, 6) === 'Users/') {
			$result = true;
			return;
		}
	}
	$stream = Streams_Stream::fetch($asUserId, $userId, 'Streams/contacts');
	if (!$stream or !$stream->testReadLevel('content')) {
		return;
	}
	if ($readOnly) {
		$result = true;
		return;
	}
	if ($label and $stream->testWriteLevel('edit')) {
		// An unset "prefixes" means the safe default, not every label: edit on a
		// contacts stream must not by itself hand out role labels. To allow a
		// wider set, set the stream's "prefixes" attribute.
		$prefixes = $stream->getAttribute('prefixes', array('Users/', 'Streams/'));
		foreach ($prefixes as $prefix) {
			if (Q::startsWith($label, $prefix)) {
				$result = true;
				return;
			}
		}
	}
}