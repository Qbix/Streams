<?php

function Streams_before_Q_sessionExtras()
{
	$user = Users::loggedInUser(false, false);
	if ($user) {
		Q_Response::setScriptData(
			'Q.plugins.Users.loggedInUser.displayName', 
			Streams::displayName($user)
		);
		Users::capability()->addPermission('Streams/observe');
	}

	// Put the followed invite token into the signed capability so Node
	// can apply the same invite read/write/admin levels as PHP.
	$token = null;
	if ($fields = Q::ifset($_SESSION, 'Streams', 'invite', array())) {
		$token = Q::ifset($fields, 'token', null);
	} else if (Streams_Invite::$followed) {
		$token = Streams_Invite::$followed->token;
	} else {
		$token = Q::ifset($_SESSION, 'Streams', 'inviteFollowedToken', null);
	}
	if ($token) {
		Users::capability()->setData('inviteToken', $token);
	}
}
