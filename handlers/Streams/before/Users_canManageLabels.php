<?php

function Streams_before_Users_canManageLabels($params, &$result)
{
	$asUserId = $params['asUserId'];
	$userId = $params['userId'];
	$label = $params['label'];
	$readOnly = $params['readOnly'];
	$throwIfNotAuthorized = $params['throwIfNotAuthorized'];
	if ($asUserId === $userId) {
		if (!$label || $readOnly || substr($label, 0, 6) === 'Users/') {
			$result = true;
			return;
		}
	}
	$stream = Streams_Stream::fetch($asUserId, $userId, 'Streams/labels');
	if (!$stream or !$stream->testReadLevel('content')) {
		return;
	}
	if (!$label || $readOnly) {
		$result = true;
		return;
	}
	if ($stream->testWriteLevel('edit')) {
		// An unset "prefixes" means the safe default, not every label: edit on a
		// labels stream must not by itself hand out role labels (e.g. community
		// roles). To allow a wider set, set the stream's "prefixes" attribute.
		$prefixes = $stream->getAttribute('prefixes', array('Users/', 'Streams/'));
		foreach ($prefixes as $prefix) {
			if (Q::startsWith($label, $prefix)) {
				$result = true;
				return;
			}
		}
	}
}