<?php

function Streams_avatar_response()
{
	$prefix = $userIds = $batch = $public = $communities = $platform = null;
	$limit = 10;
	extract($_REQUEST, EXTR_IF_EXISTS);
	$user = Users::loggedInUser();
	$asUserId = $user ? $user->id : "";

	if (isset($prefix)) {
		$options = @compact('limit', 'public', 'communities', 'platform');
		// only the userChooser asks for details, and it wants people ranked
		$details = (array)Q::ifset($_REQUEST, 'details', array());
		$inCommon = $asUserId
			&& filter_var(Q::ifset($details, 'interests', false), FILTER_VALIDATE_BOOLEAN)
			&& !Q_Config::get('Streams', 'userChooser', 'interests', 'ignoreWhenSorting', false);
		if ($inCommon) {
			$first = array();
			if (!$prefix) {
				$contactIds = Users_Contact::fetchUserIds($asUserId, $options);
				if ($contactIds) {
					$first = Streams_Avatar::fetch($asUserId, $contactIds, 'publisherId');
				}
			}
			$avatars = Streams_Avatar::fetchByPrefixInCommon(
				$asUserId, $prefix, $options, $first
			);
		} else if ($prefix or !$asUserId) {
			$avatars = Streams_Avatar::fetchByPrefix(
				$asUserId, 
				$prefix, 
				$options
			);
		} else {
			$userIds = Users_Contact::fetchUserIds($asUserId, $options);
			$avatars = Streams_Avatar::fetch($asUserId, $userIds);
			$count = count($userIds);
			if ($count < $limit) {
				$limit = $limit - $count;
				$moreAvatars = Streams_Avatar::fetchByPrefix(
					$asUserId, 
					$prefix, 
					$options
				);
				$avatars = array_merge($avatars, $moreAvatars);
			}
		}
	} else {
		if (isset($batch)) {
			$batch = json_decode($batch, true);
			if (!isset($batch)) {
				throw new Q_Exception_WrongValue(array('field' => 'batch', 'range' => '{userIds: [userId1, userId2, ...]}'));
			}
			if (!isset($batch['userIds'])) {
				throw new Q_Exception_RequiredField(array('field' => 'userIds'));
			}
			$userIds = $batch['userIds'];
		}
		if (!isset($userIds)) {
			throw new Q_Exception_RequiredField(array('field' => 'userIds'));
		}
		if (is_string($userIds)) {
			$userIds = explode(",", $userIds);
		}
		$avatars = Streams_Avatar::fetch($asUserId, $userIds);
	}

	$avatars = Db::exportArray($avatars);
	if (isset($prefix) and !empty($_REQUEST['details'])) {
		Q_Response::setSlot('details', Streams_Avatar::details(
			$asUserId, array_keys($avatars), (array)$_REQUEST['details']
		));
	}
	if (isset($batch)) {
		$result = array();
		foreach ($userIds as $userId) {
			$result[] = array('slots' =>
				array('avatar' => isset($avatars[$userId]) ? $avatars[$userId] : null)
			);
		}
		Q_Response::setSlot('batch', $result);
	} else {
		Q_Response::setSlot('avatars', $avatars);
	}
	return $avatars;
}