<?php
	
function Streams_invited_response()
{
	if (!($token = Q_Dispatcher::uri()->token)) {
		throw new Q_Exception_RequiredField(array(
			'field' => 'token'
		), 'token');
	}
	$invite = Streams_Invite::fromToken($token, true);
	if (Streams_Invite::isPreviewBot()) {
		Streams_invited_preview($invite);
		return false;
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

/**
 * Outputs a page with only the metadata that link previews need.
 * The stream's title and icon are shown to anyone holding the link,
 * its content only if the stream is publicly readable.
 * Apps can change the metadata with a "Streams/invited/preview" before hook,
 * or return false from it to output their own page.
 */
function Streams_invited_preview($invite)
{
	$stream = Streams_Stream::fetch(
		$invite->publisherId, $invite->publisherId, $invite->streamName, true
	);
	$public = Streams_Stream::fetch('', $invite->publisherId, $invite->streamName);
	$inviter = Users_User::fetch($invite->invitingUserId);
	$inviterName = $inviter ? $inviter->displayName(array('show' => 'flu')) : '';
	$description = ($public and $public->testReadLevel('content'))
		? trim(strip_tags($public->content))
		: '';
	if (!$description and $inviterName) {
		$description = "$inviterName invited you";
	}
	$metas = array(
		'og:type' => 'website',
		'og:title' => $stream->title,
		'og:description' => mb_substr($description, 0, 300, 'UTF-8'),
		'og:image' => $stream->previewImageUrl(),
		'og:url' => Q_Uri::url("Streams/invited token={$invite->token}"),
		'twitter:card' => 'summary_large_image'
	);
	if (false === Q::event(
		'Streams/invited/preview',
		array('invite' => $invite, 'stream' => $stream, 'metas' => &$metas),
		'before'
	)) {
		return;
	}
	header('Content-Type: text/html; charset=UTF-8');
	header('Cache-Control: private, max-age=300');
	$h = function ($value) {
		return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
	};
	echo "<!DOCTYPE html>\n<html><head><meta charset=\"utf-8\">\n";
	echo "<title>" . $h($metas['og:title']) . "</title>\n";
	echo "<meta name=\"robots\" content=\"noindex\">\n";
	foreach ($metas as $property => $content) {
		if ($content === '') {
			continue;
		}
		$attribute = Q::startsWith($property, 'og:') ? 'property' : 'name';
		echo "<meta $attribute=\"" . $h($property) . "\" content=\"" . $h($content) . "\">\n";
	}
	echo "</head><body></body></html>\n";
}
