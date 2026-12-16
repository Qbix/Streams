<?php
	
function Streams_invited_response()
{
	if (!($token = Q_Dispatcher::uri()->token)) {
		throw new Q_Exception_RequiredField(array(
			'field' => 'token'
		), 'token');
	}
	$invite = Streams_Invite::fromToken($token, true);
	if ($invite->userId) {
		Users_User::fetch($invite->userId, true)->setVerified();
	}
	$querystring = http_build_query(array('Q.Streams.token' => $token, "Q.Streams.invitingUserId" => $invite->invitingUserId), '', '&');
	// The token is appended to this URL and still signs its holder in, so
	// redirect only to the app's own origins, whatever appUrl was stored
	$appUrl = $invite->appUrl;
	if (!Q_Valid::url($appUrl) or !Streams_Invite::isAppUrl($appUrl)) {
		$stream = Streams_Stream::fetch($invite->publisherId, $invite->publisherId, $invite->streamName, true);
		$appUrl = $stream->url();
		// a stream type's url template can come from the stream's own
		// attributes (e.g. {{attributes.topicUrl}}), or be empty
		if (!Q_Valid::url($appUrl) or !Streams_Invite::isAppUrl($appUrl)) {
			$appUrl = Q_Request::baseUrl();
		}
	}
	Q_Response::redirect($appUrl.'?'.$querystring);
	return false;
}