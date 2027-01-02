<?php

/**
 * Streams model
 * @module Streams
 * @main Streams
 */
/**
 * Static methods for the Streams models.
 * @class Streams
 * @extends Base_Streams
 * @abstract
 */
abstract class Streams extends Base_Streams
{
	/*
	 * This is where you would place all the static methods for the models,
	 * the ones that don't strongly pertain to a particular row or table.
	 */

	/**
	 * Read levels
	 * @property $READ_LEVEL
	 * @type array
	 */
	/**
	 * Can't see the stream
	 * @property $READ_LEVEL['none']
	 * @type integer
	 * @default 0
	 * @final
	 */
	/**
	 * Can see icon and title
	 * @property $READ_LEVEL['see']
	 * @type integer
	 * @default 10
	 * @final
	 */
	/**
	 * Can see teaser:Streams/.. attributes
	 * @property $READ_LEVEL['teaser']
	 * @type integer
	 * @default 15
	 * @final
	 */
	/**
	 * Can see relations to other streams
	 * @property $READ_LEVEL['relations']
	 * @type integer
	 * @default 20
	 * @final
	 */
	/**
	 * Can see the stream content field
	 * @property $READ_LEVEL['content']
	 * @type integer
	 * @default 23
	 * @final
	 */
	/**
	 * Can see most of the stream's fields
	 * @property $READ_LEVEL['fields']
	 * @type integer
	 * @default 25
	 * @final
	 */
	/**
	 * Can see participants in the stream
	 * @property $READ_LEVEL['participants']
	 * @type integer
	 * @default 30
	 * @final
	 */
	/**
	 * Can play stream in a player
	 * @property $READ_LEVEL['messages']
	 * @type integer
	 * @default 35
	 * @final
	 */
	/**
	 * Can see other users' play receipts
	 * @property $READ_LEVEL['receipts']
	 * @type integer
	 * @default 40
	 * @final
	 */
	/**
	 * Max read level
	 * @property $READ_LEVEL['max']
	 * @type integer
	 * @default 40
	 * @final
	 */
	public static $READ_LEVEL = array(
		'none' => 0,				// can't see the stream
		'see' => 10,				// can see icon and title
		'teaser' => 15,				// can see teaser:Streams/.. attributes
		'relations' => 20,			// can see relations to other streams
		'content' => 23,			// can see the stream's content
		'fields' => 25,				// can see most of the stream's fields
		'participants' => 30,		// can see participants in the stream
		'messages' => 35,			// can play stream in a player
		'receipts' => 40,			// can see other users' play receipts
		'max' => 40
	);
	/**
	 * Write levels
	 * @property $WRITE_LEVEL
	 * @type array
	 */
	/**
	 * Cannot affect stream or participants list
	 * @property $WRITE_LEVEL['none']
	 * @type integer
	 * @default 0
	 * @final
	 */
	/**
	 * Can become a participant, chat, and leave
	 * @property $WRITE_LEVEL['join']
	 * @type integer
	 * @default 10
	 * @final
	 */
	/**
	 * Can vote for a relation message posted to the stream.
	 * @property $WRITE_LEVEL['vote']
	 * @type integer
	 * @default 13
	 * @final
	 */
	/**
	 * Can privately suggest actions for stream managers to consider
	 * @property $WRITE_LEVEL['suggest']
	 * @type integer
	 * @default 15
	 * @final
	 */
	/**
	 * Can send ephemeral payloads to the stream to be broadcast
	 * @property $WRITE_LEVEL['ephemeral']
	 * @type integer
	 * @default 16
	 * @final
	 */
	/**
	 * Can contribute to the stream (e.g. "join the stage")
	 * @property $WRITE_LEVEL['contribute']
	 * @type integer
	 * @default 18
	 * @final
	 */
	/**
	 * Can fork the stream, to make progress on a fork
	 * @property $WRITE_LEVEL['fork']
	 * @type integer
	 * @default 19
	 * @final
	 */
	/**
	 * Can post durable messages which appear immediately
	 * @property $WRITE_LEVEL['post']
	 * @type integer
	 * @default 20
	 * @final
	 */
	/**
	 * Can post messages relating other streams to this one
	 * @property $WRITE_LEVEL['relate']
	 * @type integer
	 * @default 23
	 * @final
	 */
	/**
	 * Can update weights and properties of relations directly, and unrelate
	 * @property $WRITE_LEVEL['relations']
	 * @type integer
	 * @default 25
	 * @final
	 */
	/**
	 * Can post messages to edit stream content immediately
	 * @property $WRITE_LEVEL['edit']
	 * @type integer
	 * @default 30
	 * @final
	 */
	/**
	 * Can post a message requesting to close the stream
	 * @property $WRITE_LEVEL['closePending']
	 * @type integer
	 * @default 35
	 * @final
	 */
	/**
	 * Don't delete, just prevent any new changes to stream
	 * however, joining and leaving is still ok
	 * @property $WRITE_LEVEL['close']
	 * @type integer
	 * @default 40
	 * @final
	 */
	/**
	 * Max write level
	 * @property $WRITE_LEVEL['max']
	 * @type integer
	 * @default 40
	 * @final
	 */
	public static $WRITE_LEVEL = array(
		'none' => 0,
		'join' => 10,
		'vote' => 13,
		'suggest' => 15,	
		'ephemeral' => 16,
		'contribute' => 18,	
		'fork' => 19,
		'post' => 20,
		'relate' => 23,
		'relations' => 25,
		'edit' => 30,
		'closePending' => 35,
		'close' => 40,
		'max' => 40
	);
	/**
	 * Admin levels
	 * @property $ADMIN_LEVEL
	 * @type array
	 */
	/**
	 * Cannot do anything related to admin / users
	 * @property $ADMIN_LEVEL['none']
	 * @type integer
	 * @default 0
	 * @final
	 */
	/**
	 * Can prove things about the stream's content or participants
	 * @property $ADMIN_LEVEL['tell']
	 * @type integer
	 * @default 10
	 * @final
	 */
	/**
	 * Can share the stream's actual content with others
	 * @property $ADMIN_LEVEL['share']
	 * @type integer
	 * @default 15
	 * @final
	 */
	/**
	 * Able to create invitations for others, granting access
	 * and permissions up to what they themselves have
	 * @property $ADMIN_LEVEL['invite']
	 * @type integer
	 * @default 20
	 * @final
	 */
	/**
	 * Can approve posts, and give people any adminLevel < 'manage'
	 * @property $ADMIN_LEVEL['manage']
	 * @type integer
	 * @default 30
	 * @final
	 */
	/**
	 * Can give people any adminLevel <= 'own'
	 * @property $ADMIN_LEVEL['own']
	 * @type integer
	 * @default 40
	 * @final
	 */
	/**
	 * Max admin level
	 * @property $ADMIN_LEVEL['max']
	 * @type integer
	 * @default 40
	 * @final
	 */
	public static $ADMIN_LEVEL = array(
		'none' => 0,
		'tell' => 10,
		'share' => 15,
		'invite' => 20,
		'manage' => 30,
		'own' => 40,
		'max' => 40
	);
	/**
	 * Access sources
	 * @property $ACCESS_SOURCES
	 * @type array
	 */
	/**
	 * Public access
	 * @property $ACCESS_SOURCES['public']
	 * @type integer
	 * @default 0
	 * @final
	 */
	/**
	 * From contact
	 * @property $ACCESS_SOURCES['contact']
	 * @type integer
	 * @default 1
	 * @final
	 */
	/**
	 * From participant
	 * @property $ACCESS_SOURCES['participant']
	 * @type integer
	 * @default 2
	 * @final
	 */
	/**
	 * Direct access
	 * @property $ACCESS_SOURCES['direct']
	 * @type integer
	 * @default 3
	 * @final
	 */
	/**
	 * Inherited public access
	 * @property $ACCESS_SOURCES['inherited_public']
	 * @type integer
	 * @default 4
	 * @final
	 */
	/**
	 * Inherited from contact
	 * @property $ACCESS_SOURCES['inherited_contact']
	 * @type integer
	 * @default 5
	 * @final
	 */
	/**
	 * Inherited from participant
	 * @property $ACCESS_SOURCES['inherited_participant']
	 * @type integer
	 * @default 6
	 * @final
	 */
	/**
	 * Inherited direct access
	 * @property $ACCESS_SOURCES['inherited_direct']
	 * @type integer
	 * @default 7
	 * @final
	 */
	public static $ACCESS_SOURCES = array(
		'public'                => 0,
		'contact'               => 1,
		'participant'           => 2,
		'direct'                => 3,
		'inherited_public'      => 4,
		'inherited_contact'     => 5,
		'inherited_participant' => 6,
		'inherited_direct'      => 7
	);

	/**
	 * Calculate the canonical key of a stream
	 * @static
	 * @method key
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @return {string} the key
	 */
	static function key($publisherId, $streamName) {
		return "$publisherId\t$streamName";
	}

	/**
	 * Check if a publisherId is a virtual workspace publisher (contains "~")
	 * @method isWorkspacePublisherId
	 * @static
	 * @param {string} $publisherId
	 * @return {boolean}
	 */
	static function isWorkspacePublisherId($publisherId)
	{
		return strpos($publisherId, '~') !== false;
	}

	/**
	 * Get the base publisherId from a workspace publisherId.
	 * e.g. "alice~ws2" => "alice"
	 * @method basePublisherId
	 * @static
	 * @param {string} $publisherId
	 * @return {string}
	 */
	static function basePublisherId($publisherId)
	{
		return strstr($publisherId, '~', true) ?: $publisherId;
	}

	/**
	 * Fetches streams from the database.
	 * @method fetch
	 * @static
	 * @param {string} $asUserId
	 *  Set this to the user for which you are fetching the streams.
	 *  If this matches the publisherId, just returns the streams.
	 *  If this is '', only returns the streams anybody can see.
	 *  Otherwise, return the streams joined with the calculated access settings.
	 *  If you pass null here, then either the logged-in user's id or '' will be used.
	 * @param {string} $publisherId
	 *  The id of the user publishing these streams
	 * @param {string|array|Db_Range} $name
	 *  The name of the stream to fetch. Can end in "/" for template streams.
	 *  Also it can be an array of stream names, or a custom Db_Range for stream names
	 * @param {string} [$fields='*']
	 *  Comma delimited list of fields to retrieve in the stream.
	 *  Must include at least "publisherId" and "name".
	 *  since make up the primary key of the stream table.
	 * @param {array} [$options=array()]
	 *  Provide additional query options like 'limit', 'offset', 'orderBy', 'where' etc.
	 *  See Db_Query_Mysql::options().
	 *  @param {boolean|string} [$options.begin] This can be used to begin a transaction,
	 *   it is passed to Db_Row->retrieve() but only when fetching one stream.
	 *   Later on, you should tell $stream->save() or $stream->changed() to commit the transaction.
	 *  @param {boolean} [$options.refetch] Ignore cache of previous calls to fetch, 
	 *   and save a new cache if necessary.
	 *  @param {boolean} [$options.cacheEmptyAlso] Pass true to cache even an empty result
	 *  @param {boolean} [$options.dontCache] Do not cache the results of
	 *   fetching the streams
	 *  @param {boolean} [$options.withParticipant=false]
	 *   Additionally call ->set('participant', $p) on the stream objects,
	 *   with the participant object corresponding to $asUserId, if any.
	 *  @param {array} [$options.withMessageTotals]
	 *   Pass an array of ($streamName => $messageTypes) here
	 *   to additionally call ->set('messageTotals', $t) on the stream objects.
	 *  @param {array} [$options.withRelatedToTotals]
	 *	 pass array('withRelatedFromTotals' => array($streamName => true)) for all rows
	 *	 pass array('withRelatedFromTotals' => array($streamName => array($relationType$, ...))) for particular rows
	 *   to additionally call ->set('relatedToTotals', $t) on the stream objects.
	 *  @param {array} [$options.withRelatedFromTotals]
	 *	 pass array('withRelatedFromTotals' => array($streamName => true)) for all rows
	 *	 pass array('withRelatedFromTotals' => array($streamName => array('relationType', ...))) for particular rows
	 *   to additionally call ->set('relatedFromTotals', $t) on the stream objects.
	 *  @param {array} [$options.skipAccess]
	 *   pass true to skip calling calculateAccess() on the streams -- thus if later you want to call
	 *   stream->testReadLevel() etc. you'd have to call calculateAccess() yourself first
	 *  @param {reference} $results=array()
	 *   pass an array here, to be filled with intermediate results you might want to use
	 * @return {array}
	 *  Returns an array of Streams_Stream objects indexed by streamName,
	 *  with access info calculated specifically for $asUserId . 
	 *  Make sure to call the methods testReadLevel(), testWriteLevel() and testAdminLevel()
	 *  on these streams before using them on the user's behalf.
	 */
	static function fetch(
		$asUserId,
		$publisherId,
		$name,
		$fields = '*',
		$options = array(),
		&$results = array())
	{
		if (!isset($asUserId)) {
			$asUserId = Users::loggedInUser();
			if (!$asUserId) $asUserId = "";
		}
		if ($asUserId instanceof Users_User) {
			$asUserId = $asUserId->id;
		}
		if ($publisherId instanceof Users_User) {
			$publisherId = $publisherId->id;
		}
		if (empty($publisherId) or empty($name)) {
			return array();
		}
		if (is_array($fields)) {
			$options = $fields;
			$fields = '*';
		}
		if ($fields === '*') {
			$fields = join(',', Streams_Stream::fieldNames());
		}
		$allCached = array();
		if (empty($options['refetch']) and empty($options['begin'])
		and (is_array($name) or is_string($name))) {
			$arr = is_array($name) ? $name : array($name);
			$arr = array_unique($arr);
			$namesToFetch = array();
			foreach ($arr as $n) {
				if (isset(self::$fetch[$asUserId][$publisherId][$n][$fields])) {
					if (self::$fetch[$asUserId][$publisherId][$n][$fields] !== false) {
						$allCached[$n] = self::$fetch[$asUserId][$publisherId][$n][$fields];
					}
				} else {
					$namesToFetch[] = $n;
				}
			}
		} else {
			$namesToFetch = $name;
		}
		$workspacePublisherIds = Streams_Workspace::stackedPublisherIds(
			$publisherId,
			Streams_Workspace::fromRequest($options)
		);
		$results['criteria'] = $criteria = array(
			'publisherId' => $workspacePublisherIds,
			'name' => $namesToFetch
		);

		// Get streams and set their default access info
		$restoreCaching = false;
		if (!self::$dontCache and empty($options['dontCache'])) {
			$prevCaching = Db::allowCaching(false);
			$restoreCaching = true;
		}
		$allRetrieved = array();
		if ($namesToFetch) {
			// Fetch ALL cascade rows (numerically indexed). We must NOT key by
			// 'name' here: that would collapse the several publisherId rows that
			// share a name down to one before the priority map runs, letting DB
			// order decide the winner instead of the workspace stack.
			$rows = Streams_Stream::select($fields)
				->where($criteria)
				->ignoreCache()
				->options($options)
				->fetchDbRows();
			// Workspace cascade: for each name, keep only the row from the
			// highest-priority publisherId (lowest index in stack order).
			$priorityMap = array_flip($workspacePublisherIds); // publisherId => priority index
			foreach ($rows as $row) {
				$name = $row->name;
				$newPriority = isset($priorityMap[$row->publisherId])
					? $priorityMap[$row->publisherId]
					: PHP_INT_MAX;
				if (!isset($allRetrieved[$name])) {
					$allRetrieved[$name] = $row;
				} else {
					$existing = $allRetrieved[$name];
					$existingPriority = isset($priorityMap[$existing->publisherId])
						? $priorityMap[$existing->publisherId]
						: PHP_INT_MAX;
					if ($newPriority < $existingPriority) {
						$allRetrieved[$name] = $row;
					}
				}
			}
		}
		
		if (!empty($options['withParticipant']) and $asUserId) {
			$prows = Streams_Participant::select()->where(array(
				'publisherId' => $publisherId,
				'streamName' => $namesToFetch,
				'userId' => $asUserId
			))->fetchDbRows(null, '', 'streamName');
			foreach ($allRetrieved as $s) {
				$participant = Q::ifset($prows, $s->name, null);
				$s->set('participant', $participant);
			}
		}
		if (!empty($options['withSubscriptionRules']) and $asUserId) {
			$ssr_rows = Streams_SubscriptionRule::select()->where(array(
				'publisherId' => $publisherId,
				'streamName' => $namesToFetch,
				'ofUserId' => $asUserId
			))->orderBy('ordinal')
			->fetchDbRows(null, '', 'streamName');
			foreach ($allRetrieved as $s) {
				$subscriptionRules = Q::ifset($ssr_rows, $s->name, null);
				$s->set('subscriptionRules', $subscriptionRules);
			}
		}

		$streams = $allCached ? array_merge($allCached, $allRetrieved) : $allRetrieved;

		if (empty($options['skipAccess'])) {
			Streams::calculateAccess($asUserId, $publisherId, $streams, false);
		}
		
		$streams = self::messageTotals($publisherId, $name, $options, $streams);
		$streams = self::relatedToTotals($publisherId, $name, $options, $streams);
		$streams = self::relatedFromTotals($publisherId, $name, $options, $streams);

		if (is_array($name) and count($name) > 1) {
			// put the streams back in the same internal PHP array order
			// and in the process honor any duplicate names that might have been passed
			$temp = $streams;
			$streams = array();
			foreach ($name as $n) {
				$streams[$n] = isset($temp[$n]) ? $temp[$n] : null;
			}
		}

		$types = array();
		foreach ($streams as $stream) {
			if ($stream) {
				$types[$stream->type] = true;
			}
		}
		$types = array_keys($types);
		
		self::afterFetchExtended($publisherId, $streams);

		foreach ($types as $type) {
			$cached = array();
			$retrieved = array();
			foreach ($allCached as $n => $s) {
				if ($s->type === $type) {
					$cached[$n] = $s;
				}
			}
			foreach ($allRetrieved as $n => $s) {
				if ($s->type === $type) {
					$retrieved[$n] = $s;
				}
			}
			$params = array(
				'streams' => &$streams,
				'cached' => $cached,
				'retrieved' => $retrieved,
				'allCached' => $allCached,
				'allRetrieved' => $allRetrieved,
				'asUserId' => $asUserId,
				'publisherId' => $publisherId,
				'name' => $name,
				'criteria' => $criteria,
				'fields' => $fields,
				'options' => $options,
				'type' => $type
			);
			/**
			 * @event Streams/fetch/$streamType {after}
			 * @param {&array} streams
			 * @param {string} asUserId
			 * @param {string} publisherId
			 * @param {string} name
			 * @param {array} criteria
			 * @param {string} fields
			 * @param {array} options also contains "duringInternal", may want to return early in that case
			 */
			Q::event("Streams/fetch/$type", $params, 'after', false);
		}

		if (!self::$dontCache and empty($options['dontCache'])) {
			foreach ($streams as $n => $stream) {
				self::$fetch[$asUserId][$publisherId][$n][$fields] = $stream;
			}
			if (!empty($options['cacheEmptyAlso'])) {
				foreach ($namesToFetch as $n) {
					if (!isset($streams[$n])) {
						self::$fetch[$asUserId][$publisherId][$n][$fields] = false;
					}
				}
			}
		}
		if ($restoreCaching) {
			Db::allowCaching($prevCaching);
		}
		return $streams;
	}

	/**
	 * Fetches public streams from the database, even from multiple publishers.
	 * Unlike Streams::fetch(), this method doesn't check the access control,
	 * because the stream content should be accessible to be read by anybody,
	 * i.e. at least testReadLevel('content').
	 * It simply returns the Streams_Stream rows with their own public read/write/admin levels.
	 * It may end up missing some streams, if they weren't in the database.
	 * It will not return any extended stream fields from other tables, you have to get those yourself.
	 * Also, it skips any sort of template and mutable streams.
	 * @method fetchPublicStreams
	 * @static
	 * @param {array} $publishersAndNames
	 *  Array of ($publisherId => $namesArray) pairs
	 * @param {string} [$fields="*"]
	 * @return {array}
	 *  Returns an array of Streams_Stream objects indexed by
	 *  $publisherId => $name => $stream
	 */
	static function fetchPublicStreams(
		$publishersAndNames,
		$fields = '*',
		$options = array())
	{
		if ($fields === '*') {
			$fields = join(',', Streams_Stream::fieldNames());
		}
		$pns = array();
		foreach ($publishersAndNames as $publisherId => $names) {
			foreach ($names as $name) {
				$pns[] = array($publisherId, $name);
			}
		}
		$rows = Streams_Stream::select($fields)->where(array(
			'publisherId,name' => $pns
		))->fetchDbRows();
		$streams = array();
		foreach ($rows as $row) {
			// make sure the stream really has testReadLevel('content')
			if ($row->readLevel >= Streams::$READ_LEVEL['content']) {
				$row->set('public', true);
				$streams[$row->publisherId][$row->name] = $row;
			}
		}
		return $streams;
	}
	
	/**
	 * The relations to a stream with the same name under each of many publishers,
	 * followed by one query for the public streams on both ends of them.
	 * Like fetchPublicStreams(), it does not check access control, so a stream
	 * that is not public is simply missing from the result.
	 * Unlike Streams::related(), it can take many publishers at once.
	 * @method relatedPublic
	 * @static
	 * @param {array} $toPublisherIds The publishers of the category streams
	 * @param {string} $toStreamName The name of each category stream
	 * @param {string} $type The type of relation
	 * @return {array} array($relations, $streams), where $relations are the
	 *  Streams_RelatedTo rows and $streams is indexed by $publisherId => $name,
	 *  containing both category streams and related streams that are public.
	 */
	static function relatedPublic($toPublisherIds, $toStreamName, $type)
	{
		if (!$toPublisherIds) {
			return array(array(), array());
		}
		$relations = Streams_RelatedTo::select()->where(array(
			'toPublisherId' => $toPublisherIds,
			'toStreamName' => $toStreamName,
			'type' => $type
		))->fetchDbRows();
		if (!$relations) {
			return array(array(), array());
		}
		$names = array();
		foreach ($relations as $r) {
			$names[$r->toPublisherId][$r->toStreamName] = $r->toStreamName;
			$names[$r->fromPublisherId][$r->fromStreamName] = $r->fromStreamName;
		}
		return array($relations, self::fetchPublicStreams($names));
	}

	/**
	 * Fetches one stream from the database.
	 * Only here for backward compatibility. @see Streams_Stream::fetch();
	 * @method fetchOne
	 * @static
	 * @param {string} $asUserId
	 * @param {string} $publisherId
	 * @param {string|array|Db_Range} $name
	 * @param {string|boolean} $fields='*'
	 * @param {array} $options=array()
	 *  @param {boolean|string} [$options.begin]
	 *  @param {boolean} [$options.refetch]
	 *  @param {boolean} [$options.dontCache]
	 *  @param {boolean} [$options.withParticipant]
	 *  @param {array} [$options.withMessageTotals]
	 *  @param {array} [$options.withRelatedToTotals]
	 *  @param {array} [$options.withRelatedFromTotals]
	 *  @param {reference} $results=array()
	 * @return {Streams_Stream|null}
	 * @throws {Q_Exception_MissingRow} If the stream is missing and $fields == true
	 */
	static function fetchOne(
		$asUserId,
		$publisherId,
		$name,
		$fields = '*',
		$options = array(),
		&$results = array())
	{
		return Streams_Stream::fetch($asUserId, $publisherId, $name, $fields, $options, $results);
	}

	/**
	 * Fetch and return a stream if it is already in the database,
	 * otherwise create it in the database and then return it.
	 * May throw Users_Exception_NotAuthorized if stream doesn't exist
	 * and asUserId is not authorized to create this stream.
	 * @method fetchOneOrCreate
	 * @static
	 * @param {string} $asUserId used for fetchOne and create functions
	 * @param {string} $publisherId used for fetchOne and create functions
	 * @param {string} $name used for fetchOne and create functions
	 * @param {array} [$options] to pass to fetchOne. Also the following options to be used with stream creation:
	 * @param {boolean|array} [$options.subscribe] pass true to autosubscribe 
	 *   to the stream right after creating it. You can also pass an array of options 
	 *   that will be passed to the subscribe function.
	 * @param {array} [$options.fields] to pass to create function,
	 *   if you want to set some fields besides "name"
	 * @param {array} [$options.relate] to pass to create function,
	 *   if you want to relate the newly created stream to a category
	 * @param {boolean} [$options.skipAccess=false] Skip all access checks when creating and relating the stream.
	 * @param {array} [$options.type] to pass to create function,
	 *   not required if the stream is described in Streams::userStreams (streams.json files)
	 * @param {reference} [&$results=array()] pass an array to fill with intermediate results
	 *   such as "created" => boolean
	 * @return {Streams_Stream|null} Returns the created stream, if any
	 * @throws {Users_Exception_NotAuthorized}
	 */
	static function fetchOneOrCreate(
		$asUserId,
		$publisherId,
		$name,
		$options = array(),
		&$results = array())
	{
		return Streams_Stream::fetchOrCreate($asUserId, $publisherId, $name, $options, $results);
	}

	/**
	 * Returns the streams that are not private and whose readLevel >= messages
	 * @method justPublicStreams
	 * @static
	 * @param {array} $streams
	 * @return {array} In the format array(publisherId => array(name => true))
	 */
	static function justPublicStreams($streams)
	{
		$public = array();
		foreach ($streams as $stream) {
			if (!$stream->isPrivate()
			and $stream->readLevel >= Streams::$READ_LEVEL['messages']) {
				// can be fetched in bulk as a public stream
				$public[$stream->publisherId][$stream->name] = true;
			}
		}
		return $public;
	}

	/**
	 * Tell the client using scriptData to call Q.Streams.arePublic()
	 * and mark some streams as public
	 * @method arePublic
	 * @static
	 * @param {array} $publishersAndNames
	 *  Array of ($publisherId => $namesArray) pairs
	 */
	static function arePublic($publishersAndNames)
	{
		self::$arePublic = array_merge_recursive(
			self::$arePublic, 
			$publishersAndNames
		);
	}

	/**
	 * Calculates the access for one or more streams by querying the database
	 * Modifies the objects in the $streams array, setting their access levels.
	 * After the function returns, you will be able to call the methods
	 * testReadLevel(), testWriteLevel() and testAdminLevel()
	 * on these streams before using them on the user's behalf.
	 * @method calculateAccess
	 * @static
	 * @param {string} $asUserId
	 *  Set this to the user relative to whom access is calculated.
	 *  If this matches the publisherId, just sets full access and calls publishedByFetcher(true).
	 *  If this is '', only returns the streams anybody can see.
	 *  If this is null, the logged-in user's id is used, or '' if no one is logged in
	 * @param {string} $publisherId
	 *  The id of the user publishing these streams
	 * @param {array} $streams
	 *  An array of streams, obtained for example by Streams::fetch
	 * @param {boolean} [$recalculate=false]
	 *  Pass true here to force recalculating access to streams for which access was already calculated.
	 * @param {string} [$actualPublisherId=null]
	 *  For internal use only. Used by Streams::canCreateStreamType function.
	 * @param {string} [$inheritAccess=true]
	 *  Set to false to skip inheriting access from other streams, even if specified
	 * @return {integer}
	 *  The number of streams that were recalculated
	 */
	static function calculateAccess(
		$asUserId,
		$publisherId,
		$streams,
		$recalculate = false,
		$actualPublisherId = null,
		$inheritAccess = true)
	{
		if (!isset($asUserId)) {
			$asUserId = Users::loggedInUser();
			if (!$asUserId) $asUserId = "";
		}
		if ($asUserId instanceof Users_User) {
			$asUserId = $asUserId->id;
		}
		if ($publisherId instanceof Users_User) {
			$publisherId = $publisherId->id;
		}
		if (!isset($actualPublisherId)) {
			$actualPublisherId = $publisherId;
		}
		// For workspace publishers, resolve labels/grants against the base publisher
		$publisherIdForAccess = self::basePublisherId($publisherId);
		if ($publisherIdForAccess !== $publisherId) {
			$actualPublisherId = $publisherIdForAccess;
		}
		if ($recalculate) {
			$streams2 = $streams;
		} else {
			$streams2 = array();
			foreach ($streams as $k => $s) {
				if ($s->get('readLevel', null) === null) {
					$streams2[$k] = $s;
				}
			}
		}
		if (empty($streams2)) {
			return 0;
		}

		$public_source = Streams::$ACCESS_SOURCES['public'];
		$contact_source = Streams::$ACCESS_SOURCES['contact'];
		$participant_source = Streams::$ACCESS_SOURCES['participant'];
		$direct_source = Streams::$ACCESS_SOURCES['direct'];

		$streams3 = array();
		$names = array();
		foreach ($streams2 as $s) {
			if (!$recalculate && $s->get('asUserId', null) === $asUserId) {
				continue;
			}
			$s->set('asUserId', $asUserId);
			if ($asUserId and $asUserId == $actualPublisherId) {
				// The publisher should have full access to every one of their streams.
				// Streams which are "required", though, won't be deleted by the system.
				$required = Q_Config::get('Streams', 'requiredUserStreams', $s->name, false);
				$s->set('isRequired', $required);
				$s->set('readLevel', Streams::$READ_LEVEL['max']);
				$s->set('writeLevel', Streams::$WRITE_LEVEL['max']);
				$s->set('adminLevel', Streams::$ADMIN_LEVEL['max']);
				$s->set('readLevel_source', $direct_source);
				$s->set('writeLevel_source', $direct_source);
				$s->set('adminLevel_source', $direct_source);
				$s->publishedByFetcher(true);
				continue;
			}
			$s->set('readLevel', $s->readLevel);
			$s->set('writeLevel', $s->writeLevel);
			$s->set('adminLevel', $s->adminLevel);
			$s->set('permissions', $s->getAllPermissions());
			$s->set('readLevel_source', $public_source);
			$s->set('writeLevel_source', $public_source);
			$s->set('adminLevel_source', $public_source);
			$s->set('permissions_source', $public_source);
			if (empty($asUserId) and !Streams_Stream::getConfigField(
				$s->type, array('access', 'checkMutableForPublic'), false
			)) {
				continue; // No need to fetch further access info.
			}
			$names[] = $s->name;
			$names[] = $s->type."*";
			$streams3[$s->name] = $s;
		}

		if (empty($streams3)) {
			return count($streams2);
		}

		$names = array_unique($names);

		// Get the per-label access data
		// Avoid making a join to allow more flexibility for sharding
		$accesses = Streams_Access::select()
			->where(array(
				'publisherId' => array($publisherId, ''),
				'streamName' => $names,
				'ofUserId' => array('', $asUserId)
			))->ignoreCache()->fetchDbRows();

		foreach ($accesses as $access) {
			// If all three of ofUserId, ofContactLabel and ofParticipantRole are empty,
			// then apply to all users regardless of labels or participant roles,
			// but this may be overridden by more specific mutables below.
			if ($access->ofUserId === ''
			&& empty($access->ofContactLabel)
			&& empty($access->ofParticipantRole)) {
				$tail = substr($access->streamName, -1);
				if ($tail === '*') {
					$head = substr($access->streamName, 0, -1);
					foreach ($streams3 as $stream) {
						if ($stream->type === $head) {
							self::_setStreamAccess($stream, $access, $public_source);
						}
					}
				}
				// Concrete universal rule: exact stream name
				foreach ($streams3 as $stream) {
					if ($stream->name === $access->streamName) {
						self::_setStreamAccess($stream, $access, $public_source);
					}
				}
			}
		}

		if (empty($asUserId)) {
			return count($streams2); // No need to fetch further access info.
		}

		$labels = array();
		$proles = array();
		foreach ($accesses as $access) {
			if ($access->ofContactLabel) {
				$labels[] = $access->ofContactLabel;
			}
			if (!empty($access->ofParticipantRole)) {
				$proles[] = $access->ofParticipantRole;
			}
		}
		if (!empty($labels)) {
			$labels = array_unique($labels);
			$contacts = Users_Contact::fetch($actualPublisherId, $labels, array(
				'contactUserId' => $asUserId,
				'skipAccess' => true
			));
			foreach ($contacts as $contact) {
				foreach ($accesses as $access) {
					if ($access->ofContactLabel === $contact->label) {
						foreach ($streams3 as $s) {
							self::_setStreamAccess($s, $access, $contact_source);
						}
					}
				}
			}
		}
		if (!empty($proles)) {
			$proles = array_unique($proles);
			$participants = Streams_Participant::select()
			->where(array(
				'publisherId' => $publisherId,
				'streamName' => array_keys($streams3), // can't filter by participant role because it's inside extras
				'userId' => $asUserId,
				'state' => 'participating'
			))->fetchDbRows();
			foreach ($participants as $p) {
				foreach ($accesses as $access) {
					if (in_array($access->streamName, array($p->streamName, $p->streamType.'*')) && $p->testRoles($access->ofParticipantRole)) {
						self::_setStreamAccess($streams3[$p->streamName], $access, $participant_source);
					}
				}
			}
		}

		// Override with per-user access data
		foreach ($accesses as $access) {
			$tail = substr($access->streamName, -1);
			$head = substr($access->streamName, 0, -1);
			if ($tail === '*') {
				foreach ($accesses as $a) {
					if ($access->streamName === $head) {
						// skip the mutable access, because 
						// explicit stream access overrides it
						continue 2;
					}
				}
			}
			foreach ($streams3 as $stream) {
				if ($stream->name !== $access->streamName
				and ($tail !== '*' or $head !== $stream->type)) {
					continue;
				}
				if ($access->ofUserId === $asUserId) {
					if ($access->readLevel >= 0) {
						$stream->set('readLevel', $access->readLevel);
						$stream->set('readLevel_source', $direct_source);
					}
					if ($access->writeLevel >= 0) {
						$stream->set('writeLevel', $access->writeLevel);
						$stream->set('writeLevel_source', $direct_source);
					}
					if ($access->adminLevel >= 0) {
						$stream->set('adminLevel', $access->adminLevel);
						$stream->set('adminLevel_source', $direct_source);
					}
					if (isset($access->permissions)) {
						$stream->set('permissions', $access->getAllPermissions());
						$stream->set('permissions_source', $direct_source);
					}
				}
			}
		}

		if ($inheritAccess) {
			$streams4 = array();
			$toFetch = array();
			foreach ($streams3 as $s) {
				if (empty($s->inheritAccess)) {
					continue;
				}
				$inheritAccess2 = json_decode($s->inheritAccess, true);
				if (!$inheritAccess2 or !is_array($inheritAccess2)) {
					continue;
				}
				$streams4[] = $s;
				foreach ($inheritAccess2 as $ia) {
					$toFetch[reset($ia)][] = next($ia);
				}
			}
			// group the fetches by publisher and execute them in batches
			foreach ($toFetch as $publisherId => $streamNames) {
				$streamNames = array_unique($streamNames);
				Streams::fetch($asUserId, $publisherId, $streamNames, '*', array(
					'duringInternal' => 'calculateAccess'
				));
			}
			// this will now use the cached results of the above calls to Streams::fetch
			foreach ($streams4 as $s) {
				$s->inheritAccess();
			}
		}

		return count($streams2);
	}

	static private function _setStreamAccess($stream, $access, $source)
	{
		if (!in_array($access->streamName, array($stream->name, $stream->type.'*'))) {
			return;
		}
		$readLevel = $stream->get('readLevel', 0);
		$writeLevel = $stream->get('writeLevel', 0);
		$adminLevel = $stream->get('adminLevel', 0);
		if ($access->readLevel >= 0 and $access->readLevel > $readLevel) {
			$stream->set('readLevel', $access->readLevel);
			$stream->set('readLevel_source', $source);
		}
		if ($access->writeLevel >= 0 and $access->writeLevel > $writeLevel) {
			$stream->set('writeLevel', $access->writeLevel);
			$stream->set('writeLevel_source', $source);
		}
		if ($access->adminLevel >= 0 and $access->adminLevel > $adminLevel) {
			$stream->set('adminLevel', $access->adminLevel);
			$stream->set('adminLevel_source', $source);
		}
		$p1 = $access->getAllPermissions();
		$p2 = $stream->get('permissions', array());
		$stream->set('permissions', array_unique(array_merge($p1, $p2)));
		$stream->set('permissions_source', $source);
		 // NOTE: permissions are merged from more than one source
	}
	
	/**
	 * Calculates whether a given user is authorized by a given publisher
	 * to create a type of stream.
	 * @method canCreateStreamType
	 * @static
	 * @param {string} $userId The user who would be creating the stream.
	 * @param {string} $publisherId The id of the user who would be publishing the stream.
	 * @param {string} $streamType The type of the stream that would be created
	 * @param {array} [$relate=array()]
	 *  The user would also be authorized if the stream would be related to
	 *  an existing category stream, in which the user has a writeLevel of at least "relate",
	 *  and the user that would be publishing this new stream has a template for this stream type
	 *  that is related to either the category stream or a template matching the category stream.
	 *  To test for this, pass an array with the following keys:
	 * @param {string} $relate.publisherId The id of the user publishing that stream, defaults to $publisherId
	 * @param {string} $relate.streamName The name of the stream to which the new stream would be related
	 * @param {string} $relate.type The type of relation, defaults to ""
	 * @return {Streams_Stream|boolean} Returns a stream template the user must use,
	 *  otherwise a boolean true/false to indicate a yes or no regardless of template.
	 */
	static function canCreateStreamType(
		$userId,
		$publisherId,
		$streamType,
		$relate = array())
	{
		$authorized = false;
		if (!empty($relate['streamName'])) {
			if (empty($relate['publisherId'])) {
				$relate['publisherId'] = $publisherId;
			}
			if (empty($relate['type'])) {
				$relate['type'] = '';
			}
		}
		if ($publisherId == $userId) {
			$authorized = true; // user can publish streams under their own name
		}

		// user can publish streams of this type
		// on behalf of publisher if the user is in "admins" config for that type
		$labelsAuthorized = Streams_Stream::getConfigField(
			$streamType, array('canCreate'), array()
		);
		if (Users::roles($publisherId, $labelsAuthorized, array(), $userId)) {
			$authorized = true;
		}

		if (!$authorized) {
			// Check for permissions using templates
			$template = new Streams_Stream();
			$template->publisherId = $publisherId;
			$template->name = $streamType.'/';
			$template->type = 'Streams/template';
			$retrieved = $template->retrieve();
			if (!$retrieved) {
				$template->publisherId = '';
				$retrieved = $template->retrieve();
			}
			if ($retrieved) {
				$template->calculateAccess($userId, false, $publisherId);
				if ($template->testAdminLevel('own')) {
					$authorized = $template;
				}
			}
		}
		if (!$authorized and $retrieved and !empty($relate['streamName'])) {
			// Check if user is perhaps authorized to create a related stream
			$to_stream = Streams_Stream::fetch(
				$userId, $relate['publisherId'], $relate['streamName']
			);
			if ($to_stream and $to_stream->testWriteLevel('relate')) {
				$to_template = new Streams_Stream();
				$to_template->publisherId = $to_stream->publisherId;
				$to_template->name = $to_stream->type.'/';
				$to_template->type = 'Streams/template';
				$retrieved = $to_template->retrieve();
				if (!$retrieved) {
					$to_template->publisherId = '';
					$retrieved = $to_template->retrieve();
				}
				if ($retrieved) {
					$relatedTo = new Streams_RelatedTo();
					$relatedTo->toPublisherId = $to_template->publisherId;
					$relatedTo->toStreamName = $to_template->name;
					$relatedTo->type = $relate['type'];
					$relatedTo->fromPublisherId = $template->publisherId;
					$relatedTo->fromStreamName = $template->name;
					$retrieved = Streams_RelatedTo::select()
						->where(array(
							'toPublisherId' => array($to_template->publisherId, $to_stream->publisherId),
							'toStreamName' => array($to_template->name, $to_stream->name),
							'type' => $relate['type'],
							'fromPublisherId' => $template->publisherId,
							'fromStreamName' => $template->name
						))
						->limit(1)
						->fetchDbRow();
					if ($retrieved) {
						$authorized = $template;
					}
				}
			}
		}	
		return $authorized;
	}
	
	/**
	 * Creates a new stream in the system
	 * @method create
	 * @static
	 * @param {string} $asUserId The user who is attempting to create the stream.
	 * @param {string} $publisherId The id of the user to publish the stream.
	 * @param {string|array} [$type=null] The type of the stream to create.
	 *   Required unless you specify the name of the stream in the options,
	 *   and you've specified its type in a config file listed under a config named
	 *   "Streams/userStreams/$module".
	 * @param {array} [$fields=array()] Use this to set additional fields for the stream:
	 * @param {string} [$fields.title=null] You can set the stream's title
	 * @param {string} [$fields.icon=null] You can set the stream's icon
	 * @param {string} [$fields.title=null] You can set the stream's content
	 * @param {string|array} [$fields.attributes=null] You can set the stream's attributes directly as a JSON string
	 * @param {string|integer} [$fields.readLevel=null] You can set the stream's read access level, see Streams::$READ_LEVEL
	 * @param {string|integer} [$fields.writeLevel=null] You can set the stream's write access level, see Streams::$WRITE_LEVEL
	 * @param {string|integer} [$fields.adminLevel=null] You can set the stream's admin access level, see Streams::$ADMIN_LEVEL
	 * @param {string} [$fields.name=null] Here you can specify an exact name for the stream to be created. Otherwise a unique one is generated automatically.
	 * @param {array} [$options=array()]
	 * @param {boolean} [$options.skipAccess=false] Skip all access checks when creating and relating the stream.
	 * @param {string} [$options.accessProfileName] The name of the access profile in the config, for this type of stream, if specified it overrides public access saved in templates
	 * @param {boolean|array} [$options.private] Pass true to mark this stream as private, can also be an array containing ["invite"]
	 * @param {boolean} [$options.notices] Pass true to mark this stream as generating notices even if user retained it
	 * @param {array} [$options.relate=array()]
	 *  Fill this out in order to relate the newly created stream to a category stream,
	 *  and also inheritAccess from it. When using this option, a user may be authorized
	 *  to create a stream they would otherwise not be authorized to create.
	 *  This happens when the asUserId user has a writeLevel of at least "relate" in the
	 *  existing category stream, and the publisherId user has a template for this stream
	 *  type that is related to either the category stream, or a template for the
	 *  category stream's type.
	 * @param {string} [$options.relate.publisherId] The id of the user publishing the category stream, defaults to $publisherId
	 * @param {string} [$options.relate.streamName] The name of the category stream
	 * @param {string} [$options.relate.type] The type of relation, defaults to ""
	 * @param {string} [$options.relate.weight] To set the weight for the relation. You can pass a numeric value here, or something like "max+1" to make the weight 1 greater than the current MAX(weight)
	 * @param {string} [$options.relate.inheritAccess=true] If false skip inherit access from category.
	 * @param {array} [$options.relate.extra=array()] Any extra information to pass to Streams::relate()
	 * @param {array} [$options.&result=null] Optionally pass a reference here to hold the result of calling Streams::relate().
	 * @return {Streams_Stream} Returns the stream that was created.
	 * @throws {Users_Exception_NotAuthorized}
	 */
	static function create(
		$asUserId, 
		$publisherId, 
		$type = null,
		$fields = array(), 
		$options = array(),
		&$result = null)
	{
		if (!isset($fields)) {
			$fields = array();
		}
		$relate = Q::ifset($options, 'relate', null);
		if (!empty($relate) && empty($relate['publisherId'])) {
			$relate['publisherId'] = $publisherId;
		}
		$skipAccess = Q::ifset($options, 'skipAccess', false);
		$private = Q::ifset($options, 'private', false);
		$accessProfileName = Q::ifset($options, 'accessProfileName', null);
		if ($private) {
			if ($private !== true && $private !== array('invite')) {
				throw new Q_Exception_WrongValue(array(
					'field' => 'private',
					'range' => 'true or ["invite"]',
					'value' => $private
				));
			}
		}
		if (!isset($asUserId)) {
			$asUserId = Users::loggedInUser(true)->id;
		} else if ($asUserId instanceof Users_User) {
			$asUserId = $asUserId->id;
		}
		if ($publisherId instanceof Users_User) {
			$publisherId = $publisherId->id;
		}
		
		// OK we are good to go!
		$stream = new Streams_Stream;
		$stream->publisherId = $publisherId;
		if (!empty($fields['name'])) {
			$stream->name = $fields['name'];
			if ($stream->retrieve(null, true)) {
				self::$fetch[$asUserId][$publisherId][$stream->name] = array('*' => $stream);
				return $stream;
			}
			$p = Streams::userStreamsTree();
			if ($info = $p->get($fields['name'], array())) {
				foreach (Base_Streams_Stream::fieldNames() as $f) {
					if (isset($info[$f])) {
						$stream->$f = $info[$f];
					}
				}
				if (isset($info['type']) and $type and $info['type'] !== $type) {
					throw new Streams_Exception_Type(array(
						'expectedType' => $info['type'],
						'type' => $type
					));
				}
			}
		}
		if (isset($stream->title)) {
			$stream->title = Q::interpolate($stream->title, array(
				'communityName' => Users::communityName(),
				'communitySuffix' => Users::communitySuffix()
			));
		}
		if (!isset($stream->type)) {
			if (empty($type)) {
				throw new Q_Exception_RequiredField(array('field' => 'type'));
			}
			$stream->type = $type;
		}
		if (!$skipAccess) {
			$authorized = self::canCreateStreamType(
				$asUserId, $publisherId, $stream->type, $relate
			);
			if (!$authorized) {
				throw new Users_Exception_NotAuthorized();
			}
		}
		
		// prepare attributes field
		if (isset($fields['attributes'])) {
			$attributes = is_array($fields['attributes'])
				? $fields['attributes']
				: Q::json_decode($fields['attributes'], true); // may throw an exception
			$stream->setAttribute($attributes);
		}

		$accessProfileInherit = array();
		if ($accessProfileName and empty($options['skipTemplates'])) {
			$ap = Streams_Stream::getConfigField($stream->type, array('access', 'profiles', $accessProfileName), null);
			Q::take($ap, array(
				'readLevel', 'writeLevel', 'adminLevel', 'permissions'
			), $stream);
			if (isset($ap['inheritAccess'])) {
				$accessProfileInherit = $ap['inheritAccess'];
			}
		}

		// extend with any config defaults for this stream type,
		// unless caller has already provided authoritative field values (e.g. fork)
		if (empty($options['skipTemplates'])) {
			$fieldNames = Streams::getExtendFieldNames($stream->type);
			$fieldNames[] = 'name';
			foreach ($fieldNames as $fn) {
				if (isset($fields[$fn])
				&& $fn !== 'insertedTime'
				&& $fn !== 'updatedTime') {
					$stream->$fn = $fields[$fn];
				}
			}
		}

        // Apply privileged flags after extended fields: attributes is an extend
        // field too, and copying it earlier used to erase private/notices.
		// privileged setting of attributes
		$privileged = array('private', 'notices');
		foreach ($privileged as $p) {
			if (!empty($options[$p])) {
				$stream->setAttribute("Streams/$p", $options[$p], true);
			}
		}
	
		// ready to persist this stream to the database
		if (!empty($relate['publisherId'])
		&&  !empty($relate['streamName'])) {
			if (!empty($accessProfileInherit)) {
				$item = array($relate['publisherId'], $relate['streamName']);
				if (isset($accessProfileInherit['levels'])) {
					$item[] = $accessProfileInherit['levels'];
				}
				if (isset($accessProfileInherit['permissions'])) {
					$item[] = $accessProfileInherit['permissions'];
				}
				$stream->inheritAccess = Q::json_encode(array($item));
			}
		}

		$stream->set('createdAsUserId', $asUserId);
		try {
			$stream->save();
		} catch (Exception $e) {
			// Concurrent fetchOrCreate/create of a named stream can race:
			// both SELECT empty, then the second INSERT hits PRIMARY 1062.
			if (!empty($fields['name']) and self::isDuplicateKeyException($e)) {
				$existing = new Streams_Stream();
				$existing->publisherId = $publisherId;
				$existing->name = $fields['name'];
				if ($existing->retrieve(null, true)) {
					self::$fetch[$asUserId][$publisherId][$existing->name] = array('*' => $existing);
					return $existing;
				}
			}
			throw $e;
		}
		$stream->post($asUserId, array(
			'type' => 'Streams/created',
			'content' => '',
			'instructions' => $stream->toArray()
		), true);
		
		// relate the stream to category stream, if any
		if (!empty($relate['streamName'])) {
			$relationType = isset($relate['type']) ? $relate['type'] : '';
			$options = array(
				'weight' => isset($relate['weight']) ? $relate['weight'] : null,
				'skipAccess' => $skipAccess,
				'inheritAccess' => Q_Config::get("Streams", "types", $stream->type, "inheritAccess", Q::ifset($relate, 'inheritAccess', true))
			);
			if (isset($relate['extra'])) {
				$options['extra'] = $relate['extra'];
			}
			$result = Streams::relate(
				$asUserId,
				$relate['publisherId'], 
				$relate['streamName'],
				$relationType,
				$stream->publisherId, 
				$stream->name,
				$options
			);
		}

		self::$fetch[$asUserId][$publisherId][$stream->name] = array('*' => $stream);

		return $stream;
	}

	/**
	 * Whether an exception is a duplicate-key / already-exists conflict
	 * from inserting a row another request created first.
	 * @method isDuplicateKeyException
	 * @static
	 * @param {Exception} $e
	 * @return {boolean}
	 */
	protected static function isDuplicateKeyException($e)
	{
		if ($e instanceof Q_Exception_AlreadyExists) {
			return true;
		}
		$msg = $e instanceof Q_Exception
			? Q::ifset($e->params(), 'msg', $e->getMessage())
			: $e->getMessage();
		return (strpos($msg, '1062') !== false)
			|| (stripos($msg, 'Duplicate entry') !== false);
	}

	/**
	 * Creates multiple streams in the system. Skips access control checks.
	 * @method createStreams
	 * @static
	 * @param {string} $asUserId The user who is attempting to create the stream.
	 * @param {string} $publisherId The id of the user to publish the streams.
	 * @param {array} $fields Each stream's fields are a sub-array in this array
	 * @return {array} Returns Streams_Stream objects representing streams
	 *  that were created, but really they were saved using insertManyAndExecute.
	 * @throws {Users_Exception_NotAuthorized}
	 */
	static function createStreams(
		$asUserId,
		$publisherId, 
		$fields = array())
	{
		if (empty($fields)) {
			return array();
		}
		if (!isset($publisherId)) {
			foreach ($fields as $f) {
				if (!isset($f['publisherId'])) {
					throw new Q_Exception_RequiredField(array('name' => 'publisherId'));
				}
				$pid = $f['publisherId'];
				$arr[$pid] = $f;
			}
			$ret = array();
			foreach ($arr as $pid => $f) {
				$ret[$pid] = array_merge($ret, Streams::createStreams($asUserId, $pid, $f));
			}
			return $ret;
		}

		$streamFieldNames = Base_Streams_Stream::fieldNames();
		
		$toCreate = array();
		$p = Streams::userStreamsTree();
		$streams = array();
		$messages = array();
		foreach ($fields as $k => &$f) {
			if (!isset($f['type'])) {
				throw new Q_Exception_RequiredField(array('name' => 'type'));
			}
			$a = isset($f['attributes']) ? $f['attributes'] : null;
			if (is_array($a) and !empty($a)) {
				$a = Q::json_encode($a);
				$f['attributes'] = $a;
			} else {
				$f['attributes'] = null;
			}
			$a = Q::ifset($f, 'inheritAccess', '');
			if (is_array($a)) {
				$a = Q::json_encode($a);
				$f['inheritAccess'] = $a;
			}
			$tc = @compact('publisherId');
			if ($name = isset($f['name']) ? $f['name'] : null) {
				if ($info = $p->get($name, array())) {
					foreach ($streamFieldNames as $fn) {
						if (isset($info[$fn])) {
							$tc[$fn] = $info[$fn];
						}
					}
					if (isset($info['type']) and $info['type'] !== $f['type']) {
						throw new Streams_Exception_Type(array('type' => $info['type']));
					}
				}
			}

			// extend with any config defaults for this stream type
			$fieldNames = Streams::getExtendFieldNames($f['type']);
			$fieldNames[] = 'name';
			foreach ($fieldNames as $fn) {
				if (isset($f[$fn])
				&& $fn !== 'insertedTime'
				&& $fn !== 'updatedTime') {
					$tc[$fn] = $f[$fn];
				}
			}
			
			$s = new Streams_Stream($tc);
			$toCreate[$s->name] = $s->fields;
			$streams[$s->name] = $s;
			
			$messages[$publisherId][$s->name][] = array(
				'type' => 'Streams/created',
				'content' => '',
				'instructions' => $s->fields
			);
		}

		// this will simulate calls to beforeSave, to update avatars and do other stuff
		Streams_Stream::insertManyAndExecute($toCreate, array('columns' => $streamFieldNames));

		if (!empty($messages)) {
			Streams_Message::postMessages($asUserId, $messages, true);
		}

		foreach ($streams as $name => $s) {
			$modifiedFields = $s->fields;
			foreach ($modifiedFields as $fn => $wasModified) {
				$s->notModified($fn);
				$s->wasRetrieved(true);
			}
			$s->afterSaveExecute(null, null, $modifiedFields, $s->getPKValue(), false);
		}
		
		return $streams;
	}

	/**
	 * Returns the Q_Branch for a stream's file attachments.
	 * @method branch
	 * @static
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @param {array}  [$options]
	 * @param {string} [$options.directory]  Path relative to APP_FILES_DIR.
	 *   Defaults to 'Q/uploads'.
	 * @return {Q_Branch}
	 */
	static function branch($publisherId, $streamName, $options = array())
	{
		$splitId = str_replace(DS, '/', Q_Utils::splitId($publisherId));
		return new Q_Branch(
			"Streams/$splitId/$streamName",
			array('directory' => Q::ifset($options, 'directory', 'Q' . DS . 'uploads'))
		);
	}

	/**
	 * Fork a stream into a workspace (or any target publisher),
	 * copying all fields, attributes, and content from the source.
	 * Uses Streams::create() with skipTemplates for proper access control,
	 * inheritAccess, Streams/created message, and Streams/fork relation.
	 * relatedFrom (children) are NOT copied — they fall through via workspace
	 * cascade in Streams::related() once that is made workspace-aware (1.3.1).
	 * @method fork
	 * @static
	 * @param {string} $asUserId
	 * @param {string} $publisherId Source publisher
	 * @param {string} $streamName Source stream name
	 * @param {integer} $ordinal Messages from this ordinal onward belong to the fork
	 * @param {string} $toPublisherId Target publisher (typically "$publisherId~$workspaceId")
	 * @param {string} [$toStreamName=null] Defaults to same as $streamName
	 * @param {array} [$options=array()]
	 * @param {boolean} [$options.skipAccess=false] Skip all access checks
	 * @return {Streams_Stream|false}
	 */
	static function fork(
		$asUserId,
		$publisherId,
		$streamName,
		$ordinal,
		$toPublisherId,
		$toStreamName = null,
		$options = array())
	{
		if (!isset($asUserId)) {
			$asUserId = Users::loggedInUser(true)->id;
		}
		if (!isset($toStreamName)) {
			$toStreamName = $streamName;
		}
		$skipAccess = Q::ifset($options, 'skipAccess', false);

		// Fetch source stream — respects workspace cascade
		$source = Streams_Stream::fetch($asUserId, $publisherId, $streamName, true);

		if (!$skipAccess) {
			// Gate 1: source stream governance.
			// The source publisher controls who can fork via public writeLevel
			// or per-user/per-label access rows. writeLevel >= 'fork' (19).
			if (!$source->testWriteLevel('fork')) {
				throw new Users_Exception_NotAuthorized();
			}
			// Gate 2: destination authorization is handled inside Streams::create()
			// via canCreateStreamType() with the Streams/fork relate path.
		}

		/**
		 * @event Streams/fork {before}
		 */
		if (Q::event("Streams/fork/{$source->type}", compact(
			'asUserId', 'publisherId', 'streamName', 'ordinal',
			'toPublisherId', 'toStreamName', 'options'
		), 'before') === false) {
			return false;
		}

		// Copy all fields from source except identity, timestamps, and the
		// fields we set explicitly below. create() will set publisherId,
		// insertedTime, updatedTime. We set name, messageCount, fork, closedTime.
		$skipFields = array(
			'publisherId', 'name', 'insertedTime', 'updatedTime',
			'messageCount', 'closedTime', 'fork'
		);
		$fields = array('name' => $toStreamName);
		foreach (Base_Streams_Stream::fieldNames() as $f) {
			if (!in_array($f, $skipFields)) {
				$fields[$f] = $source->$f;
			}
		}

		// Build compact fork chain: each entry is [publisherId|null, ordinalMin, ordinalMax|null]
		// null publisherId = this stream's own publisherId (always the tip entry)
		$sourceChain = array();
		if ($source->fork) {
			$sourceForkData = Q::json_decode($source->fork, true);
			if (!empty($sourceForkData['chain'])) {
				$sourceChain = $sourceForkData['chain'];
			}
		}
		if (!empty($sourceChain)) {
			// Close the inherited tip segment at $ordinal - 1
			$sourceChain[count($sourceChain) - 1][2] = $ordinal - 1;
		} else {
			// Source is root — starts at ordinal 0
			$sourceChain[] = array($publisherId, 0, $ordinal - 1);
		}
		// Append new open-ended tip
		$sourceChain[] = array(null, $ordinal, null);

		$db  = Streams_Stream::db();
		$now = $db->toDateTime($db->getCurrentTimestamp());
		$fields['fork'] = Q::json_encode(array(
			'publisherId' => $publisherId,
			'streamName'  => $streamName,
			'ordinal'     => $ordinal,
			'time'        => $now,
			'chain'       => $sourceChain
		));

		// New messages on the fork continue the ordinal sequence from the split point
		$fields['messageCount'] = $ordinal;

		// Streams::create() handles:
		// - canCreateStreamType() with Streams/fork relate path (destination auth)
		// - access profile application (skipped via skipTemplates)
		// - template field merging (skipped via skipTemplates — source fields are authoritative)
		// - inheritAccess from source stream
		// - Streams/created message
		// - the Streams/fork relatedTo row
		// weight = $ordinal gives the fork graph a meaningful sort key
		// (forks ordered by where they split off, useful for governance tooling)
		$fork = Streams::create(
			$asUserId,
			$toPublisherId,
			$source->type,
			$fields,
			array(
				'skipAccess'    => $skipAccess,
				'skipTemplates' => true,
				'relate'        => array(
					'publisherId'   => $publisherId,
					'streamName'    => $streamName,
					'type'          => 'Streams/fork',
					'inheritAccess' => true,
					'weight'        => $ordinal
				)
			)
		);

		// Post Streams/forked on the fork to record provenance.
		// Streams::create() already posted Streams/created above.
		$fork->post($asUserId, array(
			'type'         => 'Streams/forked',
			'content'      => '',
			'instructions' => array(
				'fromPublisherId' => $publisherId,
				'fromStreamName'  => $streamName,
				'ordinal'         => $ordinal
			)
		), true);

		// relatedTo and relatedFrom both fall through via workspace cascade in
		// Streams::related(). No eager copying needed — the overlay merge handles
		// inheritance transparently, and relate()/unrelate() write to the workspace
		// publisher when a workspace stack is active.

		// Fork file attachments if the source stream has any.
		// O(N files), zero bytes copied: real files move to {dir}~store/,
		// source gets symlinks back, fork gets symlinks to the same store.
		// Subsequent writes to either branch via Q_Branch::write() / ::place()
		// are copy-on-write — store files are never modified after creation.
		$sourceBranch = Streams::branch($publisherId, $streamName);
		if ($sourceBranch->exists()) {
			$sourceBranch->fork(
				Streams::branch($toPublisherId, $toStreamName)->name()
			);
		}

		/**
		 * @event Streams/fork {after}
		 */
		Q::event("Streams/fork/{$source->type}", compact(
			'asUserId', 'publisherId', 'streamName', 'ordinal',
			'toPublisherId', 'toStreamName', 'fork', 'options'
		), 'after');

		return $fork;
	}

	/**
	 * Walk the fork chain of a stream upward via the `fork` JSON field.
	 * Returns an ordered array of segment descriptors for UNION message fetch,
	 * from root (oldest) to tip (newest).
	 * Each entry: array('publisherId', 'streamName', 'ordinalMin', 'ordinalMax', 'closedTime')
	 * ordinalMax null means no upper bound (the tip).
	 * @method forkChain
	 * @static
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @return {array}
	 */
	static function forkChain($publisherId, $streamName)
	{
		$segments = array();
		$currentPublisherId = $publisherId;
		$currentStreamName  = $streamName;
		$ordinalMax         = null;
		$seen               = array();

		while (true) {
			$key = "$currentPublisherId\t$currentStreamName";
			if (isset($seen[$key])) break; // cycle guard
			$seen[$key] = true;

			$row = Streams_Stream::select('publisherId, name, fork, closedTime')
				->where(array(
					'publisherId' => $currentPublisherId,
					'name'        => $currentStreamName
				))
				->limit(1)
				->fetchDbRow();

			if (!$row) break;

			$forkData   = $row->fork ? Q::json_decode($row->fork, true) : null;
			$ordinalMin = $forkData ? (int)$forkData['ordinal'] : 0;

			array_unshift($segments, array(
				'publisherId' => $currentPublisherId,
				'streamName'  => $currentStreamName,
				'ordinalMin'  => $ordinalMin,
				'ordinalMax'  => $ordinalMax,
				'closedTime'  => $row->closedTime
			));

			if (!$forkData) break; // reached the root

			$ordinalMax         = $ordinalMin - 1;
			$currentPublisherId = $forkData['publisherId'];
			$currentStreamName  = $forkData['streamName'];
		}

		return $segments;
	}

	/**
	 * Takes some information out of an existing set of streams
	 * @method take
	 * @static
	 * @param {array} $streams
	 * @param {string} $name
	 * @param {string} $readLevel
	 *  Test each stream for at least this read level.
	 *  If the test fails, return null in its stead.
	 * @param {string|array} $field='content'
	 *  Optional. Defaults to "content".
	 *  Can be an array of fields, in which case the function returns an array.
	 * @param {boolean} [$escape=false]
	 *  Defaults to false. If true, escapes the values as HTML
	 * @return {mixed}
	 *  Returns the value of the field, or an array of values, depending on
	 *  whether $field is an array or a string
	 */
	static function take(
		$streams,
		$name,
		$readLevel,
		$field = 'content',
		$escape = false)
	{
		if (!isset($streams[$name])) {
			return null;
		}
		$result = array();
		$was_array = is_array($field);
		$arr = $was_array ? $field : array($field);
		foreach ($arr as $f) {
			if (!isset($streams[$name]->$f))  {
				return null;
			}
			if (!$streams[$name]->testReadLevel($readLevel)) {
				return null;
			}
			$result[$f] = !$escape
				? $streams[$name]->$f
				: Q_Html::text($streams[$name]->$f);
		}
		return $was_array ? $result : reset($result);
	}

	/**
	 * Get all the streams starting with "Streams/user/" for a particular user.
	 * This is cached via Streams:;fetch, so you can call it repeatedly.
	 * @method forUser
	 * @static
	 * @param {string} $asUserId The id of the user who's supposed to be accessing the stream.
	 * @param {string} $publisherId The id of the user who is publishing the streams.
	 * @return {array}
	 */
	static function forUser($asUserId, $publisherId)
	{
		if (!isset($asUserId) or !isset($publisherId)) {
			return null;
		}
		return Streams::fetch($asUserId, $publisherId, new Db_Range(
			'Streams/user/', true, false, null
		), '*');
	}

	/**
	 * A shorthand to get a stream whose name starts with "Streams/user/".
	 * @method my
	 * @static
	 * @param {string|array} $field='content'
	 *  Optional. Defaults to "content".
	 *  Can be an array of fields, in which case the function returns an array.
	 * @param {boolean} [$escape=false]
	 *  If true, escapes as HTML
	 * @return {mixed}
	 *  Returns the value of the field, or an array of values, depending on
	 *  whether $field is an array or a string
	 */
	static function my($name, $field = 'content', $escape = false)
	{
		$user = Users::loggedInUser();
		if (!$user) {
			return null;
		}
		$streams = Streams::forUser($user->id, $user->id); // cached
		// Since it's our stream, the testReadLevel will always succeed
		return Streams::take($streams, $name, 0, $field, $escape);
	}

	/**
	 * Get the publisher id from the request, if it can be deduced
	 * @method requestedPublisherId
	 * @static
	 * @param {boolean} $throwIfMissing=false
	 *  Optional. If true, throws an exception if the publisher id cannot be deduced
	 * @param {array|string} [$uri=Q_Dispatcher::uri()]
	 *  An array or string representing a uri to use instead of the Q_Dispatcher::uri()
	 * @return {integer}
	 *  The id of the publisher user
	 * @throws {Users_Exception_NoSuchUser}
	 *  If the URI contains an invalid "username"
	 * @throws {Q_Exception_RequiredField}
	 *  If the username can't be deduced, this is thrown
	 */
	static function requestedPublisherId($throwIfMissing = false, $uri = null)
	{
		if (isset(self::$requestedPublisherId_override)) {
			return self::$requestedPublisherId_override;
		}
		if (!isset($uri)) {
			$uri = Q_Dispatcher::uri();
		}
		$publisherId = null;
		if (isset($_REQUEST['publisherId'])) {
			$publisherId = $_REQUEST['publisherId'];
		} else if (isset($uri->publisherId)) {
			$publisherId = $uri->publisherId;
		} else if (isset($uri->username)) {
			$publisher = new Users_User();
			$publisher->username = $uri->username; // Warning: SECONDARY_LOOKUP
			if (!$publisher->retrieve()) {
				throw new Users_Exception_NoSuchUser(array(), 'username');
			}
			$publisherId = $publisher->id;
		} else if (Streams_Invite::$followed) {
			$publisherId = Streams_Invite::$followed->publisherId;
		} else if ($throwIfMissing) {
			throw new Q_Exception_RequiredField(
				array('field' => 'publisher id'),
				'publisherId'
			);
		}
		if ($throwIfMissing && !is_string($publisherId)) {
			throw new Q_Exception_WrongType(array('field' => 'publisherId', 'type' => 'string'));
		}
		return $publisherId;
	}

	/**
	 * Get the stream name from the request, if it can be deduced.
	 * Checks $_REQUEST['streamName'], then tries $_REQUEST['name'].
	 * If both are empty, tries Q_Dispatcher::uri() and returns "{$uri->name_prefix}{$uri->name}",
	 * which is useful when the URL contains just the last part of a stream's name.
	 * @method requestedName
	 * @static
	 * @param {boolean} $throwIfMissing=false
	 *  Optional. If true, throws an exception if the stream name cannot be deduced
	 * @param {string} [$returnAs='string'] Can be "array" or "string".
	 * @param {array|string} [$uri=Q_Dispatcher::uri()]
	 *  An array or string representing a uri to use instead of the Q_Dispatcher::uri()
	 * @return {string|Db_Range}
	 *  The name of the stream, or a Db_Range
	 * @throws {Q_Exception_RequiredField}
	 *  If the name can't be deduced, this is thrown
	 */
	static function requestedName($throwIfMissing = false, $returnAs = 'string', $uri = null)
	{
		if (isset(self::$requestedName_override)) {
			return self::$requestedName_override;
		}
		if (!isset($uri)) {
			$uri = Q_Dispatcher::uri();
		}
		$name = $result = null;
		$fieldName = 'streamName';
		if (isset($_REQUEST['streamName'])) {
			$result = $_REQUEST['streamName'];
		} else if (isset($_REQUEST['name'])) {
			$result = $_REQUEST['name'];
			$fieldName = 'name';
		} else if (isset($uri->streamName)) {
			$result = $uri->streamName;
		} else if (isset($uri->name)) {
			$fieldName = 'name';
			$result = $uri->name;
		}
		if (isset($result)) {
			if (is_array($result)) {
				if (Q::isAssociative($result)
				and isset($result['min'])
				and isset($result['includeMin'])) {
					$includeMin = filter_var($result['includeMin'], FILTER_VALIDATE_BOOLEAN);
					$includeMax = filter_var($result['includeMax'], FILTER_VALIDATE_BOOLEAN);
					$result = new Db_Range(
						$result['min'],
						$includeMin,
						$includeMax,
						$result['max']
					);
				} else {
					$result = implode('/', $result);
				}
			}
			$name = isset($uri->name_prefix) ? $uri->name_prefix.$result : $result;
		} else if (Streams_Invite::$followed) {
			$name = Streams_Invite::$followed->streamName;
		} else if ($throwIfMissing) {
			throw new Q_Exception_RequiredField(
				array('field' => 'stream name'),
				'streamName'
			);
		}
		if ($throwIfMissing && !is_string($name) && !($name instanceof Db_Range)) {
			throw new Q_Exception_WrongType(array('field' => $fieldName, 'type' => 'string or array'));
		}
		if ($returnAs === 'array' and is_string($name)) {
			$name = explode('/', $result);
		}
		return $name;
	}

	/**
	 * Get the stream type from the request, if it can be deduced
	 * @method requestedType
	 * @static
	 * @param {boolean} $throwIfMissing=false
	 *  Optional. If true, throws an exception if the stream type cannot be deduced
	 * @return {string}
	 *  The type of the stream
	 * @throws {Q_Exception_RequiredField}
	 *  If the type can't be deduced, this is thrown
	 */
	static function requestedType($throwIfMissing = false)
	{
		$uri = Q_Dispatcher::uri();
		if (isset($_REQUEST['streamType'])) {
			return $_REQUEST['streamType'];
		} else if (isset($_REQUEST['type'])) {
			return $_REQUEST['type'];
		} else if (isset($uri->type)) {
			return $uri->type;
		}
		if ($throwIfMissing) {
			throw new Q_Exception_RequiredField(
				array('field' => 'stream type'),
				'streamType'
			);
		}
		return null;
	}

	/**
	 * Get the message type from the request, if it can be deduced
	 * @method requestedMessageType
	 * @static
	 * @param {boolean} $throwIfMissing=false
	 *  Optional. If true, throws an exception if the message type cannot be deduced
	 * @return {string}
	 *  The type of the message
	 * @throws {Q_Exception_RequiredField}
	 *  If the type can't be deduced, this is thrown
	 */
	static function requestedMessageType($throwIfMissing = false)
	{
		$uri = Q_Dispatcher::uri();
		if (isset($_REQUEST['messageType'])) {
			return $_REQUEST['messageType'];
		} if (isset($_REQUEST['type'])) {
			return $_REQUEST['type'];
		}   else if (isset($uri->type)) {
			return $uri->type;
		}
		if ($throwIfMissing) {
			throw new Q_Exception_RequiredField(
				array('field' => 'message type'),
				array('type')
			);
		}
		return null;
	}

	/**
	 * Get the stream field from the request, if it can't be deduced throws error
	 * @method requestedField
	 * @static
	 * @param {string} $field
	 *	The fiels name
	 * @param {boolean} $throwIfMissing=false
	 *  Optional. If true, throws an exception if the stream field cannot be deduced
	 * @param {mixed} $default=null
	 *	Is returned if field is not set
	 * @return {string}
	 *  The value of the field
	 * @throws {Q_Exception_RequiredField}
	 *  If the field value can't be deduced, this is thrown
	 */
	static function requestedField($field, $throwIfMissing = false, $default = null)
	{
		$uri = Q_Dispatcher::uri();
		if (isset($_REQUEST[$field])) {
			return $_REQUEST[$field];
		} else if (isset($uri->$field)) {
			if (is_array($uri->$field)) {
				return implode('/', $uri->$field);
			}
			return $uri->$field;
		} else if ($field = Q_Request::special("Streams.$field", $default)) {
			return $field;
		}
		if ($throwIfMissing) {
			throw new Q_Exception_RequiredField(
				array('field' => "stream $field"),
				$field
			);
		}
		return $default;
	}

	/**
	 * Get the fields that have been requested in the request, otherwise '*'
	 * @method requestedFields
	 * @static
	 * @return {array|string}
	 *  An array or string of fields to select
	 * @throws {Q_Exception}
	 *	If requested field name is invalid
	 */
	static function requestedFields()
	{
		if (empty($_REQUEST['fields'])) {
			return '*';
		}
		$fields = $_REQUEST['fields'];
		$fields = is_array($fields) ? $fields : explode(',', $fields);
		if (!in_array('publisherId', $fields)) {
			$fields[] = 'publisherId';
		}
		if (!in_array('name', $fields)) {
			$fields[] = 'name';
		}
		return $fields;
	}

	/**
	 * Produce user's display name
	 * @method displayName
	 * @static
	 * @param {string|Users_User} $userId
	 *  Can be Users_User object or a string containing a user id
	 * @param {array} $options=array()
	 *   @param {boolean} [$options.short] Show one part of the name only
	 *   @param {boolean} [$options.show] The parts of the name to show. Can have the letters "f", "l", "u" in any order.
	 *   @param {boolean} [$options.html] If true, encloses the first name, last name, username in span tags. If an array, then it will be used as the attributes of the html.
	 *   @param {boolean} [$options.escape] If true, does HTML escaping of the retrieved field
	 *   @param {string} [$options.asUserId=Users::loggedInUser()] Optionally override which user to get the display name as
	 *   @param {string} [$options.fullAccess=false] if true, sets the $asUserId = $userId
	 *   @param {array|string} [$options.fallback] HTML to return if there is no info to get displayName from.
	 *     You can set it to an array of (textName, pathArray) to be used with Q::interpolate(),
	 *     or pass a string here, including "" if you want an empty string.
	 * @return {string}
	 */
	static function displayName($userId, $options = array())
	{
		if ($userId instanceof Users_User) {
			$userId = $userId->id;
		}
		if (isset($options['asUserId'])) {
			$asUserId = $options['asUserId'];
		} else if (!empty($options['fullAccess'])) {
			$asUserId = $userId;
		} else {
			$asUser = Users::loggedInUser();
			$asUserId = $asUser ? $asUser->id : "";
		}
		$fallback = Q::ifset($options, 'fallback', array(
			'Streams/content', array('avatar', 'Someone')
		));
		$fallbackName = Q::interpolate($fallback);
		$avatar = Streams_Avatar::fetch($asUserId, $userId);
		// Avatar rows are often keyed to the viewer; with fullAccess also try the logged-in viewer.
		if (!$avatar && !empty($options['fullAccess'])) {
			$viewer = Users::loggedInUser();
			if ($viewer && $viewer->id !== $asUserId) {
				$avatar = Streams_Avatar::fetch($viewer->id, $userId);
			}
		}
		if ($avatar) {
			return $avatar->displayName($options, $fallbackName);
		}

		// Fetch name streams as subject/viewer — not null (null becomes logged-in user
		// and cannot read another user's private firstName/lastName).
		$streamAsUserId = empty($asUserId) ? false : $asUserId;
		$displayName = array();
		try {
			if ($fnStream = Streams::fetchOne($streamAsUserId, $userId, "Streams/user/firstName")) {
				$displayName['firstName'] = $fnStream->content;
			}
		} catch (Exception $e) {}
		try {
			if ($lnStream = Streams::fetchOne($streamAsUserId, $userId, "Streams/user/lastName")) {
				$displayName['lastName'] = $lnStream->content;
			}
		} catch (Exception $e) {}

		$name = trim(implode(' ', array_filter($displayName)));
		return empty($name) ? $fallbackName : $name;
	}

	/**
	 * Gets relations. At most one of toStreamName, toStreamName can be an array.
	 * @method getRelations
	 * @private
	 * @param {string} $asUserId
	 *  The user who is fetching
	 * @param {string} $toPublisherId
	 *  The publisher of the category
	 * @param {string|array} $toStreamName
	 *  The name of the category. May be turned into an array.
	 * @param {string|array|Db_Range} $type
	 *  The type of the relation. May be an array or range.
	 * @param {string} $fromPublisherId
	 *  The publisher of the member stream(s)
	 * @param {string|array} $fromStreamName
	 *  The name of the member stream(s). May be turned into an array.
	 * @param {array} $relatedTo reference to array of Streams_RelatedTo to fill
	 * @param {array} $relatedFrom reference to array of Streams_RelatedFrom to fill
	 * @param {array} $categories reference to array of Streams_Stream to fill with categories
	 * @param {array} $streams reference to array of Streams_Stream to fill with streams
	 * @param {array} $options=array() An array of options that can include:
	 * @param {boolean} [$options.skipAccess=false] If true, skips the access checks and just relates the stream to the category
	 * @param {boolean} [$options.ignoreCache=false] If true, ignore cache during sql requests
	 */
	private static function getRelations(
		&$asUserId,
		$toPublisherId,
		&$toStreamName,
		$type,
		$fromPublisherId,
		&$fromStreamName,
		&$relatedTo,
		&$relatedFrom,
		&$categories,
		&$streams,
		&$arrayField,
		&$options = array())
	{
		if (!isset($asUserId)) {
			$asUserId = Users::loggedInUser(false, false);
			if (!$asUserId) $asUserId = "";
		} else if ($asUserId instanceof Users_User) {
			$asUserId = $asUserId->id;
		}
		if ($toPublisherId instanceof Users_User) {
			$toPublisherId = $toPublisherId->id;
		}
		if (!isset($options)) {
			$options = array();
		}
		
		if (is_array($toStreamName)) {
			if (is_array($fromStreamName)) {
				throw new Q_Exception("toStreamName and fromStreamName can't both be arrays");
			}
			$arrayField = 'toStreamName';
		} else if (is_array($fromStreamName)) {
			$arrayField = 'fromStreamName';
		} else {
			$toStreamName = array($toStreamName);
			$arrayField = 'toStreamName';
		}

		// Check access to category stream, the stream to which other streams are related
		$categories = Streams::fetch($asUserId, $toPublisherId, $toStreamName, $options);
		if (empty($options['skipAccess'])) {
			foreach ($toStreamName as $sn) {
				if (empty($categories[$sn])) {
					throw new Q_Exception_MissingRow(array(
						'table' => 'Stream',
						'criteria' => Q::json_encode(array(
							'publisherId' => $toPublisherId,
							'streamName' => $toStreamName
						))
					));
				}
				if (!$categories[$sn]->testWriteLevel('relate')) {
					throw new Users_Exception_NotAuthorized();
				}
			}
		}

		// Fetch member streams, the streams which are being related
		$streams = Streams::fetch($asUserId, $fromPublisherId, $fromStreamName, $options);
		
		$criteria = @compact(
			'toPublisherId', 'toStreamName', 
			'type', 'fromPublisherId', 'fromStreamName'
		);

		$ignoreCache = Q::ifset($options, "ignoreCache", false);

		// Fetch relatedTo
		if ($relatedTo !== false) {
			$relatedTo = Streams_RelatedTo::select()
			->where($criteria);
			if ($ignoreCache) {
				$relatedTo->ignoreCache();
			}
			$relatedTo = $relatedTo->fetchDbRows(null, null, $arrayField);
		}
		
		// Fetch relatedFrom
		if ($relatedFrom !== false) {
			$relatedFrom = Streams_RelatedFrom::select()
			->where($criteria);
			if ($ignoreCache) {
				$relatedFrom->ignoreCache();
			}
			$relatedFrom = $relatedFrom->fetchDbRows(null, null, $arrayField);
		}
		
		// Recover from inconsistency:
		// if one exists but not the other, delete both
		$removeRT = $removeRF = $fieldRT = $fieldRF = array();
		foreach ($relatedTo as $sn => $rt) {
			if (empty($relatedFrom[$sn])) {
				$removeRT[] = $sn;
				$fieldRT[] = $rt->$arrayField;
			}
		}
		foreach ($relatedFrom as $sn => $rf) {
			if (empty($relatedTo[$sn])) {
				$removeRF[] = $sn;
				$fieldRF[] = $rf->$arrayField;
			}
		}
		if ($removeRT) {
			foreach ($removeRT as $sn) {
				unset($relatedTo[$sn]);
			}
			$criteria2 = $criteria;
			$criteria2[$arrayField] = $fieldRT;
			Streams_RelatedTo::delete()
				->where($criteria2)
				->execute();
		}
		if ($removeRF) {
			foreach ($removeRF as $sn) {
				unset($relatedFrom[$sn]);
			}
			$criteria2 = $criteria;
			$criteria2[$arrayField] = $fieldRF;
			Streams_RelatedFrom::delete()
				->where($criteria2)
				->execute();
		}
	}

	static protected function relationTransitionKey($stream, $category)
	{
		return
			$stream->publisherId."\t".$stream->name."\t".
			$category->publisherId."\t".$category->name;
	}

	static protected function recordRelationTransition($stream, $category, $type, $action)
	{
		$key = self::relationTransitionKey($stream, $category);
		if (!isset(self::$relationTransitions[$key])) {
			self::$relationTransitions[$key] = array(
				'addedTypes' => array(),
				'removedTypes' => array()
			);
		}
		if ($action === 'add') {
			self::$relationTransitions[$key]['addedTypes'][] = $type;
		} else {
			self::$relationTransitions[$key]['removedTypes'][] = $type;
		}
	}

	static protected function relationTransitionsFor($stream, $category)
	{
		$key = self::relationTransitionKey($stream, $category);

		if (empty(self::$relationTransitions[$key])) {
			return array(
				'addedTypes' => array(),
				'removedTypes' => array()
			);
		}

		return array(
			'addedTypes' => array_values(array_unique(
				self::$relationTransitions[$key]['addedTypes']
			)),
			'removedTypes' => array_values(array_unique(
				self::$relationTransitions[$key]['removedTypes']
			))
		);
	}

	/**
	 * Make the stream a member of category or other aggregating stream,
	 * First parameter set - where to add, Second parameter set - what to add
	 * NOTE: this currently only works when fromPublisherId and toPublisherId are on same Q cluster
	 * @method relate
	 * @static
	 * @param {string} $asUserId
	 *  The user who is making aggreagtor operation on the stream (add stream to category)
	 * @param {string} $toPublisherId
	 *  The user who has published the category stream
	 * @param {string|array} $toStreamName
	 *  The name of the category stream. Pass an array of strings to relate a single stream
	 *  to multiple categories, but in that case make sure fromStreamName is a string.
	 * @param {string|array} $type
	 *  The type of the relation. May be an array.
	 * @param {string} $fromPublisherId
	 *  The user who has published the related stream
	 * @param {string} $fromStreamName
	 *  The name of the related stream. Pass an array of strings to relate multiple streams
	 *  to a single category, but in that case make sure toStreamName is a string.
	 * @param {array} $options=array()
	 *  An array of options that can include:
	 * @param {boolean} [$options.skipAccess=false] If true, skips the access checks and just relates the stream to the category
	 * @param {boolean} [$options.skipMessageTo=false] If true, skips posting the Streams/relatedFrom message to the "to" streams
	 * @param {boolean} [$options.skipMessageFrom=false] If true, skips posting the Streams/relatedFrom message to the "from" streams
	 * @param {double|string} [$options.weight] Pass a numeric value here, or something like "max+1" to make the weight 1 greater than the current MAX(weight)
	 * @param {array} [$options.extra] Can be array of ($streamName => $extra) info
	 *  to save in the "extra" field.
	 * @param {boolean} [$options.inheritAccess=false] If true, inherit access from category to related stream.
	 * @param {boolean} [$options.ignoreCache=false] If true, ignore cache during sql requests
	 * @return {array|boolean}
	 *  Returns false if the operation was canceled by a hook
	 *  Returns true if relation was already there
	 *  Otherwise returns array with keys "messagesFrom" and "messageTo" and values of type Streams_Message
	 */
	static function relate(
		$asUserId,
		$toPublisherId,
		$toStreamName,
		$type,
		$fromPublisherId,
		$fromStreamName,
		$options = array())
	{
		if (empty($type)) {
			return array(
				'messagesTo' => array(),
				'messagesFrom' => array()
			);
		}

		// Redirect writes to the top workspace publisher when a stack is active.
		// Must happen before getRelations() so access checks use the correct publisher.
		if (!empty($options['workspaces']) || Q_Request::special('Streams.workspaces', null)) {
			$workspaces = Streams_Workspace::fromRequest($options);
			if ($workspaces) {
				$stacked = Streams_Workspace::stackedPublisherIds($toPublisherId, $workspaces);
				$toPublisherId = $stacked[0];
				// Re-adding a relation in a workspace clears any tombstone that was
				// hiding the base relation, so a "Streams/-/<type>" tombstone and the
				// real relation can't coexist at the same priority level (which would
				// resolve nondeterministically at read time).
				if (!empty($type)) {
					$tombTypes = array();
					foreach ((is_array($type) ? $type : array($type)) as $t) {
						$tombTypes[] = 'Streams/-/' . $t;
					}
					Streams_RelatedTo::delete()->where(array(
						'toPublisherId'   => $toPublisherId,
						'toStreamName'    => $toStreamName,
						'type'            => $tombTypes,
						'fromPublisherId' => $fromPublisherId,
						'fromStreamName'  => $fromStreamName
					))->execute();
				}
			}
		}

		self::getRelations(
			$asUserId,
			$toPublisherId,
			$toStreamName,
			$type,
			$fromPublisherId,
			$fromStreamName,
			$relatedToArray,
			$relatedFromArray,
			$categories,
			$streams,
			$arrayField,
			$options);

		$types = is_array($type) ? $type : array($type);
		
		// calculate weights
		$calculateWeights = null;
		foreach ($$arrayField as $sn) {
			if (isset($relatedToArray[$sn])) {
				continue;
			}

			// at least one new relation will be inserted
			if (isset($options['weight'])) {
				$parts = explode('+', "$options[weight]");
				if (count($parts) > 1) {
					$calculateWeights = $parts[1];
					break;
				}
			}
		}
		if (isset($calculateWeights)) {
			if (!is_numeric($calculateWeights) or $calculateWeights <= 0) {
				throw new Q_Exception_WrongValue(array(
					'field' => 'weight',
					'range' => 'a positive numeric value'
				), 'weight');
			}
			$rows = Streams_RelatedTo::select('toStreamName, MAX(weight) w')
				->where(@compact('toPublisherId', 'toStreamName', 'type'))
				->groupBy('toStreamName')
				->ignoreCache()
				->fetchAll(PDO::FETCH_ASSOC);
			$maxWeights = array();
			foreach ($rows as $r) {
				$maxWeights[$r['toStreamName']] = $r['w'];
			}
		}
		
		$newRT = array();
		$newRF = array();
		$newRTT = array();
		$newRFT = array();
		$weights2 = array();
		foreach ($$arrayField as $sn) {
			if (isset($relatedToArray[$sn])) {
				continue;
			}

			$category = ($arrayField === 'toStreamName') ? $categories[$sn] : reset($categories);
			$stream = ($arrayField === 'fromStreamName') ? $streams[$sn] : reset($streams);

			if (!empty($options['extra'][$sn])) {
				$extra = $options['extra'][$sn];
				$extra = is_string($extra) ? $extra : Q::json_encode($extra);
			} else {
				$extra = null;
			}

			foreach ($types as $type) {

				$transitions = self::relationTransitionsFor($stream, $category);
				$addedTypes = $transitions['addedTypes'];
				$removedTypes = $transitions['removedTypes'];

				/**
				 * @event Streams/relateTo/$categoryType {before}
				 */
				if (false === Q::event(
					"Streams/relateTo/{$category->type}",
					array(
						'asUserId' => $asUserId,
						'category' => $category,
						'stream' => $stream,
						'extra' => &$extra,
						'type' => $type,
						'addedTypes' => $addedTypes,
						'removedTypes' => $removedTypes
					),
					'before'
				)) {
					continue;
				}

				/**
				 * @event Streams/relateFrom/$streamType {before}
				 */
				if (false === Q::event(
					"Streams/relateFrom/{$stream->type}",
					@compact('asUserId', 'category', 'stream', 'type', 'addedTypes', 'removedTypes'),
					'before'
				)) {
					continue;
				}

				self::recordRelationTransition($stream, $category, $type, 'add');

				$tsn = ($arrayField === 'toStreamName') ? $sn : $toStreamName;

				$key = "$sn\t$type";
				$key2 = "$tsn\t$type";

				$newRT[$key] = $newRF[$key] = @compact(
					'toPublisherId', 'fromPublisherId', 'type'
				);

				if (isset($extra)) {
					$newRT[$key]['extra'] = $extra;
				}

				if ($calculateWeights) {
					if (!isset($weights2[$key2])) {
						$weights2[$key2] = Q::ifset(
							$maxWeights,
							$key2,
							Q::ifset(
								$maxWeights,
								$key,
								Q::ifset($maxWeights, $tsn, Q::ifset($maxWeights, $sn, 0))
							)
						);
					}
					$weights2[$key2] += $calculateWeights;
					$newRT[$key]['weight'] = $weights2[$key2];

				} else if (isset($options['weight'])) {
					$weights2[$key2] = $newRT[$key]['weight'] = $options['weight'];
				}

				foreach (array('toStreamName', 'fromStreamName') as $f) {
					$newRT[$key][$f] = $newRF[$key][$f] =
						($f === $arrayField) ? $sn : $$f;
				}

				if (empty($category)) {
					throw new Q_Exception_MissingRow(array(
						'table' => 'stream',
						'criteria' => Q::json_encode(compact('toPublisherId', 'toStreamName'))
					));
				}

				$newRTT[] = array(
					'toPublisherId' => $category->publisherId,
					'toStreamName' => $category->name,
					'relationType' => $type,
					'fromStreamType' => $stream->type,
					'relationCount' => 1
				);

				$newRFT[] = array(
					'fromPublisherId' => $stream->publisherId,
					'fromStreamName' => $stream->name,
					'relationType' => $type,
					'toStreamType' => $category->type,
					'relationCount' => 1
				);
			}
		}

		// Insert/update all the relatedTo and relatedFrom rows
		Streams_RelatedTo::insertManyAndExecute($newRT);
		Streams_RelatedFrom::insertManyAndExecute($newRF);
		// Insert/update all the corresponding totals
		Streams_RelatedToTotal::insertManyAndExecute($newRTT, array(
			'onDuplicateKeyUpdate' => array(
				'relationCount' => new Db_Expression('relationCount + 1')
			)
		));
		Streams_RelatedFromTotal::insertManyAndExecute($newRFT, array(
			'onDuplicateKeyUpdate' => array(
				'relationCount' => new Db_Expression('relationCount + 1')
			)
		));
		$relatedFrom_messages = array();
		$relatedTo_messages = array();
		foreach ($$arrayField as $sn) {
			if (isset($relatedToArray[$sn])) {
				continue;
			}

			$category = ($arrayField === 'toStreamName') ? $categories[$sn] : reset($categories);
			$stream = ($arrayField === 'fromStreamName') ? $streams[$sn] : reset($streams);

			foreach ($types as $type) {

				$weight = (isset($options['weight']) && is_numeric($options['weight']))
					? $options['weight']
					: null;

				$tsn = ($arrayField === 'toStreamName') ? $sn : $toStreamName;
				$weight = Q::ifset($weights2, $tsn."\t".$type, $weight);

				if (!$stream) {
					continue;
				}

				$fromUri = $stream->uri();
				$fromUrl = $stream->url();
				$fromIcon = $stream->icon;
				$fromTitle = $stream->title;
				$fromType = $stream->type;
				$fromDisplayType = Streams_Stream::displayType($fromType);

				if (!$category) {
					continue;
				}

				$toUri = $category->uri();
				$toUrl = $category->url();
				$toIcon = $category->icon;
				$toTitle = $category->title;
				$toType = $category->type;
				$toDisplayType = Streams_Stream::displayType($toType);

				$relationDisplayType = Streams_Stream::relationDisplayType($type);

				$categoryName = explode('/', $category->name);
				$streamName = explode('/', $stream->name);

				$params = @compact(
					'relatedToArray', 'relatedFromArray', 'asUserId', 'category', 'stream',
					'fromUri', 'fromUrl',
					'fromIcon', 'fromTitle', 'fromType', 'fromDisplayType',
					'toUri', 'toUrl',
					'toIcon', 'toTitle', 'toType', 'toDisplayType',
					'displayType', 'categoryName', 'streamName', 'extra'
				);

				if ($u = Streams_Stream::getConfigField($category->type, 
					array('relatedTo', $type, 'url'),
					Streams_Stream::getConfigField($category->type, array(
						'relatedTo', '*', 'url', null
					))
				)) {
					$fromUrl = Q_Uri::url(Q_Handlebars::renderSource($u, $params));
				}

				if ($u = Streams_Stream::getConfigField($stream->type, 
					array('relatedFrom', $type, 'url'),
					Streams_Stream::getConfigField($stream->type, array(
						'relatedFrom', '*', 'url', null
					))
				)) {
					$toUrl = Q_Uri::url(Q_Handlebars::renderSource($u, $params));
				}

				$params['relationDisplayType'] = $relationDisplayType;

				// Related TO description
				$description = Streams_Stream::getConfigField(
					$category->type,
					array('relatedTo', $type, 'description'),
					Streams_Stream::getConfigField($category->type, array(
						'relatedTo', '*', 'description'
					), "New {{relationDisplayType}} added"),
					false
				);

				$content = Q_Handlebars::renderSource($description, $params);

				$instructions = @compact(
					'fromPublisherId', 'type', 'weight', 'displayType',
					'fromUrl', 'toUrl', 'toTitle', 'relationDisplayType',
					'fromIcon', 'fromTitle', 'fromType', 'fromDisplayType', 'description'
				);

				$instructions['url'] = $instructions['fromUrl'];
				$instructions['fromStreamName'] = $stream->name;

				$relatedTo_messages[$toPublisherId][$category->name][] = array(
					'type' => 'Streams/relatedTo',
					'content' => $content,
					'instructions' => $instructions
				);

				// Related FROM description
				$description = Streams_Stream::getConfigField(
					$stream->type,
					array('relatedFrom', $type, 'description'),
					Streams_Stream::getConfigField($stream->type, array('relatedFrom', '*', 'description'),
						"Added to {{toDisplayType}} as {{relationDisplayType}}"
					)
				);

				$content = Q_Handlebars::renderSource($description, $params);

				$instructions = @compact(
					'toPublisherId', 'type', 'weight', 'displayType',
					'fromUrl', 'toUrl', 'fromUri', 'toUri', 'relationDisplayType',
					'toIcon', 'toTitle', 'toType', 'toDisplayType', 'content', 'description'
				);

				$instructions['url'] = $instructions['toUrl'];
				$instructions['toStreamName'] = $category->name;

				$relatedFrom_messages[$fromPublisherId][$stream->name][] = array(
					'type' => 'Streams/relatedFrom',
					'content' => $content,
					'instructions' => $instructions
				);

				$transitions = self::relationTransitionsFor($stream, $category);
				$addedTypes = $transitions['addedTypes'];
				$removedTypes = $transitions['removedTypes'];

				Q::event(
					"Streams/relateFrom/{$stream->type}",
					@compact('relatedToArray', 'relatedFromArray', 'asUserId', 'category', 'stream', 'extra', 'type', 'addedTypes', 'removedTypes'),
					'after'
				);

				Q::event(
					"Streams/relateTo/{$category->type}",
					@compact('relatedToArray', 'relatedFromArray', 'asUserId', 'category', 'stream', 'type', 'addedTypes', 'removedTypes'),
					'after'
				);

			}
			
			// inherit access from category to related stream
			if (Q::ifset($options, 'inheritAccess', false)) {
				$inheritAccess = ($category and $category->inheritAccess)
					? Q::json_decode($category->inheritAccess)
					: array();

				$newInheritAccess = array($category->publisherId, $category->name);

				if (!in_array($newInheritAccess, $inheritAccess)) {
					$inheritAccess[] = $newInheritAccess;
				}

				$stream->inheritAccess = Q::json_encode($inheritAccess);
				$stream->save();
			}
		}

		if (empty($options['skipMessageTo'])) {
			list($messagesTo, $s) = Streams_Message::postMessages($asUserId, $relatedTo_messages, true);
		}
		if (empty($options['skipMessageFrom'])) {
			list($messagesFrom, $s) = Streams_Message::postMessages($asUserId, $relatedFrom_messages, true);
		}

		return @compact('messagesTo', 'messagesFrom');
	}

	/**
	 * Remove a relation where a member stream is related to a category stream.
	 * Can only remove one relation at a time. Adjusts weights after removal.
	 * @method unrelate
	 * @static
	 * @param {string} $asUserId
	 *  The user who is making unrelate operation on the stream (remove stream from category)
	 * @param {string} $toPublisherId
	 *  The user who has published the category stream
	 * @param {string|array} $toStreamName
	 *  The name of the category stream. Pass an array of strings to unrelate a single stream
	 *  from multiple categories, but in that case make sure fromStreamName is a string.
	 * @param {string|array} $type
	 *  The type of the relation. May be an array.
	 * @param {string} $fromPublisherId
	 *  The user who has publishes the related stream
	 * @param {string|array} $fromStreamName
	 *  The name of the related stream. Pass an array of strings to unrelate multiple streams
	 *  from a single category, but in that case make sure toStreamName is a string.
	 * @param {array} $options=array()
	 *  An array of options that can include:
	 * @param {boolean} [$options.skipAccess=false] If true, skips the access checks and just unrelates the stream from the category
	 * @param {boolean} [$options.skipMessageTo=false] If true, skips posting the Streams/unrelatedTo message to the "to" streams
	 * @param {boolean} [$options.skipMessageFrom=false] If true, skips posting the Streams/unrelatedFrom message to the "from" streams
	 * @param {double} [$options.adjustWeights=0]
	 *  The amount to move the other weights by, to make room for this one.
	 *  The direction of the shift is determined by the sign of this number.
	 *  If it's negative, weights drop down by this amount.
	 *  If it's positive, weights are moved up by this amount.
	 * @return {false|array}
	 *  Returns false if the relation was not removed.
	 *  Otherwise, returns an array of (RelatedTo, RelatedFrom) that was just removed
	 */
	static function unrelate(
		$asUserId,
		$toPublisherId,
		$toStreamName,
		$type,
		$fromPublisherId,
		$fromStreamName,
		$options = array())
	{
		if (empty($type)) {
			return array(array(), array());
		}

		self::getRelations(
			$asUserId,
			$toPublisherId,
			$toStreamName,
			$type,
			$fromPublisherId,
			$fromStreamName,
			$relatedTo,
			$relatedFrom,
			$categories,
			$streams,
			$arrayField,
			$options
		);

		$workspaces = Streams_Workspace::fromRequest($options);
		if ($workspaces) {
			$stacked = Streams_Workspace::stackedPublisherIds($toPublisherId, $workspaces);
			$topPublisherId = $stacked[0];
		} else {
			$topPublisherId = null;
		}

		$types = is_array($type) ? $type : array($type);

		if (!$relatedTo && !$relatedFrom) {
			return false;
		}

		if (empty($options['skipAccess'])) {
			foreach ($categories as $category) {
				if (!$category->testWriteLevel('relations')) {
					throw new Users_Exception_NotAuthorized();
				}
			}
		}

		/**
		 * @event Streams/unrelateTo/$streamType {before}
		 * @param {string} relatedTo
		 * @param {string} relatedFrom
		 * @param {string} asUserId
		 * @return {false} To cancel further processing
		 */
		foreach ($categories as $category) {
			if (Q::event(
					"Streams/unrelateTo/{$category->type}",
					@compact('relatedTo', 'relatedFrom', 'asUserId'),
					'before'
				) === false
			) {
				return false;
			}
		}

		/**
		 * @event Streams/unrelateFrom/$streamType {before}
		 * @param {string} relatedTo
		 * @param {string} relatedFrom
		 * @param {string} asUserId
		 * @return {false} To cancel further processing
		 */
		foreach ($streams as $stream) {
			if (Q::event(
					"Streams/unrelateFrom/{$stream->type}",
					@compact('relatedTo', 'relatedFrom', 'asUserId'),
					'before'
				) === false
			) {
				return false;
			}
		}

		$messagesTo   = array();
		$messagesFrom = array();

		/*
		* remove 'Streams/relation' from $relatedTo.
		* we consider category stream as 'remote' i.e. more error prone.
		*/
		foreach ($types as $type) {

			foreach ($relatedTo as $rt) {
				if ($rt->type !== $type) {
					continue;
				}
				$toPublisherId   = $rt->toPublisherId;
				$toStreamName    = $rt->toStreamName;
				$fromPublisherId = $rt->fromPublisherId;
				$fromStreamName  = $rt->fromStreamName;
				$stream          = $streams[$fromStreamName];
				$weight          = isset($rt->weight) ? $rt->weight : null;

				// If the relation belongs to a lower layer than the top workspace,
				// write a tombstone instead of deleting — the base relation must be preserved
				// so other workspace views can still see it.
				$needsTombstone = $topPublisherId && $rt->toPublisherId !== $topPublisherId;

				if ($needsTombstone) {
					// The tombstone is a relation whose toStream is the workspace's
					// overlay of the base stream; ensure that overlay exists first,
					// or the relate below fails with "Missing stream".
					Streams_Workspace::ensureOverlay(
						$rt->toPublisherId, $topPublisherId, $rt->toStreamName, $asUserId
					);
					Streams::relate(
						$asUserId,
						$topPublisherId, $rt->toStreamName,
						'Streams/-/' . $rt->type,
						$rt->fromPublisherId, $rt->fromStreamName,
						array('skipAccess' => true)
					);
					// Don't actually delete the underlying row
				} else if ($rt && $rt->remove()) {
					if (isset($weight) && !empty($options['adjustWeights'])) {
						$adjustWeights = ($options['adjustWeights'] === true)
							? -1 // backward compatibility
							: floatval($options['adjustWeights']);

						$criteria = @compact('toPublisherId', 'toStreamName', 'type');

						if ($options['adjustWeights'] > 0) {
							$criteria['weight'] = new Db_Range(null, false, false, $weight);
						} else {
							$criteria['weight'] = new Db_Range($weight, false, false, null);
						}

						Streams_RelatedTo::update()
							->set(array(
								'weight' => new Db_Expression("weight + ($adjustWeights)")
							))
							->where($criteria)
							->execute();
					}

					$category = $categories[$toStreamName];
					Streams_RelatedToTotal::update()
						->set(array(
							'relationCount' => new Db_Expression('relationCount - 1')
						))
						->where(array(
							'toPublisherId'  => $category->publisherId,
							'toStreamName'   => $category->name,
							'relationType'   => $type,
							'fromStreamType' => $stream->type,
						))
						->execute();

					if (empty($options['skipMessageTo'])) {
						$messagesTo[$toPublisherId][$toStreamName][] = array(
							'type' => 'Streams/unrelatedTo',
							'content' => "Removed relation from " . $stream->title,
							'instructions' => @compact(
								'fromPublisherId',
								'fromStreamName',
								'type',
								'options',
								'weight'
							)
						);
					}
				}
			}

			foreach ($relatedFrom as $rf) {
				if ($rf->type !== $type) {
					continue;
				}
				$toPublisherId   = $rf->toPublisherId;
				$toStreamName    = $rf->toStreamName;
				$fromPublisherId = $rf->fromPublisherId;
				$fromStreamName  = $rf->fromStreamName;
				$category        = $categories[$toStreamName];
				$stream          = $streams[$fromStreamName];

				// If the relation belongs to a lower layer than the top workspace,
				// write a tombstone instead of deleting — the base relation must be preserved
				// so other workspace views can still see it.
				$needsTombstone = $topPublisherId && $rf->toPublisherId !== $topPublisherId;

				if ($needsTombstone) {
					Streams::relate(
						$asUserId,
						$topPublisherId, $rf->toStreamName,
						'Streams/-/' . $rf->type,
						$rf->fromPublisherId, $rf->fromStreamName,
						array('skipAccess' => true)
					);
					// Don't actually delete the underlying row
				} else if ($rf && $rf->remove()) {
					self::recordRelationTransition($stream, $category, $type, 'remove');

					Streams_RelatedFromTotal::update()
						->set(array(
							'relationCount' => new Db_Expression('relationCount - 1')
						))
						->where(array(
							'fromPublisherId' => $fromPublisherId,
							'fromStreamName'  => $fromStreamName,
							'relationType'    => $type,
							'toStreamType'    => $category->type,
						))
						->execute();

					if (empty($options['skipMessageFrom'])) {
						$messagesFrom[$fromPublisherId][$fromStreamName][] = array(
							'type' => 'Streams/unrelatedFrom',
							'content' => "Removed relation to " . $category->title,
							'instructions' => @compact(
								'toPublisherId',
								'toStreamName',
								'type',
								'options'
							)
						);
					}
				}
			}
		}

		if (empty($options['skipMessageTo']) && $messagesTo) {
			Streams_Message::postMessages($asUserId, $messagesTo, true);
		}
		if (empty($options['skipMessageFrom']) && $messagesFrom) {
			Streams_Message::postMessages($asUserId, $messagesFrom, true);
		}

		/**
		 * @event Streams/unrelateFrom/$streamType {after}
		 * @param {string} relatedTo
		 * @param {string} relatedFrom
		 * @param {string} asUserId
		 */
		foreach ($streams as $stream) {
			Q::event(
				"Streams/unrelateFrom/{$stream->type}",
				@compact('relatedTo', 'relatedFrom', 'asUserId'),
				'after'
			);
		}

		/**
		 * @event Streams/unrelateTo/$categoryType {after}
		 * @param {string} relatedTo
		 * @param {string} relatedFrom
		 * @param {string} asUserId
		 */
		foreach ($categories as $category) {
			Q::event(
				"Streams/unrelateTo/{$category->type}",
				@compact('relatedTo', 'relatedFrom', 'asUserId'),
				'after'
			);
		}

		return array($relatedTo, $relatedFrom);
	}

	/**
	 * Fetch all the streams which are related to, or from, a given stream.
	 * Right now, all the streams that are fetched have to be from the same publisher.
	 * So, if there are relations to streams from other publishers, you have to additionally
	 * go ahead and fetch them yourself. Also consider using relationsOnly and calling publishersAndNames() .
	 * @method related
	 * @static
	 * @param {string} $asUserId
	 *  The user who is fetching
	 * @param {string} $publisherId
	 *  The publisher of the stream
	 * @param {string|array|Db_Range} $streamName
	 *  The name of the stream which is presumably related to/from other streams
	 * @param {mixed} $isCategory=true
	 *  If false, returns the categories that this stream is related to.
	 *  If true, returns all the streams this related to this category.
	 *  If a string, returns all the streams related to this category with names prefixed by this string.
	 * @param {array} $options=array()
	 * @param {boolean|string} [$options.orderBy=false] Defaults to false, which means order by decreasing weight. True means order by increasing weight. Also can pass "random" to order randomly.
	 * @param {integer} [$options.limit] number of records to fetch
	 * @param {integer} [$options.offset] offset to start from
	 * @param {double} [$options.min] the minimum orderBy value (inclusive) to filter by, if any
	 * @param {double} [$options.max] the maximum orderBy value (inclusive) to filter by, if any
	 * @param {string|array|Db_Range} [$options.type] if specified, this filters the type of the relation.
	 *   Can be useful for implementing custom indexes using relations and varying the value of "type".
	 * @param {number|array|Db_Range} [$options.weight] if specified, this filters the weight of the relation.
	 *   Can be useful for implementing custom indexes using relations and varying the weight ranges.
	 *   Only used if $options.isCategory is true.
	 * @param {array} [$options.criteria]
	 *   Optional intersection-based relation criteria.
	 *   Passed verbatim to Streams::relationCriteria().
	 *   Each element is a spec accepted by Streams::relationTypes().
	 * @param {boolean} [$options.dontConstrainRelations=false] If true, do not constrain returned relation rows
	 *   to match the EXISTS criteria filters.
	 * @param {boolean} [$options.constrainFacets=false] If true, filter returned relation rows
	 *   to only the facets matching the EXISTS criteria filters. By default, returns all matching facets.
	 * @param {boolean} [$options.relevance]
	 *   If criteria is passed, set relevance = true to also retrieve the number of matching criteria.
	 *   This usually makes the query around 3x slower, though.
	 * @param {string} [$options.prefix] if specified, this filters by the prefix of the related streams
	 * @param {string} [$options.title] if specified, this filters the titles of the streams with a LIKE condition
	 * @param {array} [$options.where] you can also specify any extra conditions here
	 * @param {array} [$options.fetchOptions] An array of any options to pass to Streams::fetch when fetching streams
	 * @param {array} [$options.relationsOnly] If true, returns only the relations to/from stream, doesn't fetch the other data. Useful if publisher id of relation objects is not the same as provided by publisherId.
	 * @param {array} [$options.streamsOnly] If true, returns only the streams related to/from stream, doesn't return the other data.
	 *    Note that the streams returned by this function are only the ones published by the publisherId.
	 * @param {array} [$options.streamFields] If specified, fetches only the fields listed here for any streams.
	 * @param {callable} [$options.filter] Optional function to call to filter the relations. It should return a filtered array of relations.
	 * @param {array} [$options.dontFilterUsers] Pass true to skip filtering using Users/filter/users event
	 * @param {array} [$options.alsoFilterOwnStreams] If filtering streams using Users/filter/users event, pass true to filter even streams published by category publisher
	 * @param {array} [$options.requireReadLevel="see"] Override this if you want to filter by a different readlevel. This setting is ignored in relationsOnly mode
	 * @param {boolean} [$options.skipAccess=false] If true, skips the access checks and just fetches the relations and related streams
	 * @param {array} [$options.skipFields] Optional array of field names. If specified, skips these fields when fetching streams
	 * @param {array} [$options.skipTypes] Optional array of ($streamName => $relationTypes) to skip when fetching relations.
	 * @param {array} [$options.includeTemplates] Defaults to false. Pass true here to include template streams (whose name ends in a slash) among the related streams.
	 * @param {boolean} [$options.ignoreCache=false] If true, ignore cache during sql requests
	 * @param {boolean} [$options.overrideMaximums=false] Set to true to potentially exceed max limit and offset
	 * @return {array}
	 *  Returns array($relations, $relatedStreams, $stream).
	 *  However, if $streamName wasn't a string or ended in "/"
	 *  then the third parameter is an array of streams.
	 *  Also, if you passed "relationsOnly" or "streamsOnly", then it returns
	 *  the $relations or $relatedStreams array by itself, respectively.
	 */
	static function related(
		$asUserId,
		$publisherId,
		$streamName,
		$isCategory = true,
		$options = array()
	) {
		if (is_string($streamName) and substr($streamName, -1) === '/') {
			$streamName = new Db_Range($streamName, false, false, true);
		}
		$returnMultiple = !is_string($streamName);
		if (is_array($isCategory)) {
			$options = $isCategory;
			$isCategory = true;
		}
		$skipTypes = Q::ifset($options, 'skipTypes', array());
		$skipNames = Q::ifset($options, 'skipNames', array());

		$workspaces = Streams_Workspace::fromRequest($options);
		$workspacePublisherIds = Streams_Workspace::stackedPublisherIds($publisherId, $workspaces);

		$fetchOptions = isset($options['fetchOptions']) ? $options['fetchOptions'] : array();
		if ($workspaces) {
			$fetchOptions['workspaces'] = $workspaces;
		}

		if (empty($options['relationsOnly']) or empty($options['skipAccess'])) {
			// Check access to stream
			$rows = Streams::fetch($asUserId, $publisherId, $streamName, '*', $fetchOptions);
			$streams = array();
			foreach ($rows as $n => $row) {
				if (!$row) continue;
				if (empty($options['skipAccess']) && !$row->testReadLevel('relations')) {
					throw new Users_Exception_NotAuthorized();
				}
				if (!$row->testReadLevel('participants')) {
					$skipTypes[$n][] = 'Streams/participating';
					$skipNames[$n] = array_merge(
						Q::ifset($skipNames, $n, array()), 
						Streams_Stream::getConfigField($row->type, 'participating', array())
					);
				}
				$streams[$n] = $row;
			}
			if (!$streams) {
				if (!empty($options['relationsOnly']) || !empty($options['streamsOnly'])) {
					return array();
				}
				return array(array(), array(), $returnMultiple ? array() : null);
			}
			$stream = reset($streams);
		}

		if ($isCategory) {
			$query = Streams_RelatedTo::select('');
		} else {
			$query = Streams_RelatedFrom::select('');
		}

		$baseAlias = null;
		$relevance = null;

		if (!empty($options['criteria'])) {
			if (!$baseAlias) {
				$query->aliases(array(
					($isCategory
						? Streams_RelatedTo::table()
						: Streams_RelatedFrom::table()
					) => 'r0'
				));
				$baseAlias = 'r0';
			}

			$relevance = !empty($options['relevance']);
			$query = Streams::relationCriteria(
				$query,
				$options['criteria'],
				$isCategory,
				$baseAlias,
				$relevance
			);
		}

		$prefix = $baseAlias ? "$baseAlias." : '';

		if (!empty($options['criteria']) && empty($options['dontConstrainRelations'])) {
			$matchingTypeRange = null;
			$unionWeightRange = null;

			foreach ($options['criteria'] as $spec) {
				$ranges = Streams::relationTypes($spec);

				if (!empty($ranges['type'])) {
					$matchingTypeRange = $matchingTypeRange
						? $matchingTypeRange->union($ranges['type'])
						: $ranges['type'];
				}

				if (!empty($ranges['weight'])) {
					$unionWeightRange = $unionWeightRange
						? $unionWeightRange->union($ranges['weight'])
						: $ranges['weight'];
				}
			}

			if ($unionWeightRange) {
				$query->where(array(
					$prefix . 'weight' => $unionWeightRange
				));
			}

			if (!empty($options['constrainFacets']) && $matchingTypeRange) {
				$query->where(array(
					$prefix . 'type' => $matchingTypeRange
				));
			}
		}

		if ($baseAlias) {
			$fieldNames = array();
			$fns = call_user_func(array($query->className, 'fieldNames'));
			foreach ($fns as $fn) {
				$fieldNames[] = $prefix . $fn;
			}
			if ($relevance) {
				$fieldNames['relevance'] = $relevance;
			}
			$query = $query->select($fieldNames);
		}

		if ($isCategory) {
			$query = $query->where(array(
				$prefix . 'toPublisherId' => $workspacePublisherIds,
				$prefix . 'toStreamName'  => $streamName
			));
			if (!empty($options['criteria'])) {
				if ($relevance) {
					$query->orderBy('relevance', false);
				}
				$query->orderBy($prefix . 'weight', false);
			} else {
				$orderBy = Q::ifset($options, "orderBy", false);
				if (is_bool($orderBy)) {
					$query->orderBy($prefix . 'weight', $orderBy);
				} else if (strtolower($orderBy) === 'random') {
					$query->orderBy('random', null)->ignoreCache();
				} else {
					throw new Q_Exception_WrongValue(array(
						'field' => 'orderBy',
						'range' => 'true, false, or "random"'
					));
				}
			}
		} else {
			$query = $query->where(array(
				$prefix . 'fromPublisherId' => $publisherId,
				$prefix . 'fromStreamName'  => $streamName
			));
			if (!empty($options['criteria'])) {
				$query = $query->orderBy('relevance', false);
			}
		}

		if (isset($options['prefix'])) {
			if (substr($options['prefix'], -1) !== '/') {
				throw new Q_Exception("prefix has to end in a slash", 'prefix');
			}
			$other_field = $isCategory ? 'fromStreamName' : 'toStreamName';
			$query->where(array(
				$prefix . $other_field => new Db_Range($options['prefix'], true, false, true)
			));
		}

		if (!empty($options['title'])) {
			if (!is_string($options['title'])) {
				throw new Q_Exception_WrongType(array(
					'field' => 'filter',
					'type' => 'string'
				));
			}
			$query->where(array(
				$prefix . 'title LIKE ' => $options['title']
			));
		}

		$max_limit = Q_Config::expect('Streams', 'db', 'limits', 'stream');
		$max_offset = (Q_Config::expect('Streams', 'db', 'pages') - 1) * $max_limit - 1;
		$offset = !empty($options['offset']) ? $options['offset'] : 0;
		$limit = !empty($options['limit']) ? $options['limit'] : $max_limit;

		if (empty($options['overrideMaximums'])) {
			if (!is_numeric($offset) or $offset > $max_offset) {
				throw new Q_Exception("Streams::related offset is too large, must be <= $max_offset");
			}
			if (!is_numeric($limit) or $limit > $max_limit) {
				throw new Q_Exception("Streams::related limit is too large, must be <= $max_limit");
			}
		}

		$min = null;
		if (isset($options['min'])) {
			$min = is_numeric($options['min']) ? $options['min'] : strtotime($options['min']);
		}
		$max = null;
		if (isset($options['max'])) {
			$max = is_numeric($options['max']) ? $options['max'] : strtotime($options['max']);
		}
		if (isset($min) or isset($max)) {
			$range = new Db_Range(isset($min) ? $min : null, true, true, isset($max) ? $max : null);
			$query->where(array($prefix . 'weight' => $range));
		}

		if ($limit or $offset) {
			$query->limit($limit, $offset);
		}

		if (isset($options['type'])) {
			$query->where(array($prefix . 'type' => $options['type']));
		}

		if (isset($options['where'])) {
			$query->where($query->prefixFields($options['where'], $prefix));
		}

		$FT   = $isCategory ? 'from' : 'to';
		$col  = $isCategory ? 'fromStreamName' : 'toStreamName';
		$col2 = $isCategory ? 'toStreamName' : 'fromStreamName';
		$col3 = $isCategory ? 'fromPublisherId' : 'toPublisherId';

		if (Q::ifset($options, "ignoreCache", false)) {
			$query->ignoreCache();
		}

		$relations = $query->fetchDbRows();

		// Workspace overlay: for each (otherStreamName, baseType) tuple, keep only the
		// highest-priority relation (lowest index in $workspacePublisherIds).
		// Tombstone rows (type prefixed with "Streams/-/") suppress the relation entirely.
		// replace the entire overlay merge block with:
		if (count($workspacePublisherIds) > 1) {
			$priorityMap = array_flip($workspacePublisherIds);
			$seen = array();
			$filtered = array();
			$self = $relations;
			usort($self, function($a, $b) use ($priorityMap) {
				$pa = isset($priorityMap[$a->toPublisherId])
					? $priorityMap[$a->toPublisherId]
					: PHP_INT_MAX;
				$pb = isset($priorityMap[$b->toPublisherId])
					? $priorityMap[$b->toPublisherId]
					: PHP_INT_MAX;
				return $pa - $pb;
			});
			foreach ($self as $r) {
				$otherName = $isCategory ? $r->fromStreamName : $r->toStreamName;
				$isTombstone = (strpos($r->type, 'Streams/-/') === 0);
				$baseType = $isTombstone
					? substr($r->type, strlen('Streams/-/'))
					: $r->type;
				$key = $otherName . "\t" . $baseType;
				if (isset($seen[$key])) {
					continue; // already resolved at a higher priority level
				}
				$seen[$key] = true;
				if (!$isTombstone) {
					$filtered[] = $r;
				}
				// tombstone at this level: mark seen, suppress everything below
				// a relation at a higher level would have already set $seen[$key]
				// and added itself to $filtered before we get to a lower tombstone,
				// so higher-level relations correctly override lower-level tombstones
			}
			$relations = $filtered;
		}

		foreach ($relations as $k => $v) {
			if (empty($options['includeTemplates'])) {
				$name = $v->$col;
				if (is_string($name) && substr($name, -1) === '/') {
					unset($relations[$k]);
					continue;
				}
			}
			if ((!empty($skipTypes[$v->$col2]) && in_array($v->type, $skipTypes[$v->$col2]))
			or (!empty($skipNames[$v->$col2]) && in_array($v->$col, $skipNames[$v->$col2]))) {
				unset($relations[$k]);
			}
		}

		if (empty($relations)) {
			if (!empty($options['relationsOnly']) || !empty($options['streamsOnly'])) {
				return array();
			}
			return array(array(), array(), $returnMultiple ? $streams : $stream);
		}

		if (!empty($options['filter'])) {
			$relations = call_user_func($options['filter'], $relations);
		}

		if (empty($options['dontFilterUsers'])) {
			$userIds = array();
			foreach ($relations as $r) {
				$userIds[] = $r->$col3;
			}
			$userIdsUniq = array_unique($userIds);
			$from = 'Streams::related';

			$userIds = Q::event('Users/filter/users', compact(
				'from',
				'asUserId', 'publisherId', 'streamName', 'isCategory', 'options'
			), 'after', false, $userIdsUniq, $handlersCalled);

			if (empty($options['alsoFilterOwnStreams']) && !in_array($publisherId, $userIds)) {
				array_unshift($userIds, $publisherId);
			}
			if ($handlersCalled) {
				$temp = array();
				foreach ($userIds as $userId) {
					foreach ($relations as $k => $r) {
						if ($r->$col3 == $userId) {
							$temp[$k] = $r;
						}
					}
				}
				$relations = $temp;
			}
		}

		if (!empty($options['relationsOnly'])) {
			return $relations;
		}

		$fields = '*';
		if (isset($options['skipFields'])) {
			$skip_fields = is_array($options['skipFields'])
				? $options['skipFields']
				: explode(',', $options['skipFields']);
			$fields = implode(',', array_diff(Streams_Stream::fieldNames(), $skip_fields));
		} else if (isset($options['streamFields'])) {
			$fields = is_string($options['streamFields'])
				? $options['streamFields']
				: implode(',', $options['streamFields']);
		}

		$FTP = $FT . 'PublisherId';
		$FSN = $FT . 'StreamName';
		$names = array();
		foreach ($relations as $r) {
			if ($r->$FTP === $publisherId) {
				$names[] = $r->$FSN;
			}
		}

		$relatedStreams = Streams::fetch(
			$asUserId, $publisherId, $names, $fields, $fetchOptions
		);

		// Drop related streams the user cannot even see, and their relations.
		// Only reachable when the streams have already been fetched — the
		// relationsOnly path returns above, so nothing is fetched merely to
		// test it and this costs no extra query. That is the whole reason it
		// can be on by default.
		$level = array_key_exists('requireReadLevel', $options)
			? $options['requireReadLevel']
			: 'see';
		if ($level) {
			foreach ($relatedStreams as $k => $rs) {
				if ($rs and $rs->testReadLevel($level)) {
					continue;
				}
				unset($relatedStreams[$k]);
				foreach ($relations as $rk => $r) {
					if ($r->$FSN === $k) {
						unset($relations[$rk]);
					}
				}
			}
			// Callers that index by position would trip over the gaps.
			$relations = array_values($relations);
		}

		foreach ($relatedStreams as $name => $s) {
			if (!$s) continue;

			$s->set(
				'relationTypes',
				isset($facetMap[$name])
					? array_values(array_unique($facetMap[$name]['types']))
					: array()
			);

			$s->set(
				'weights',
				isset($facetMap[$name])
					? $facetMap[$name]['weights']
					: array()
			);
		}

		if (!empty($options['streamsOnly'])) {
			return $relatedStreams;
		}

		return array(
			$relations,
			$relatedStreams,
			$returnMultiple ? $streams : $stream
		);
	}

	/**
	 * Build Db_Range objects for relation type existence, value filtering,
	 * and optional weight ranges.
	 *
	 * This method converts a declarative specification into SQL-friendly
	 * Db_Range objects. Open-ended ranges are fully supported.
	 *
	 * Semantics per entry in `$spec`:
	 *
	 * 1) Exact type existence
	 *    'foo' => true
	 *    Requires at least one relation whose type starts with 'foo'.
	 *
	 * 2) Type range (open-ended allowed)
	 *    'foo' => array($from, $includeMin, $includeMax, $to)
	 *    - $from or $to may be null to indicate no bound.
	 *    - Values are compared against the suffix after '='.
	 *
	 * 3) Type filter (IN semantics)
	 *    'foo' => array(
	 *        'filter' => array('a', 'b', 'c')
	 *    )
	 *    Matches foo=a OR foo=b OR foo=c.
	 *
	 * 4) Type range + filter
	 *    'foo' => array(
	 *        $from, $includeMin, $includeMax, $to,
	 *        'filter' => array('a', 'b')
	 *    )
	 *
	 * 5) Weight range (optional, open-ended allowed)
	 *    'foo' => array(
	 *        'weight' => array($wFrom, $wIncludeMin, $wIncludeMax, $wTo)
	 *    )
	 *
	 * In ALL cases, the presence of key 'foo' means:
	 *   -> at least one relation of type 'foo' MUST exist.
	 *
	 * @method relationTypes
	 * @static
	 * @param {array} spec
	 * @param {number} [maxLen=64]
	 * @return {array}
	 *   Keys:
	 *   - {Db_Range|null} type
	 *   - {Db_Range|null} weight
	 */
	static function relationTypes(array $spec, $maxLen = 64)
	{
		$typeRange = null;
		$weightRange = null;

		foreach ($spec as $type => $args) {

			// Case 1: exact existence
			if ($args === true) {
				$r = new Db_Range($type, true, false, true);
				$typeRange = $typeRange ? $typeRange->union($r) : $r;
				continue;
			}

			if (!is_array($args)) {
				throw new Exception("Invalid relationTypes spec for '$type'");
			}

			$hasTypeRange =
				array_key_exists(0, $args) &&
				array_key_exists(1, $args) &&
				array_key_exists(2, $args) &&
				array_key_exists(3, $args);

			// If key exists but no explicit range → require existence
			if (!$hasTypeRange) {
				$r = new Db_Range($type, true, false, true);
				$typeRange = $typeRange ? $typeRange->union($r) : $r;
			}

			// Explicit type range (OPEN ENDED SUPPORTED)
			if ($hasTypeRange) {
				list($from, $includeMin, $includeMax, $to) = $args;

				$fromVal = null;
				$toVal   = null;

				if ($from !== null) {
					$fromVal = is_numeric($from)
						? Db::decimalToString($from)
						: substr(trim((string)$from), 0, $maxLen);

					if ($fromVal === '') {
						throw new Exception("Empty relation type value for '$type'");
					}
				}

				if ($to !== null && !is_bool($to)) {
					$toVal = is_numeric($to)
						? Db::decimalToString($to)
						: substr(trim((string)$to), 0, $maxLen);

					if ($toVal === '') {
						throw new Exception("Empty relation type value for '$type'");
					}
				}

				$prefix    = $type . '=';
				$prefixEnd = $type . chr(ord('=') + 1);

				// Intersect user range with attribute namespace
				$min = $prefix;
				$max = $prefixEnd;

				if ($fromVal !== null) {
					$candidate = $prefix . $fromVal;
					if ($candidate > $min) {
						$min = $candidate;
					}
				}

				if ($toVal !== null) {
					$candidate = $prefix . $toVal;
					if ($candidate < $max) {
						$max = $candidate;
					}
				}

				$r = new Db_Range(
					$min,
					$includeMin,
					$includeMax,
					$max
				);

				$typeRange = $typeRange ? $typeRange->union($r) : $r;
			}


			// Filter (IN semantics)
			if (isset($args['filter'])) {
				if (!is_array($args['filter'])) {
					throw new Exception("Invalid filter spec for '$type'");
				}

				foreach ($args['filter'] as $v) {
					if ($v === null) continue;

					$v = is_numeric($v)
						? Db::decimalToString($v)
						: substr(trim((string)$v), 0, $maxLen);

					if ($v === '') continue;

					$r = new Db_Range($type . '=' . $v, true, false, true);
					$typeRange = $typeRange ? $typeRange->union($r) : $r;
				}
			}

			// Weight range (open-ended allowed)
			if (isset($args['weight'])) {
				$w = $args['weight'];
				if (!is_array($w) || count($w) !== 4) {
					throw new Exception("Invalid weight spec for '$type'");
				}

				$wr = new Db_Range($w[0], $w[1], $w[2], $w[3]);
				$weightRange = $weightRange ? $weightRange->union($wr) : $wr;
			}
		}

		return array(
			'type'   => $typeRange,
			'weight' => $weightRange
		);
	}

	/**
	 * Apply intersection-based relation criteria using correlated EXISTS subqueries.
	 * Optionally computes a per-stream relevance score.
	 *
	 * @method relationCriteria
	 * @static
	 * @param {Db_Query} $query
	 * @param {array} $criteriaSpecs
	 * @param {boolean} $isCategory
	 * @param {string} $baseAlias
	 * @param {boolean} $withRelevance
	 * @return {Db_Query}
	 */
	static function relationCriteria(
		$query,
		array $criteriaSpecs,
		$isCategory,
		$baseAlias,
		&$withRelevance = false
	) {
		if (empty($criteriaSpecs)) {
			return $query;
		}

		$table = $isCategory
			? Streams_RelatedTo::table()
			: Streams_RelatedFrom::table();

		$anchor = $isCategory
			? array('toPublisherId', 'toStreamName', 'fromPublisherId', 'fromStreamName')
			: array('fromPublisherId', 'fromStreamName', 'toPublisherId', 'toStreamName');

		$relevanceExprs = array();

		foreach ($criteriaSpecs as $spec) {

			if (!is_array($spec)) {
				continue;
			}

			$ranges = Streams::relationTypes($spec);
			if (empty($ranges['type']) && empty($ranges['weight'])) {
				continue;
			}

			$where = array();
			foreach ($anchor as $field) {
				$where[$field] = new Db_Expression("$baseAlias.$field");
			}

			if (!empty($ranges['type'])) {
				$where['type'] = $ranges['type'];
			}
			if (!empty($ranges['weight'])) {
				$where['weight'] = $ranges['weight'];
			}

			$sub = Streams_Stream::db()->select('1', $table)
				->where($where)
				->limit(1);

			$query->where(new Db_Expression("EXISTS (", $sub, ")"));

			if ($withRelevance) {
				$relevanceExprs[] = new Db_Expression(
					'CASE WHEN EXISTS (', $sub->copy(), ') THEN 1 ELSE 0 END'
				);
			}
		}

		if ($withRelevance && $relevanceExprs) {
			$args = [];
			foreach ($relevanceExprs as $i => $expr) {
				if ($i > 0) {
					$args[] = '+';
				}
				$args[] = $expr;
			}

			$ref = new ReflectionClass('Db_Expression');
			$withRelevance = $ref->newInstanceArgs($args);
		}

		return $query;
	}

	/**
	 * Check if the maximum number of relations of a given type has been exceeded,
	 * if the "Streams/maxRelations" attribute has been set.
	 * @method checkAvailableRelations
	 * @param {string} $asUserId The id of the user on whose behalf the stream requested
	 * @param {string} $publisherId The publisher of the stream
	 * @param {string} $streamName The name of the stream
	 * @param {string} $relationType The type of the relation
	 * @param {array} [$options=array()]
	 * @param {string|boolean} [$options.requireReadLevel='see'] Related streams
	 *   the user cannot read at this level are dropped, along with the
	 *   relations pointing at them. 'see' by default, because below that a
	 *   stream has no icon and no title, so a listing entry has nothing to
	 *   render. Raise it to 'content' when the caller needs more than a name.
	 *   Pass false to return everything. Ignored under relationsOnly, where
	 *   nothing is fetched to test.
	 * @param {boolean} [$options.postMessage=true] Whether to post messages Streams/relation/available, Streams/relation/unavailable
	 * @param {boolean} [$options.throwIfUnavailable=false] If true and relation unavailbale, throws exception
	 * @param {boolean} [$options.singleRelation=false] If true, check that user already related stream to category. If yes throws exception.
	 * @return {boolean} if available or not
	 */
	static function checkAvailableRelations ($asUserId, $publisherId, $streamName, $relationType, $options=array()) {
		$stream = Streams_Stream::fetch($asUserId, $publisherId, $streamName, '*', array(
			'skipAccess' => true
		));
		$maxRelations = Q::ifset($stream->getAttribute("Streams/maxRelations"), $relationType, null);
		if (!is_numeric($maxRelations)) {
			return true;
		}

		$postMessage = Q::ifset($options, "postMessage", true);
		$throwIfUnavailable = Q::ifset($options, "throwIfUnavailable", false);
		$singleRelation = Q::ifset($options, "singleRelation", false);
		$texts = Q_Text::get("Streams/content");
		$exceededText = Q::ifset($texts, "types", $relationType, "MaxRelationsExceeded", "Max relations exceeded");

		$currentRelations = (int)Streams_RelatedTo::select("COUNT(1)")->where(array(
			"toPublisherId" => $publisherId,
			"toStreamName" => $streamName,
			"type" => $relationType
		))->execute()->fetchColumn(0);

		$available = $maxRelations - $currentRelations;
		if ($available > 0) {
			if ($postMessage) {
				Streams_Message::post($stream->publisherId, $stream->publisherId, $stream->name, array(
					'type' => 'Streams/relation/available',
					'instructions' => array("available" => $available)
				));
			}

			if ($singleRelation) {
				$selfRelations = (int)Streams_RelatedTo::select("COUNT(1)")->where(array(
					"toPublisherId" => $publisherId,
					"toStreamName" => $streamName,
					"type" => $relationType,
					"fromPublisherId" => $asUserId
				))->execute()->fetchColumn(0);
				if ($selfRelations) {
					if ($throwIfUnavailable) {
						throw new Q_Exception(Q::interpolate($exceededText, @compact("maxRelations")));
					}
					return false;
				}
			}

			return true;
		} else {
			if ($postMessage) {
				Streams_Message::post($stream->publisherId, $stream->publisherId, $stream->name, array(
					'type' => 'Streams/relation/unavailable'
				));
			}

			if ($throwIfUnavailable) {
				throw new Q_Exception(Q::interpolate($exceededText, @compact("maxRelations")));
			}

			return false;
		}
	}
	
	/**
	 * Inserts multiple relations and/or updates the weight on multiple relations.
	 * Doesn't adjust weights of other relations, unlike the updateRelation() method.
	 *
	 * Supports two modes per entry in $typeWeightArray:
	 *
	 *   LITERAL MODE  — value is numeric.
	 *     Inserts-or-overwrites relations on the Cartesian product of the
	 *     to/from arrays. Each combination gets the literal weight.
	 *     Identical to the pre-patch behavior of updateRelations.
	 *
	 *   SHIFT MODE    — value is a string of form "+N" or "-N".
	 *     Updates existing relations matching the to/from arrays as
	 *     IN-list filters (NOT Cartesian product) by adding N (signed) to
	 *     each matched row's weight via a single SQL UPDATE. Only existing
	 *     relations are affected; no new rows are created.
	 *     Optional $options['minWeight'] / $options['maxWeight'] further
	 *     restrict which existing weights get shifted (useful for
	 *     line-number bulk-shift after a code edit, where you only want
	 *     to shift relations whose weight is at or after the edit point).
	 *
	 * @method updateRelations
	 * @param {string} $asUserId
	 *  The id of the user on whose behalf the app will be updating the relation
	 * @param {string|array} $toPublisherId
	 *  The publisher(s) of the stream on the 'to' end of the relation.
	 *  In shift mode, used as IN-list filter against existing rows.
	 * @param {string|array} $toStreamName
	 *  The name(s) of the stream on the 'to' end of the relation.
	 *  In shift mode, used as IN-list filter against existing rows.
	 * @param {string|array} $fromPublisherId
	 *  The publisher(s) of the stream on the 'from' end.
	 *  In shift mode, used as IN-list filter against existing rows.
	 * @param {string|array} $fromStreamName
	 *  The name(s) of the stream on the 'from' end.
	 *  In shift mode, used as IN-list filter against existing rows.
	 * @param {array} $typeWeightArray
	 *  Array of $type => $weight pairs.
	 *  $weight may be:
	 *    - numeric (literal mode: insert-or-overwrite)
	 *    - string "+N" or "-N" (shift mode: SQL update on existing rows)
	 * @param {array} $options=array()
	 * @param {boolean} [$options.skipAccess=false] Skip access checks
	 * @param {boolean} [$options.skipMessageTo=false] Skip Streams/updatedRelateTo message
	 * @param {string|array} [$options.extra] Literal mode only — extra field on inserted rows
	 * @param {number} [$options.minWeight] Shift mode only — minimum existing weight (inclusive)
	 * @param {number} [$options.maxWeight] Shift mode only — maximum existing weight (exclusive)
	 * @return {array|boolean}
	 *  Returns false if a before-hook canceled the operation.
	 *  Otherwise returns array of Streams_Message objects keyed by toStreamName
	 *  (one per to-stream that received an updatedRelateTo message), or
	 *  empty array if skipMessageTo was set.
	 */
	static function updateRelations(
		$asUserId,
		$toPublisherId,
		$toStreamName,
		$fromPublisherId,
		$fromStreamName,
		$typeWeightArray,
		$options = array()
	) {
		if (empty($typeWeightArray) || !is_array($typeWeightArray)) {
			return array();
		}

		// In a workspace, every weight change is a single override row (no
		// shift-everyone). Delegate each entry to updateRelation's workspace
		// path; "+N"/"-N" shift deltas have no base to apply against, so skip them.
		if (!empty($options['workspaces']) || Q_Request::special('Streams.workspaces', null)) {
			$workspaces = Streams_Workspace::fromRequest($options);
			if ($workspaces) {
				$stacked = Streams_Workspace::stackedPublisherIds($toPublisherId, $workspaces);
				if ($stacked[0] !== $toPublisherId) {
					$results = array();
					foreach ($typeWeightArray as $type => $weight) {
						if (!is_numeric($weight)) { continue; }
						$results[$type] = self::updateRelation(
							$asUserId, $toPublisherId, $toStreamName, $type,
							$fromPublisherId, $fromStreamName, (float)$weight,
							0, $options
						);
					}
					return $results;
				}
			}
		}

		// Split typeWeightArray into literal and shift entries.
		$literalEntries = array();
		$shiftEntries   = array(); // type => signed delta (float)
		foreach ($typeWeightArray as $type => $weight) {
			if (is_string($weight)
				&& strlen($weight) > 1
				&& ($weight[0] === '+' || $weight[0] === '-')
				&& is_numeric(substr($weight, 1))) {
				$shiftEntries[$type] = (float)$weight; // +30 → 30.0, -5 → -5.0
			} else if (is_numeric($weight)) {
				$literalEntries[$type] = $weight;
			} else {
				throw new Q_Exception_WrongValue(array(
					'field' => "weight for type $type",
					'range' => 'numeric (literal mode) or string of form +N or -N (shift mode)'
				));
			}
		}
 
		$toPublisherIds   = is_array($toPublisherId)   ? $toPublisherId   : array($toPublisherId);
		$toStreamNames    = is_array($toStreamName)    ? $toStreamName    : array($toStreamName);
		$fromPublisherIds = is_array($fromPublisherId) ? $fromPublisherId : array($fromPublisherId);
		$fromStreamNames  = is_array($fromStreamName)  ? $fromStreamName  : array($fromStreamName);
 
		// Fetch the category stream (first to-stream) for hook context.
		// Tolerant: if it doesn't exist, $category stays null (some shift
		// callers may target streams that no longer exist).
		$category = null;
		try {
			$firstToPub  = is_array($toPublisherId) ? reset($toPublisherIds) : $toPublisherId;
			$firstToName = is_array($toStreamName)  ? reset($toStreamNames)  : $toStreamName;
			if ($firstToPub && $firstToName) {
				$category = Streams_Stream::fetch(
					$asUserId, $firstToPub, $firstToName, '*', $options
				);
			}
		} catch (Exception $e) {
			$category = null;
		}
 
		$messagesPosted = array();
 
		// =================================================================
		// SHIFT MODE — issue one SQL UPDATE per type
		// =================================================================
		if (!empty($shiftEntries)) {
			$minW = isset($options['minWeight']) ? $options['minWeight'] : null;
			$maxW = isset($options['maxWeight']) ? $options['maxWeight'] : null;
 
			foreach ($shiftEntries as $type => $delta) {
				if ($delta == 0) continue; // no-op
 
				// Fire before-hook ONCE for the bulk shift, with shift
				// parameters. Hook handlers that need per-row context
				// won't get it; that's intentional — shifts are bulk.
				$hookFields = array(
					'asUserId'         => $asUserId,
					'toPublisherId'    => $toPublisherId,
					'toStreamName'     => $toStreamName,
					'fromPublisherId'  => $fromPublisherId,
					'fromStreamName'   => $fromStreamName,
					'type'             => $type,
					'shiftDelta'       => $delta,
					'minWeight'        => $minW,
					'maxWeight'        => $maxW,
					'mode'             => 'shift',
				);
				if (Q::event(
					"Streams/updateRelation/$type",
					$hookFields,
					'before'
				) === false) {
					return false;
				}
 
				// Build the WHERE criteria. Db handles arrays as IN-list.
				$criteria = array(
					'toPublisherId'   => $toPublisherIds,
					'toStreamName'    => $toStreamNames,
					'type'            => $type,
					'fromPublisherId' => $fromPublisherIds,
					'fromStreamName'  => $fromStreamNames,
				);
 
				if ($minW !== null || $maxW !== null) {
					if ($minW !== null && $maxW !== null) {
						$criteria['weight'] = new Db_Range($minW, true, false, $maxW);
					} else if ($minW !== null) {
						// minW inclusive, no upper bound
						$criteria['weight'] = new Db_Expression(
							">= " . (float)$minW
						);
					} else {
						// maxW exclusive, no lower bound
						$criteria['weight'] = new Db_Expression(
							"< " . (float)$maxW
						);
					}
				}
 
				// Build the SET expression: weight + delta or weight - |delta|.
				$sign = ($delta >= 0) ? '+' : '-';
				$abs  = abs($delta);
				$setExpr = new Db_Expression("weight $sign $abs");
 
				Streams_RelatedTo::update()
					->set(array('weight' => $setExpr))
					->where($criteria)
					->execute();
 
				// Mirror onto the from-side index.
				try {
					Streams_RelatedFrom::update()
						->set(array('weight' => $setExpr))
						->where($criteria)
						->execute();
				} catch (Exception $e) {
					// If RelatedFrom mirroring fails, log but don't abort.
					// The to-side is the source of truth for queries.
				}
 
				// Fire after-hook with the same bulk parameters.
				Q::event(
					"Streams/updateRelation/$type",
					$hookFields,
					'after'
				);
			}
 
			// One Streams/updatedRelateTo message per to-stream summarizing
			// the shift (skipMessageTo bypasses this).
			if (empty($options['skipMessageTo'])) {
				foreach ($toPublisherIds as $tpub) {
					foreach ($toStreamNames as $tname) {
						try {
							$msg = Streams_Message::post(
								$asUserId, $tpub, $tname,
								array(
									'type' => 'Streams/updatedRelateTo',
									'instructions' => array(
										'mode'             => 'shift',
										'shifts'           => $shiftEntries,
										'minWeight'        => $minW,
										'maxWeight'        => $maxW,
										'fromPublisherIds' => $fromPublisherIds,
										'fromStreamNames'  => $fromStreamNames,
										'asUserId'         => $asUserId,
									)
								),
								true
							);
							$messagesPosted["$tpub/$tname"] = $msg;
						} catch (Exception $e) {
							// Continue — message-post failures don't roll back.
						}
					}
				}
			}
		}
 
		// =================================================================
		// LITERAL MODE — preserve original Cartesian-product insert-or-overwrite
		// =================================================================
		if (!empty($literalEntries)) {
			$rowsToInsert = array();
			$messages = array();
 
			foreach ($toPublisherIds as $tpub) {
				foreach ($toStreamNames as $tname) {
					foreach ($fromPublisherIds as $fpub) {
						foreach ($fromStreamNames as $fname) {
							$baseFields = array(
								'toPublisherId'   => $tpub,
								'toStreamName'    => $tname,
								'fromPublisherId' => $fpub,
								'fromStreamName'  => $fname,
							);
							foreach ($literalEntries as $type => $weight) {
								$fields = $baseFields;
								$fields['type']   = $type;
								$fields['weight'] = $weight;
 
								if (Q::event(
									"Streams/updateRelation/$type",
									array_merge($fields, array(
										'asUserId' => $asUserId,
										'mode'     => 'literal',
									)),
									'before'
								) === false) {
									return false;
								}
 
								$rowsToInsert[] = $fields;
 
								$previousWeight = null;
								$adjustWeightsBy = 0;
								$messages[$tpub][$tname][] = array(
									'type' => 'Streams/updatedRelateTo',
									'instructions' => array(
										'fromPublisherId'  => $fpub,
										'fromStreamName'   => $fname,
										'type'             => $type,
										'weight'           => $weight,
										'previousWeight'   => $previousWeight,
										'adjustWeightsBy'  => $adjustWeightsBy,
										'asUserId'         => $asUserId,
										'mode'             => 'literal',
									),
								);
							}
						}
					}
				}
			}
 
			if (!empty($rowsToInsert)) {
				Streams_RelatedTo::insertManyAndExecute($rowsToInsert, array(
					'onDuplicateKeyUpdate' => array(
						'weight' => new Db_Expression('VALUES(weight)')
					)
				));
 
				// Mirror to from-side index.
				try {
					Streams_RelatedFrom::insertManyAndExecute($rowsToInsert, array(
						'onDuplicateKeyUpdate' => array(
							'weight' => new Db_Expression('VALUES(weight)')
						)
					));
				} catch (Exception $e) {
					// Mirroring failure is non-fatal.
				}
			}
 
			if (empty($options['skipMessageTo']) && !empty($messages)) {
				foreach ($messages as $tpub => $byName) {
					foreach ($byName as $tname => $msgList) {
						// Post one bulk message per to-stream summarizing
						// all the literal updates targeting it.
						try {
							$msg = Streams_Message::post(
								$asUserId, $tpub, $tname,
								array(
									'type' => 'Streams/updatedRelateTo',
									'instructions' => array(
										'mode'     => 'literal',
										'updates'  => $msgList,
										'asUserId' => $asUserId,
									)
								),
								true
							);
							$messagesPosted["$tpub/$tname"] = $msg;
						} catch (Exception $e) {
							// Continue.
						}
					}
				}
			}
 
			// Fire one after-hook per literal type with category context
			// (preserving original behavior of firing on category type).
			if ($category) {
				foreach ($literalEntries as $type => $weight) {
					Q::event(
						"Streams/updateRelation/{$category->type}",
						array(
							'asUserId'        => $asUserId,
							'type'            => $type,
							'weight'          => $weight,
							'previousWeight'  => null,
							'adjustWeightsBy' => 0,
							'mode'            => 'literal',
						),
						'after'
					);
				}
			}
		}
 
		return $messagesPosted;
	}
	
	/**
	 * Updates the weight on a relation, possibly adjusting weights of other relations
	 * @method updateRelation
	 * @param {string} $asUserId
	 *  The id of the user on whose behalf the app will be updating the relation
	 * @param {string} $toPublisherId
	 *  The publisher of the stream on the 'to' end of the relation
	 * @param {string} $toStreamName
	 *  The name of the stream on the 'to' end of the relation
	 * @param {string} $type
	 *  The type of the relation
	 * @param {string} $fromPublisherId
	 *  The publisher of the stream on the 'from' end of the relation
	 * @param {string} $fromStreamName
	 *  The name of the stream on the 'from' end of the relation
	 * @param {double} $weight
	 *  The new weight
	 * @param {double} [$adjustWeights=1]
	 *  The amount to move the other weights by, to make room for this one.
	 *  This should be a positive number - the direction of the shift is determined automatically.
	 *  Or, set to 0 to prevent moving the other weights.
	 * @param {array} $options=array()
	 * @param {boolean} [$options.skipAccess=false] If true, skips the access checks and just updates the relation
	 * @param {boolean} [$options.skipMessageTo=false] If true, skips posting the Streams/updatedRelateTo message to the "to" streams
	 * @param {string|array} [$options.extra] Any info to save in the "extra" field.
	 * @return {array|boolean}
	 *  Returns false if the operation was canceled by a hook
	 *  Otherwise returns array with key "to" and value of type Streams_Message
	 */
	static function updateRelation(
		$asUserId,
		$toPublisherId,
		$toStreamName,
		$type,
		$fromPublisherId,
		$fromStreamName,
		$weight,
		$adjustWeights = 1,
		$options = array())
	{
		// Workspace-scoped reorder: write a single override row carrying the new
		// weight and leave siblings and the base untouched. adjustWeights (the
		// shift-everyone path) is intentionally NOT applied in a workspace --
		// the caller passes a fractional target weight (midpoint of the new
		// neighbours) instead, so only this one relation moves.
		if (!empty($options['workspaces']) || Q_Request::special('Streams.workspaces', null)) {
			$workspaces = Streams_Workspace::fromRequest($options);
			if ($workspaces) {
				$stacked = Streams_Workspace::stackedPublisherIds($toPublisherId, $workspaces);
				$topPublisherId = $stacked[0];
				if ($topPublisherId !== $toPublisherId) {
					// The override row's toStream must exist under the workspace
					// publisher, so ensure the parent overlay first.
					Streams_Workspace::ensureOverlay(
						$toPublisherId, $topPublisherId, $toStreamName, $asUserId
					);
					$rt = new Streams_RelatedTo();
					$rt->toPublisherId   = $topPublisherId;
					$rt->toStreamName    = $toStreamName;
					$rt->type            = $type;
					$rt->fromPublisherId = $fromPublisherId;
					$rt->fromStreamName  = $fromStreamName;
					$existing = $rt->retrieve();
					if ($existing) {
						$rt = is_array($existing) ? reset($existing) : $existing;
					}
					$rt->weight = $weight;
					$rt->save();
					return array('messagesTo' => array(), 'messagesFrom' => array());
				}
			}
		}

		self::getRelations(
			$asUserId,
			$toPublisherId,
			$toStreamName,
			$type,
			$fromPublisherId,
			$fromStreamName,
			$relatedTo,
			$relatedFrom,
			$categories,
			$streams,
			$arrayField,
			$options);

		$relatedTo = reset($relatedTo);
		$relatedFrom = reset($relatedFrom);
		$category = reset($categories);
		$stream = reset($streams);

		if (!$relatedTo) {
			$names = is_array($toStreamName) ? '['.implode(', ', $toStreamName).']' : $toStreamName;
			throw new Q_Exception_MissingRow(
				array('table' => 'relatedTo', 'criteria' => "with $toPublisherId, $names, $type, $fromPublisherId, $fromStreamName"),
				array('publisherId', 'name', 'type', 'toPublisherId', 'to_name')
			);			
		}
//		if (!$relatedFrom->retrieve()) {
//			throw new Q_Exception_MissingRow(
//				array('table' => 'relatedFrom', 'criteria' => 'those fields'),
//				array('publisherId', 'name', 'type', 'fromPublisherId', 'from_name')
//			);
//		}
		
		if (empty($options['skipAccess'])) {
			if (!$category->testWriteLevel('relations')) {
				throw new Users_Exception_NotAuthorized();
			}
		}
		
		if (!empty($options['extra'])) {
			$extra = $options['extra'];
			$relatedTo->extra = is_string($extra) ? $extra : Q::json_encode($extra);
		}
		
		/**
		 * @event Streams/updateRelation/$streamType {before}
		 * @param {string} relatedTo
		 * @param {string} relatedFrom
		 * @param {string} asUserId
		 * @param {double} weight
		 * @param {double} previousWeight
		 */
		$previousWeight = $relatedTo->weight;
		if (empty($adjustWeights)) {
			$adjustWeights = 0;
		}
		if (!is_numeric($adjustWeights) or $adjustWeights < 0) {
			throw new Q_Exception_WrongType(array(
				'fields' => 'adjustWeights',
				'type' => 'a non-negative number'
			));
		}
		$adjustWeightsBy = $weight < $previousWeight ? $adjustWeights : -$adjustWeights;
		if (Q::event(
			"Streams/updateRelation/{$stream->type}",
			@compact(
				'relatedTo', 'relatedFrom', 'type', 'weight', 
				'previousWeight', 'adjustWeightsBy', 'asUserId', 'extra'
			), 
			'before') === false
		) {
			return false;
		}

		$newWeight = null;
		if (is_numeric($weight)) {
			$newWeight = $weight;
		} else if (is_string($weight)) {
			if (Q::startsWith($weight, 'weight+')) {
				$newWeight = $previousWeight + doubleval(substr($weight, 7));
			} else if (Q::startsWith($weight, 'weight-')) {
				$newWeight = $previousWeight - doubleval(substr($weight, 7));
			}
		}
		if (!isset($newWeight)) {
			throw new Q_Exception_WrongValue(array(
				'field' => 'weight', 
				'range' => 'numeric or string of type +1.5 or -1.8'
			));
		}
		
		if ($adjustWeights
		and $newWeight !== $previousWeight) {
			$criteria = array(
				'toPublisherId' => $toPublisherId,
				'toStreamName' => $toStreamName,
				'type' => $type,
				'weight' => $newWeight < $previousWeight
					? new Db_Range($newWeight, true, false, $previousWeight)
					: new Db_Range($previousWeight, false, true, $newWeight)
			);
			Streams_RelatedTo::update()->set(array(
				'weight' => new Db_Expression("weight + " . $adjustWeightsBy)
			))->where($criteria)->execute();
		}
		
		$relatedTo->weight = $newWeight;
		$relatedTo->save();
		
		if (empty($options['skipMessageTo'])) {
			// Send Streams/updatedRelateTo message to the category stream
			// node server will be notified by Streams_Message::post
			$message = Streams_Message::post($asUserId, $toPublisherId, $toStreamName, array(
				'type' => 'Streams/updatedRelateTo',
				'instructions' => @compact(
					'fromPublisherId', 'fromStreamName', 'type', 'weight', 'previousWeight', 'adjustWeightsBy', 'asUserId'
				)
			), true);
		}
		
		/**
		 * @event Streams/updateRelation/$categoryType {after}
		 * @param {string} relatedTo
		 * @param {string} relatedFrom
		 * @param {string} asUserId
		 * @param {double} weight
		 * @param {double} previousWeight
		 */
		Q::event(
			"Streams/updateRelation/{$category->type}",
			@compact(
				'relatedTo', 'relatedFrom', 'type', 'weight', 
				'previousWeight', 'adjustWeightsBy', 'asUserId', 'extra'
			),
			'after'
		);
		
		return $message;
	}
	
	/**
	 * If the user is not participating in the stream yet, 
	 * inserts a participant record and posts a "Streams/joined" or "Streams/visited" type message
	 * to the stream, depending on whether the user is already participating in the stream.
	 * Otherwise updates the participant record's timestamp and other things.
	 * Also relates every stream joined to streams named under the config field
	 * "Streams"/"types"/$streamType/"participating"
	 * @method join
	 * @static
	 * @param {string} $asUserId The id of the user that is joining. Pass null here to use the logged-in user's id.
	 * @param {string} $publisherId The id of the user publishing all the streams
	 * @param {array} $streams An array of Streams_Stream objects or stream names
	 * @param {array} [$options=array()] An associative array of options.
	 * @param {boolean} [$options.subscribed] If true, the user is set as subscribed
	 * @param {boolean} [$options.posted] If true, the user has posted a message in the stream
	 * @param {array} [$options.extra] Any extra information to tree-merge for the participants
	 * @param {boolean} [$options.noVisit] If user is already participating, don't post a "Streams/visited" message
	 * @param {boolean} [$options.skipAccess] If true, skip access check for whether user can join
	 * @param {boolean} [$options.skipRelationMessages=true] if true, skip posting messages on the stream about being
	 *  related to the Streams/participating streams of the joining user with id asUserId's
	 * @return {array} Returns an array of (streamName => Streams_Participant) pairs.
	 *  The newly inserted rows will have wasInserted() return true.
	 */
	static function join(
		$asUserId,
		$publisherId, 
		$streams,
		$options = array())
	{
		if (empty($streams)) {
			return array();
		}
		$streams2 = self::_getStreams($asUserId, $publisherId, $streams);
		$streamNames = array();
		foreach ($streams2 as $s) {
			$streamNames[] = $s->name;
		}
		if (empty($options['skipAccess'])) {
			self::_accessExceptions($streams2, $streamNames, 'join');
		}
		$participants = Streams_Participant::select()
		->where(array(
			'publisherId' => $publisherId,
			'streamName' => $streamNames,
			'userId' => $asUserId
		))->ignoreCache()->fetchDbRows(null, null, 'streamName');

		/**
		 * @event Streams/join {before}
		 * @param {string} asUserId
		 * @param {string} publisherId
		 * @param {array} streams
		 * @param {array} streamNames
		 * @param {array} participants
		 * @param {array} options
		 */
		if (false === Q::event('Streams/join', compact(
			'asUserId', 'publisherId', 'streams', 'streamNames', 'participants', 'options'
		), 'before')) {
			return array();
		}

		$streamNamesMissing = array();
		$streamNamesUpdate = array();
		$messages = array();
		$results = array();
		$state = 'participating';
		$updateCounts = array();

		// this fields will modified in streams_participant table row
		$changedFields = @compact('state');
		foreach ($streamNames as $sn) {
			if (!isset($participants[$sn])) {
				$updateCounts[''][] = $sn;
				$streamNamesMissing[] = $sn;
				continue;
			}
			$stream = $streams2[$sn];
			$participant = &$participants[$sn];
			if (isset($options['subscribed'])) {
				$changedFields['subscribed'] = $participant->subscribed = 'yes';
			}
			if (isset($options['posted'])) {
				$changedFields['posted'] = $participant->posted = 'yes';
			}
			if (!empty($options['extra'])) {
				$extra = Q::json_decode($participant->extra, true);
				$tree = new Q_Tree($extra);
				$tree->merge($options['extra']);
				$participant->extra = Q::json_encode((object)$tree->getAll());
				$participant->save();
			}
			$streamNamesUpdate[] = $sn;
			$type = ($participant->state === 'participating') ? 'visit' : 'join';
			// NOTE: post message of type Streams/joined or Streams/visited
			$messageType = "Streams/$type" . 'ed';
			$prevState = $participant->state;
			$participant->state = $state;
			$updateCounts[$prevState][] = $sn;
			if (empty($options['noVisit']) or $type !== 'visit') {
				// Send a message to Node
				Q_Utils::sendToNode(array(
					"Q/method" => "Streams/Stream/$type",
					"participant" => Q::json_encode($participant->toArray()),
					"stream" => Q::json_encode($stream->toArray()),
					"prevState" => $prevState
				));
				// Stream messages to post
				$messages[$publisherId][$sn] = array(
					'type' => $messageType,
					'instructions' => array(
						'prevState' => $prevState,
						'extra' => isset($participant->extra) ? $participant->extra : array()
					)
				);
			}
			$results['participants'][$sn] = $participant;
		}
		if ($streamNamesUpdate) {
			Streams_Participant::update()
				->set($changedFields)
				->where(array(
					'publisherId' => $publisherId,
					'streamName' => $streamNamesUpdate,
					'userId' => $asUserId
				))->execute();
		}
		self::_updateCounts($publisherId, $updateCounts, $state);
		if ($streamNamesMissing) {
			$rows = array();
			foreach ($streamNamesMissing as $sn) {
				$stream = $streams2[$sn];
				$extra = isset($options['extra'])
					? $options['extra']
					: '';
				if (is_array($extra)) {
					$extra = Q::json_encode($extra);
				}
				$results['participants'][$sn] = $rows[$sn] = new Streams_Participant(array(
					'publisherId' => $publisherId,
					'streamName' => $sn,
					'userId' => $asUserId,
					'streamType' => $stream->type,
					'state' => 'participating',
					'subscribed' => !empty($options['subscribed']) ? 'yes' : 'no',
					'posted' => !empty($options['posted']) ? 'yes' : 'no',
					'extra' => $extra
				));
			}
			Streams_Participant::insertManyAndExecute($rows);
			foreach ($streamNamesMissing as $sn) {
				$stream = $streams2[$sn];
				$participant = $rows[$sn];
				// Send a message to Node
				Q_Utils::sendToNode(array(
					"Q/method" => "Streams/Stream/join",
					"participant" => Q::json_encode($participant->fields),
					"stream" => Q::json_encode($stream->toArray()),
					"prevState" => null
				));
				// Stream messages to post
				$messages[$publisherId][$sn] = array(
					'type' => 'Streams/joined',
					'instructions' => array(
						'prevState' => null,
						'extra' => isset($participant->extra) ? $participant->extra : array()
					)
				);
			}
		}
		Streams_Message::postMessages($asUserId, $messages, true);
		// Relate to participating streams
		$relateStreams = array();
		foreach ($results['participants'] as $sn => $p) {
			$participatingNames = Streams_Stream::getConfigField(
				$p->streamType, array('participating'), array()
			);
			foreach ($participatingNames as $pn) {
				$relateStreams[$pn][$p->streamType][] = $sn;
			}
		}
		foreach ($relateStreams as $pn => $streamTypes) {
			foreach ($streamTypes as $streamType => $streamNames) {
				if (!Streams_Stream::fetch($asUserId, $asUserId, $pn, '*', array(
					'skipAccess' => true
				))) {
					Streams::create(
						$asUserId, $asUserId, 'Streams/participating',
						array('name' => $pn),
						array('skipAccess' => true)
					);
				}
				$extraArray = array();
				foreach ($streamNames as $sn) {
					$extraArray[$sn] = $results['participants'][$sn]->extra;
				}
				Streams::relate(
					$asUserId, $asUserId, $pn,
					$streamType, $publisherId, $streamNames,
					array(
						'skipMessageFrom' => Q::ifset($options, 'skipRelationMessages', true),
						'skipAccess' => true,
						'weight' => time(),
						'extra' => $extraArray
					)
				);
			}
		}
		/**
		 * @event Streams/join {after}
		 * @param {string} asUserId
		 * @param {string} publisherId
		 * @param {array} streams
		 * @param {array} streamNames
		 * @param {array} participants
		 * @param {array} options
		 */
		Q::event('Streams/join', compact(
			'asUserId', 'publisherId', 'streams', 'streamNames', 'participants', 'options'
		), 'after');
		return $results;
	}
	
	/**
	 * If the user is participating in (some of) the streams, sets state of participant row
	 * as "left" and posts a "Streams/left" type message to the streams.
	 * Also unrelates every stream left to streams named under the config field
	 * "Streams"/"types"/$streamType/"participating"
	 * @method leave
	 * @static
	 * @param {string} $asUserId The id of the user that is joining. Pass null here to use the logged-in user's id.
	 * @param {string} $publisherId The id of the user publishing all the streams
	 * @param {array} $streams An array of Streams_Stream objects or stream names
	 * @param {array} [$options=array()] An associative array of options.
	 * @param {array} [$options.extra] Any extra information to tree-merge for the participants
	 * @param {boolean} [$options.skipAccess] If true, skip access check for whether user can join
	 * @param {boolean} [$options.skipRelationMessages=true] if true, skip posting messages on the stream about being unrelated to the joining asUserId's Streams/participating streams.
	 * @return {array} Returns an array of (streamName => Streams_Participant) pairs
	 */
	static function leave(
		$asUserId,
		$publisherId, 
		$streams,
		$options = array())
	{
		$streams2 = self::_getStreams($asUserId, $publisherId, $streams);
		$streamNames = array();
		foreach ($streams2 as $s) {
			$streamNames[] = $s->name;
		}
		if (empty($options['skipAccess'])) {
			self::_accessExceptions($streams2, $streamNames, 'join');
		}
		$participants = Streams_Participant::select()
		->where(array(
			'publisherId' => $publisherId,
			'streamName' => $streamNames,
			'userId' => $asUserId
		))->ignoreCache()->fetchDbRows(null, null, 'streamName');

		/**
		 * @event Streams/leave {before}
		 * @param {string} asUserId
		 * @param {string} publisherId
		 * @param {array} streams
		 * @param {array} streamNames
		 * @param {array} participants
		 * @param {array} options
		 */
		if (false === Q::event('Streams/leave', compact(
			'asUserId', 'publisherId', 'streams', 'streamNames', 'participants', 'options'
		), 'before')) {
			return array();
		}

		$streamNamesUpdate = array();
		$streamNamesMissing = array();
		$updateCounts = array();
		$state = 'left';
		foreach ($streamNames as $sn) {
			if (!isset($participants[$sn])) {
				$updateCounts[''][] = $sn;
				$streamNamesMissing[] = $sn;
				continue;
			}
			$p = &$participants[$sn];
			if ($p->state === $state) {
				continue;
			}
			if (!isset($participants[$sn])) {
				$streamNamesMissing[] = $sn;
				continue;
			}
			if (isset($options['extra'])) {
				$extra = Q::json_decode($p->extra, true);
				$tree = new Q_Tree($extra);
				$tree->merge($options['extra']);
				$extra = $p->extra = Q::json_encode((object)$tree->getAll());
			}
			$streamNamesUpdate[] = $sn;
			$updateCounts[$p->state][] = $sn;
			$p->set('prevState', $p->state);
			$p->state = $state;
		}
		if ($streamNamesUpdate) {
			$updateFields = array(
				"state" => $state,
				"subscribed" => "no"
			);
			if (isset($extra)) {
				$updateFields['extra'] = $extra;
			}
			Streams_Participant::update()
				->set($updateFields)
				->where(array(
					'publisherId' => $publisherId,
					'streamName' => $streamNamesUpdate,
					'userId' => $asUserId
				))->execute();
		}
		self::_updateCounts($publisherId, $updateCounts, $state);
		if ($streamNamesMissing) {
			$rows = array();
			foreach ($streamNamesMissing as $sn) {
				$stream = $streams2[$sn];
				$participants[$sn] = $rows[$sn] = new Streams_Participant(array(
					'publisherId' => $publisherId,
					'streamName' => $sn,
					'userId' => $asUserId,
					'streamType' => $stream->type,
					'state' => $state,
					'subscribed' => !empty($options['subscribed']) ? 'yes' : 'no',
					'posted' => !empty($options['posted']) ? 'yes' : 'no',
					'extra' => !empty($options['extra']) ? $options['extra'] : ''
				));
			}
			Streams_Participant::insertManyAndExecute($rows);
		}
		$messages = empty($streamNames) ? null : array();
		foreach ($streamNames as $sn) {
			$stream = $streams2[$sn];
			$participant = Q::ifset($participants, $sn, null);
			$prevState = $participant ? $participant->get('prevState', null) : null;
			// Send a message to Node
			Q_Utils::sendToNode(array(
				"Q/method" => "Streams/Stream/leave",
				"participant" => Q::json_encode($participant->toArray()),
				"stream" => Q::json_encode($stream->toArray()),
				"prevState" => $prevState
			));
			// Stream messages to post
			$messages[$publisherId][$sn] = array(
				'type' => 'Streams/left',
				'instructions' => array(
					'prevState' => $prevState,
					'extra' => isset($participant->extra) ? $participant->extra : array()
				)
			);
		}
		Streams_Message::postMessages($asUserId, $messages, true);
		// Unrelate to participating streams
		$unrelateStreams = array();
		foreach ($participants as $sn => $p) {
			$participatingNames = Streams_Stream::getConfigField(
				$p->streamType, array('participating'), array()
			);
			foreach ($participatingNames as $pn) {
				$unrelateStreams[$pn][$p->streamType][] = $sn;
			}
		}
		foreach ($unrelateStreams as $pn => $streamTypes) {
			foreach ($streamTypes as $streamType => $streamNames) {
				if (!Streams_Stream::fetch($asUserId, $asUserId, $pn)) {
					Streams::create($asUserId, $asUserId, null, array('name' => $pn));
				}
				Streams::unrelate(
					$asUserId, $asUserId, $pn,
					$streamType, $publisherId, $streamNames,
					array(
						'skipMessageFrom' => Q::ifset($options, 'skipRelationMessages', true),
						'skipAccess' => true,
						'adjustWeights' => 0
					)
				);
			}
		}
		/**
		 * @event Streams/leave {after}
		 * @param {string} asUserId
		 * @param {string} publisherId
		 * @param {array} streams
		 * @param {array} streamNames
		 * @param {array} participants
		 * @param {array} options
		 */
		Q::event('Streams/leave', compact(
			'asUserId', 'publisherId', 'streams', 'streamNames', 'participants', 'options'
		), 'after');
		return $participants;
	}

	/**
	 * Subscribe to one or more streams, to start receiving notifications.
	 * Posts "Streams/subscribe" message to the streams.
	 * Also posts "Streams/subscribed" messages to user's "Streams/participating" stream.
	 *	If options are not given check the subscription templates:
	 *	1. generic publisher id and generic user
	 *	2. exact publisher id and generic user
	 *	3. generic publisher id and exact user
	 *	default is to subscribe to ALL messages.
	 *	If options are supplied - skip templates and use options.
	 * Using subscribe if subscription is already active will modify existing
	 * subscription - change type(s) or modify notifications
	 * @method subscribe
	 * @static
	 * @param {string} $asUserId The id of the user that is joining and subscribing. Pass null here to use the logged-in user's id.
	 * @param {string} $publisherId The id of the user publishing all the streams
	 * @param {array} $streams An array of Streams_Stream objects or stream names
	 * @param {array} [$options=array()] Options for the subscribe() and join() methods
	 * @param {array} [$options.filter] optional array with two keys
	 * @param {array} [$options.filter.types] array of message types, if this is empty then subscribes to all types
	 * @param {array} [$options.filter.notifications=0] limit number of notifications, 0 means no limit
	 * @param {datetime} [$options.untilTime=null] optionally custom time limit, if subscriptions
	 * @param {array} [$options.rule=array()] optionally set custom rule for subscriptions
	 * @param {array} [$options.rule.deliver=array('to'=>'default')] under "to" key,
	 *   named the field under Streams/rules/deliver config, which will contain the names of destinations,
	 *   which can include "email", "mobile", "email+pending", "mobile+pending"
	 * @param {datetime} [$options.rule.readyTime] time from which user is ready to receive notifications again
	 * @param {array} [$options.rule.filter] optionally set a filter for the rules to add
	 * @param {boolean} [$options.skipRules=false] if true, do not attempt to create rules for new subscriptions
	 * @param {boolean} [$options.skipAccess=false] if true, skip access check for whether user can join and subscribe
	 * @param {boolean} [$options.skipMessage=false] if true, skip posting the "Streams/subscribed" message to the stream
	 * @return {array} An array of Streams_Participant rows from the database.
	 */
	static function subscribe(
		$asUserId, 
		$publisherId, 
		$streams, 
		$options = array())
	{
		if (empty($streams)) {
			return array();
		}
		$streams2 = self::_getStreams($asUserId, $publisherId, $streams);
		$streamNames = array();
		foreach ($streams2 as $s) {
			$streamNames[] = $s->name;
		}
		if (empty($options['skipAccess'])) {
			self::_accessExceptions($streams2, $streamNames, 'join');
		}
		$o = array_merge($options, array(
			'subscribed' => true,
			'noVisit' => true
		));
		$participants = Streams::join($asUserId, $publisherId, $streams2, $o);
		$participants = Q::ifset($participants, "participants", array());
		$shouldUpdate = false;
		if (isset($options['filter'])) {
			$filter = Q::json_encode($options['filter']);
			$shouldUpdate = true;
		}
		$db = Streams_Subscription::db();
		if (isset($options['untilTime'])) {
			$untilTime = $db->toDateTime($options['untilTime']);
			$shouldUpdate = true;
		}
		if (isset($options['rule'])) {
			$rule = $options['rule']; // we aren't updating rules like this though
		}
		$subscriptions = Streams_Subscription::select('*', 'a')
		->where(array(
			'a.publisherId' => $publisherId,
			'a.streamName' => $streamNames,
			'a.ofUserId' => $asUserId
		))->join(Streams_Stream::table(true, 'b'), array(
			'a.publisherId' => 'b.publisherId',
			'a.streamName' => 'b.name'
		))->fetchDbRows(null, '', 'streamName');
		$messages = array();
		$streamNamesMissing = array();
		$streamNamesUpdate = array();
		foreach ($streamNames as $sn) {
			$messages[$publisherId][$sn] = array('type' => 'Streams/subscribed');
			if (empty($subscriptions[$sn])) {
				$streamNamesMissing[] = $sn;
				continue;
			}
			if ($shouldUpdate) {
				$streamNamesUpdate[] = $sn;
			}
		}
		if ($streamNamesUpdate) {
			Streams_Subscription::update()
			->set(@compact('filter', 'untilTime'))
			->where(array(
				'publisherId' => $publisherId,
				'streamName' => $streamNamesUpdate,
				'ofUserId' => $asUserId
			))->execute();
		}
		$rules = array();
		$userStreamsTree = Streams::userStreamsTree();
		if ($streamNamesMissing) {
			$types = array();
			$rows = Streams_Stream::select(array('name', 'type'))->where(array(
				'publisherId' => $publisherId,
				'name' => $streamNamesMissing
			))->fetchAll(PDO::FETCH_ASSOC);
			$streamTypes = array();
			foreach ($rows as $row) {
				$streamTypes[] = $row['type'];
			}
			$templateType = null; // get only one template per streamType
			$templateRows = Streams_Stream::getStreamsTemplates($publisherId, $streamTypes, 'Streams_Subscription', $templateType, array(
				'ofUserId' => array('', $asUserId)
			));
			foreach ($rows as $row) {
				$name = $row['name'];
				$type = $row['type'];
				if ($o = $userStreamsTree->get($name, "subscribe", array())) {
					if (isset($o['filter'])) {
						$filter = Q::json_encode($o['filter']);
					}
					if (isset($o['untilTime'])) {
						$untilTime = $db->toDateTime($o['untilTime']);
					}
					if (isset($o['rule'])) {
						$rule = $o['rule'];
					}
				}
				if (!isset($filter) or !isset($untilTime)) {
					$template = Q::ifset($templateRows, $type.'/', null);
				}
				if (!isset($filter)) {
					$filter = Q::json_encode($template
						? Q::json_decode($template->filter)
						: Streams_Stream::getConfigField($type, array(
							'subscriptions', 'filter'
						), null)
					);
				}
				if (!isset($untilTime)) {
					$untilTime = ($template and $template->duration > 0)
						? new Db_Expression("CURRENT_TIMESTAMP + INTERVAL ".$template->duration." SECOND")
						: null;
				}
				if (!isset($rule)) {
					$rule = null;
				}
				$types[$type][] = array($name, $filter, $untilTime, $rule);
			}
			// prepare subscriptions and rules to be batch-inserted
			$subscriptionRows = array();
			$ruleRows = array();
			foreach ($types as $type => $infos) {
				foreach ($infos as $info) {
					list($name, $filter, $untilTime, $rule) = $info;
					$subscriptions[$name] = $subscriptionRows[] = new Streams_Subscription(array(
						'publisherId' => $publisherId,
						'streamName' => $name,
						'ofUserId' => $asUserId,
						'untilTime' => $untilTime,
						'filter' => $filter
					));
					if (!empty($options['skipRules'])) {
						continue;
					}

					// insert up to one rule per subscription
					if (isset($rule)) {
						if (isset($rule['readyTime'])) {
							$rule['readyTime'] = $db->toDateTime($rule['readyTime']);
						}
						if (isset($rule['filter']) and is_array($rule['filter'])) {
							$rule['filter'] = Q::json_encode($rule['filter']);
						}
						if (isset($rule['deliver']) and is_array($rule['deliver'])) {
							$rule['deliver'] = Q::json_encode($rule['deliver']);
						}
					}
					if (!isset($rule)) {
						// the following statement uses cache, so it happens once per type
						$templates = Streams_SubscriptionRule::select()
							->where(array(
								'ofUserId' => array('', $asUserId),
								'publisherId' => array('', $publisherId),
								'streamName' => $type.'/',
								'ordinal' => 1
							))->fetchAll(PDO::FETCH_ASSOC);
						foreach ($templates as $t) {
							if (!$rule
							or ($rule['userId'] == '' and $t['userId'] !== '')
							or ($rule['publisherId'] == '' and $t['publisherId'] !== '')) {
								$rule = $t;
							}
						}
					}
					if (!isset($rule)) {
						$rule = array(
							'deliver' => '{"to": "default"}',
							'filter' => '{"types": [], "labels": []}'
						);
					}
					if ($rule) {
						$rule['ofUserId'] = $asUserId;
						$rule['publisherId'] = $publisherId;
						if (empty($rule['readyTime'])) {
							$rule['readyTime'] = new Db_Expression("CURRENT_TIMESTAMP");
						}
						$row = $rule;
						$row['streamName'] = $name;
						$row['ordinal'] = 1;
						if (!isset($row['filter'])) {
							$row['filter'] = '';
						}
						$rules[$name] = $ruleRows[] = $row;
						$messages[$publisherId][$name]['instructions'] = Q::json_encode(array(
							'rule' => $row
						));
					}
				}
			}
			Streams_Subscription::insertManyAndExecute($subscriptionRows);
			Streams_SubscriptionRule::insertManyAndExecute($ruleRows);
		}

		$streams5 = Q::take($streams2, $streamNames);
		Q_Utils::sendToNode(array(
			"Q/method" => "Streams/Stream/subscribe",
			"subscriptions" => Q::json_encode($subscriptions),
			"streams" => Q::json_encode($streams5),
			"rules" => Q::json_encode($rules)
		));
		if (empty($options['skipMessage'])) {
			Streams_Message::postMessages($asUserId, $messages, true);
		}

		$referredAction = 'Streams/subscribe';
		foreach ($streams5 as $s) {
			Users_Referred::handleReferral($asUserId, $s->publisherId, $referredAction, $s->type);
		}
		
		return $participants;
	}
	
	/**
	 * Unsubscribe from one or more streams, to stop receiving notifications.
	 * Posts "Streams/unsubscribe" message to the streams.
	 * Also posts "Streams/unsubscribed" messages to user's "Streams/participating" stream.
	 * Does not change the actual subscription, but only the participant row.
	 * (When subscribing again, the existing subscription will be used.)
	 * @method unsubscribe
	 * @static
	 * @param {string} $asUserId The id of the user that is joining. Pass null here to use the logged-in user's id.
	 * @param {string} $publisherId The id of the user publishing all the streams
	 * @param {array} $streams An array of Streams_Stream objects or stream names
	 * @param {array} [$options=array()]
	 * @param {boolean} [$options.leave=false] set to true to also leave the streams
	 * @param {boolean} [$options.skipAccess=false] if true, skip access check for whether user can join and subscribe
	 * @param {boolean} [$options.skipMessage=false] if true, skip posting the "Streams/unsubscribe" message to the stream
	 * @return {array} Returns an array of Streams_Participant rows, if any were in the database.
	 */
	static function unsubscribe(
		$asUserId, 
		$publisherId, 
		$streams, 
		$options = array())
	{
		$streams2 = self::_getStreams($asUserId, $publisherId, $streams);
		$streamNames = array();
		foreach ($streams2 as $s) {
			$streamNames[] = $s->name;
		}
		if (empty($options['skipAccess'])) {
			self::_accessExceptions($streams2, $streamNames, 'join');
		}
		$skipAccess = Q::ifset($options, 'skipAccess', false);
		if (empty($options['leave'])) {
			$criteria = array(
				'publisherId' => $publisherId,
				'streamName' => $streamNames,
				'userId' => $asUserId
			);
			Streams_Participant::update()
				->set(array('subscribed' => 'no'))
				->where($criteria)->execute();
			$participants = Streams_Participant::select()
				->where($criteria)
				->fetchDbRows();
		} else {
			$participants = Streams::leave(
				$asUserId, $publisherId, $streams2, @compact('skipAccess')
			);
		}
		$messages = array();
		foreach ($streamNames as $sn) {
			$stream = $streams2[$sn];
			if ($participant = Q::ifset($participants, $sn, null)) {
				if ($participant instanceof Streams_Participant) {
					$participant = $participant->toArray();
				}
			}
			// Send a message to Node
			Q_Utils::sendToNode(array(
				"Q/method" => "Streams/Stream/unsubscribe",
				"participant" => Q::json_encode($participant),
				"stream" => Q::json_encode($stream->toArray())
			));
			// Stream messages to post
			$messages[$publisherId][$sn] = array('type' => 'Streams/unsubscribe');
		}
		if (empty($options['skipMessage'])) {
			Streams_Message::postMessages($asUserId, $messages, true);
		}
		return $participants;
	}

	private static function _getStreams(&$asUserId, $publisherId, $streams)
	{
		if (!isset($asUserId)) {
			$asUserId = Users::loggedInUser(true)->id;
		} else if ($asUserId instanceof Users_User) {
			$asUserId = $asUserId->id;
		}
		Users::fetch($asUserId, true);
		$names = array();
		$streams2 = array();
		foreach ($streams as $s) {
			if (is_string($s)) {
				$names[] = $s;
			} else if ($s instanceof Streams_Stream) {
				$streams2[$s->name] = $s;
			} else if (isset($s)) {
				throw new Q_Exception_WrongType(array(
					'field' => 'stream',
					'type' => 'Streams_Stream or string'
				));
			}
		}
		$rows = Streams::fetch($asUserId, $publisherId, $names, array('refetch' => true));
		$result = array_merge($streams2, $rows);
		foreach ($result as $k => $v) {
			if (!isset($v)) {
				unset($result[$k]);
			}
		}
		return $result;
	}
	
	
	/**
	 * Gets the streams related by relation of type "Streams/participating"
	 * to the given category stream. Typically, these relations are added and removed
	 * when the user joins or leaves the related streams, which is done automatically
	 * by the Streams plugin with the streams named in under the config field
	 * "Streams"/"types"/$streamType/"participating", which is an array of stream names.
	 * @method participating
	 * @static
	 * @param {string|array|Db_Range} [$options.type]
	 *  Filter the type(s) of the streams to return, that the user is participating in.
	 * @param {array} [$options=array()] options you can pass to Streams::relate() method
	 * @param {string} [$options.publisherId=Users::loggedInUser(true)->id] the publisher of the category stream
	 * @param {string} [$options.categoryName='Streams/participating'] the name of the category stream
	 * @param {string} [$options.asUserId=Users::loggedInUser(true)->id] the user to fetch as
	 * @return {array}
	 *  Returns array($relations, $relatedStreams, $stream).
	 *  However, if $streamName wasn't a string or ended in "/"
	 *  then the third parameter is an array of streams.
	 *  Also, if $options['streamsOnly'] or $options['relationsOnly'] is set,
	 *  then returns only $relatedStreams or $relations.
	 */
	static function participating(
		$type = null,
		$options = array())
	{
		if (isset($type)) {
			$options['type'] = $type;
		}
		$streamName = isset($options['categoryName'])
			? $options['categoryName']
			: 'Streams/participating';
		$publisherId = isset($options['publisherId'])
			? $options['publisherId']
			: Users::loggedInUser(true)->id;
		$asUserId = isset($options['asUserId'])
			? $options['asUserId']
			: $publisherId;
		return Streams::related($asUserId, $publisherId, $streamName, true, $options);
	}

	private static function _accessExceptions($streams2, $streamNames, $writeLevel)
	{
		foreach ($streamNames as $sn) {
			$stream = $streams2[$sn];
			if (!$stream->testWriteLevel($writeLevel)) {
				if (!$stream->testReadLevel('see')) {
					throw new Streams_Exception_NoSuchStream();
				}
				throw new Users_Exception_NotAuthorized();
			}
		}
	}
	
	private static function _updateCounts($publisherId, $updateCounts, $state)
	{
		foreach ($updateCounts as $prevState => $names) {
			if ($prevState === $state) {
				continue;
			}
			$newStateField = $state.'Count';
			$updates = array(
				$newStateField => new Db_Expression("$newStateField + 1")
			);
			if ($prevState) {
				$prevStateField = $prevState.'Count';
				$updates[$prevStateField] = new Db_Expression("$prevStateField - 1");
			}
			Streams_Stream::update()
				->set($updates)
				->where(array(
					'publisherId' => $publisherId,
					'name' => $names
				))->execute();
		}
	}
	
	/**
	 * Invites a user (or a future user) to a stream .
	 * @method invite
	 * @static
	 * @param {string} $publisherId The id of the stream publisher
	 * @param {string} $streamName The name of the stream the user will be invited to
	 * @param {array} $who Array that can contain the following keys:
	 * @param {string|array} [$who.userId] user id or an array of user ids
	 * @param {string} [$who.platform] platform for which xids are passed
	 * @param {string} [$who.appId] id of platform app for which xids are passed
	 * @param {string|array} [$who.xid] platform xid or array of xids
	 * @param {string|array} [$who.label]  label or an array of labels, or tab-delimited string
	 * @param {string|array} [$who.identifier] identifier such as an email or mobile number, or an array of identifiers, or tab-delimited string
	 * @param {integer} [$who.newFutureUsers] the number of new Users_User objects to create via Users::futureUser in order to invite them to this stream. This typically is used in conjunction with passing the "html" option to this function.
	 * @param {boolean} [$who.token=false] pass true here to save a Streams_Invite row
	 *  with empty userId, which is accessed whenever someone makes a request with the
	 *  "Q.Streams.token" querystring parameter containing the token.
	 *  This Streams_Invite is exported under "invite" key of the returned data.
	 *  See the Streams/before/Q_objects.php hook for more information.
	 *  You can also pass an array with two keys here, named "token" and "Q.sig"
	 *  which were generated by Streams_invite_response_suggestion handler.
	 * @param {string} [$_REQUEST.token.suggestion] Suggestion generated by Streams/invite "suggestion"
	 * @param {string} [$_REQUEST.token.Q.sig] Signature generated by Streams/invite "suggestion"
	 * @param {array} [$options=array()]
	 *  @param {string|array} [$options.addLabel] label or an array of ($label => array($title, $icon)) for adding publisher's contacts
	 *  @param {string|array} [$options.addMyLabel] label or an array of ($label => array($title, $icon)) for adding asUserId's contacts
	 *  @param {string|integer} [$options.readLevel] the read level to grant those who are invited
	 *  @param {string|integer} [$options.writeLevel] the write level to grant those who are invited
	 *  @param {string|integer} [$options.adminLevel] the admin level to grant those who are invited
	 *  @param {array} [$options.permissions] array of additional permissions to grant
	 *  @param {timestamp} [$_REQUEST.expires] you can pass a timestamp that takes place in the future
	 *	@param {string} [$options.displayName] the display name to use to represent the inviting user
	 *	@param {array} [$options.assign] optionally use this to assign fields to the invited user
	 *  @param {string} [$options.assign.firstName] the first name to assign to the invited user
	 *  @param {string} [$options.assign.lastName] the last name to assign to the invited user
	 *  @param {string} [$options.assign.icon] the icon (data URL usually) to assign to the invited user
	 *  @param {string} [$options.appUrl] Can be used to override the URL to which the invited user will be redirected and receive "Q.Streams.token" in the querystring.
	 *	@param {array} [$options.html] an array of ($template, $batchName) such as ("MyApp/foo.handlebars", "foo") for generating html snippets which can then be viewed from and printed via the action Streams/invitations?batchName=$batchName&invitingUserId=$asUserId&limit=$limit&offset=$offset
	 *	@param {array} [$options.template] Directory for custom templates (email.handlebars, mobile.handlebars, device.handlebars).
	 * @param {string} [$options.asUserId=Users::loggedInUser(true)->id] Invite as this user id, defaults to logged-in user
	 * @param {boolean} [$options.alwaysSend=false] Send invitation message even if already sent.
	 * @param {boolean} [$options.skipAccess] whether to skip access checks when adding labels and contacts
	 * @param {boolean} [$options.dontAutoLogin=false] if true, skip the login dialog when someone follows the invite link. Stored in the invite's extra field.
	 * @param {boolean} [$options.dontAutoAccept] Tell Streams not to try to have recipient user auto-accept invite
	 * @param {string} [$options.baseUrl] Override the base url when making the invite url
	 * @see Users::addLink()
	 * @throws Users_Exception_NotAuthorized
	 * @throws Q_Exception_WrongType
	 * @throws Q_Exception_MissingFile
	 * @throws Q_Exception_WrongValue
	 * @return {array} Returns array with keys
	 *  "success", "invite", "count", "userIds", "statuses", "identifierTypes", "alreadyParticipating".
	 *  The userIds array contains userIds from "userId" first, then "identifiers", "xids", "label",
	 *  then "newFutureUsers". The statuses is an array of the same size and in the same order.
	 *  The identifierTypes array is in the same order as well.
	 *  If the "token" option was set to true, the array also contains the "invite"
	 *  key pointing to a Streams_Invite object that was saved in the database
	 *  (whose userId field is empty because anyone with the token may accept this invite).
	 */
	static function invite($publisherId, $streamName, $who, $options = array())
	{
		$options = Q::take($options, array(
			'readLevel', 'writeLevel', 'adminLevel', 'permissions', 'expires', 'asUserId', 'html',
			'addLabel', 'addMyLabel', 'displayName', 'appUrl', 'alwaysSend', 'skipAccess', 'dontAutoLogin',
			'templateName', 'userId', 'assign'
		));
		
		if (isset($options['asUserId'])) {
			$asUserId = $options['asUserId'];
			$asUser = Users_User::fetch($asUserId);
		} else {
			$asUser = Users::loggedInUser(true);
			$asUserId = $asUser->id;
		}

		// Fetch the stream as the logged-in user
		$stream = Streams_Stream::fetch($asUserId, $publisherId, $streamName, true);

		// Do we have enough admin rights to invite others to this stream?
		if (!$stream->testAdminLevel('invite') || !$stream->testWriteLevel('join')) {
			throw new Users_Exception_NotAuthorized();
		}

		if (!empty($options['expires']) and $options['expires'] > time()) {
			throw new Streams_Exception_InviteExpired();
		}

		if (isset($options['html'])) {
			$html = $options['html'];
			if (!is_array($html) or count($html) < 2) {
				throw new Q_Exception_WrongType(array(
					'field' => "options.html",
					'type' => 'array of 2 strings'
				));
			}
			list($template, $batchName) = $html;
			// validate these paths
			$filename = APP_VIEWS_DIR.DS.$template;
			if (!Q::realPath($filename)) {
				throw new Q_Exception_MissingFile(@compact('filename'));
			}
			$ext = $pathinfo = pathinfo($template, PATHINFO_EXTENSION);
			if ($ext !== 'handlebars') {
				throw new Q_Exception_WrongValue(array(
					'field' => 'options.html[0]',
					'range' => 'a filename with extension .handlebars'
				));
			}
			$path = Streams::invitationsPath($asUserId).DS.$batchName;
			Q_Utils::canWriteToPath($path, true, true);
		}

		// merge identifiers if any
		$raw_userIds = array();
		$identifiers = array();
		$identifierTypes = array();
		$statuses = array();
		// get user ids if any to array, throw if user not found
		if (isset($who['userId'])) {
			$userIds = $who['userId'];
			if (!is_array($userIds)) {
				$userIds = array($userIds);
			}
			$users = Users::fetch($userIds, true);
			$raw_userIds = array_keys($users);
			foreach ($users as $xid => $user) {
				$identifierTypes[] = 'userId';
				$statuses[] = $user->sessionCount ? 'verified' : 'future';
			}
		}
		if (isset($who['identifier'])) {
			$identifiers = $who['identifier'];
			if (is_string($identifiers)) {
				$identifiers = array_map('trim', explode("\t", $identifiers)) ;
			}
			$statuses1 = array();
			$identifier_ids = Users_User::idsFromIdentifiers(
				$identifiers, false, $statuses1, $identifierTypes1
			);
			$raw_userIds = array_merge($raw_userIds, $identifier_ids);
			$statuses = array_merge($statuses, $statuses1);
			$identifierTypes = array_merge($identifierTypes, $identifierTypes1);
		}
		if (!empty($who['platform']) and !empty($who['appId']) and !empty($who['xid'])) {
			// merge users from platform xids
			$platform = $who['platform'];
			$appId = $who['appId'];
			$xids = $who['xid'];
			if (is_string($xids)) {
				$xids = array_map('trim', explode("\t", $xids)) ;
			}
			$statuses2 = array();
			$raw_userIds = array_merge(
				$raw_userIds, 
				Users_User::idsFromPlatformXids($platform, $appId, $xids, false, $statuses2)
			);
			$statuses = array_merge($statuses, $statuses2);
			$identifiers = array_merge($identifiers, $xids);
			$identifierTypes2 = array_fill(0, count($statuses2), $platform);
			$identifierTypes = array_merge($identifierTypes, $identifierTypes2);
		}
		// merge labels if any
		$label = null;
		if (isset($who['label'])) {
			$label = $who['label'];
			if (is_string($label)) {
				$label = array_map('trim', explode("\t", $label)) ;
			}
			$userIdsFromLabels = Users_User::labelsToIds($asUserId, $label);
			$raw_userIds = array_merge($raw_userIds, $userIdsFromLabels);
			foreach ($userIdsFromLabels as $userId) {
				$statuses[] = 'verified'; // NOTE: this may occasionally be inaccurate
				$identifierTypes[] = 'label';
			}
		}
		if (!empty($who['newFutureUsers'])) {
			$nfu = $who['newFutureUsers'];
			for ($i=0; $i<$nfu; ++$i) {
				$raw_userIds[] = Users::futureUser('none', null)->id;
				$statuses[] = 'future';
				$identifierTypes[] = 'newFutureUsers';
			}
		}
		// ensure that each userId is included only once
		$userIds = array_unique($raw_userIds);
		$alreadyParticipating = Streams_Participant::filter(
			$userIds, $stream->publisherId, $stream->name, 'participating'
		);
		
		$alwaysSend = filter_var(Q::ifset($options, 'alwaysSend', false), FILTER_VALIDATE_BOOLEAN);

		// remove already participating users if alwaysSend=false
		if (!$alwaysSend) {
			$userIds = array_diff($raw_userIds, $alreadyParticipating);
		}

		if (!empty($options['appUrl'])) {
			$appUrl = $options['appUrl'];
		} else {
			$appUrl = $stream->url();
		}

		// now check and define levels for invited user
		$readLevel = isset($options['readLevel']) ? $options['readLevel'] : null;
		if (isset($readLevel)) {
			$readLevel = Streams_Stream::numericReadLevel($readLevel);
			if (!$stream->testReadLevel($readLevel)) {
				// We can't assign greater read level to other people than we have ourselves!
				throw new Users_Exception_NotAuthorized();
			}
		}
		$writeLevel = isset($options['writeLevel']) ? $options['writeLevel'] : null;
		if (isset($writeLevel)) {
			$writeLevel = Streams_Stream::numericWriteLevel($writeLevel);
			if (!$stream->testWriteLevel($writeLevel)) {
				// We can't assign greater write level to other people than we have ourselves!
				throw new Users_Exception_NotAuthorized();
			}
		}
		$adminLevel = isset($options['adminLevel']) ? $options['adminLevel'] : null;
		if (isset($adminLevel)) {
			$adminLevel = Streams_Stream::numericAdminLevel($adminLevel);
			if (!$stream->testAdminLevel($adminLevel+1)) {
				// We can't assign an admin level greater, or equal, to our own!
				// A stream's publisher can assign owners. Owners can assign admins.
				// Admins can confer powers to invite others, to some people.
				// Those people can confer the privilege to publish a message re this stream.
				// But admins can't assign other admins, and even stream owners
				// can't assign other owners. 
				throw new Users_Exception_NotAuthorized();
			}
		}
		$permissions = isset($options['permissions']) ? $options['permissions'] : null;
		if (isset($permissions)) {
			foreach ($permissions as $permission) {
				$byPermissions = $stream->get('permissions', array());
				if (!in_array($permission, $byPermissions)) {
					// We can't assign permissions we don't have ourselves
					throw new Users_Exception_NotAuthorized();
				}
			}
		}

		// calculate expireTime
		$duration = Streams_Stream::getConfigField($stream->type, array("invite", "duration"), false);
		$expireTime = $duration ? strtotime("+$duration seconds") : null;
		
		$asUserId2 = empty($options['skipAccess']) ? $asUserId : false;

		if ($addLabel = Q::ifset($options, 'addLabel', null)) {
			if (is_string($addLabel)) {
				$addLabel = explode("\t", $addLabel);
			}
			Users_Label::addLabel($addLabel, $publisherId, null, null, $asUserId2);
		}
		if ($addMyLabel = Q::ifset($options, 'addMyLabel', null)) {
			if (is_string($addMyLabel)) {
				$addMyLabel = explode("\t", $addMyLabel);
			}
			Users_Label::addLabel($addMyLabel, $asUserId, null, null, $asUserId2);
		}

		$asUserDisplayName = Streams::displayName($asUser);
		
		$displayName = Q::ifset($options, 'displayName', $asUserDisplayName);

		foreach ($raw_userIds as $userId) {
			if (!Users::isCommunityId($asUserId) or $asUserId !== $publisherId) {
				// For now, don't add labels to community itself
				// for just inviting the user to its own published streams.
				// TODO: Debate the merits of this approach.
				Users_Contact::addContact($asUserId, "Streams/invited", $userId, null, false, true);
				Users_Contact::addContact($asUserId, "Streams/invited/{$stream->type}", $userId, null, false, true);

				// Don't add invitedMe labels until after the person accepts the invite
				// Users_Contact::addContact($userId, "Streams/invitedMe", $asUserId, null, false, true);
				// Users_Contact::addContact($userId, "Streams/invitedMe/{$stream->type}", $asUserId, null, false, true);
			}
			if ($addMyLabel) {
				$myLabels = Q::isAssociative($addMyLabel) ? array_keys($addMyLabel) : $addMyLabel;
				Users_Contact::addContact($asUserId, $myLabels, $userId, null, $asUserId2, true);
			}

			$assign = Q::ifset($options, 'assign', array());
			if ($assign and count($raw_userIds) == 1) {
				// SECURITY: anyone inviting this user can set the initial fields to anything
				try {
					Streams_Internal::updateBasicStreams($userId, $assign);
				} catch (Exception $e) {}
				$user = Users::fetch($userId);
				if (!empty($assign['icon']) and $user and !Users::isCustomIcon($user->icon)) {
					try {
						$subpath = Q_Utils::splitId($userId, 3, '/')."/icon/".time();
						Q_Image::postNewImage(array(
							'data' => $assign['icon'],
							'path' => "Q/uploads/Users",
							'subpath' => $subpath,
							'save' => "Users/icon",
							'skipAccess' => true
						));
					} catch (Exception $e) {}
				}
			}
		}

		$result = null;
		if ($userIds) {
			// let node handle the rest, and get the result
			$params = array(
				"Q/method" => "Streams/Stream/invite",
				"invitingUserId" => $asUserId,
				"username" => $asUser->username,
				"preferredLanguage" => $asUser->preferredLanguage,
				"userIds" => Q::json_encode($userIds),
				"stream" => Q::json_encode($stream->toArray()),
				"appUrl" => $appUrl,
				"label" => $label,
				"addLabel" => $addLabel,
				"addMyLabel" => $addMyLabel, 
				"alwaysSend" => $alwaysSend,
				"readLevel" => $readLevel,
				"writeLevel" => $writeLevel,
				"adminLevel" => $adminLevel,
				"permissions" => $permissions,
				"displayName" => $displayName,
				"expireTime" => $expireTime
			);
			
			if (!empty($template)) {
				$params['template'] = $template;
				$params['batchName'] = $batchName;
			}
			if (!empty($options['templateName'])) {
				$params['templateName'] = $options['templateName'];
			}
			try {
				$result = Q_Utils::queryInternal('Q/node', $params);
			} catch (Exception $e) {
				// just suppress it
				$result = null;
			}
		}

		$return = array(
			'publisherId' => $publisherId,
			'streamName' => $streamName,
			'success' => $result,
			'count' => count($raw_userIds),
			'userIds' => $raw_userIds,
			'statuses' => $statuses,
			'identifiers' => $identifiers,
			'identifierTypes' => $identifierTypes,
			'alreadyParticipating' => $alreadyParticipating
		);
		
		if (!empty($who['token'])) {
			$invites = Streams::invites(1, array($who['token']));
			if ($invite = reset($invites)) {
				$invite->publisherId = $publisherId;
				$invite->streamName = $streamName;
				$invite->invitingUserId = $asUserId;
				$invite->displayName = $displayName;
				$invite->appUrl = $appUrl;
				$invite->readLevel = $readLevel;
				$invite->writeLevel = $writeLevel;
				$invite->adminLevel = $adminLevel;
				if (!empty($addLabel)) {
					$invite->setExtra('addLabel', $addLabel);
				}
				if (!empty($addMyLabel)) {
					$invite->setExtra('addMyLabel', $addMyLabel);
				}
				foreach (array('dontAutoLogin', 'dontAutoAccept') as $extra) {
					if (filter_var(Q::ifset($options, $extra, false), FILTER_VALIDATE_BOOLEAN)) {
						$invite->setExtra($extra, true);
					}
				}
				$invite->save();
				$return['invite'] = $invite;
			}
		}
		
		// $instructions = array_merge($who, $options, @compact(
		// 	'displayName', 'appUrl', 'readLevel', 'writeLevel', 'adminLevel', 'permissions'
		// ));
		// Streams_Message::post($asUserId, $publisherId, $streamName, array(
		// 	'type' => 'Streams/invite',
		// 	'instructions' => $instructions
		// ), true);
		
		/**
		 * @event Streams/invite {after}
		 * @param {string} success
		 * @param {array} userIds
		 * @param {array} identifiers
		 * @param {array} identifierTypes
		 * @param {array} alreadyParticipating
		 * @param {Streams_Invite} invite
		 */
		Q::event('Streams/invite', $return, 'after');

		return $return;
	}

	/**
	 * Creates invites in the database corresponding to tokens.
	 * You must set all the fields on the invites, aside from userId and state.
	 * You then have to save these invites in the database, which
	 * you can do with Streams_Invite::insertManyAndExecute($invites).
	 * This method is called internally.
	 * @method invites
	 * @static
	 * @param {integer} $count The number of invites to create
	 * @param {array} [$tokens] Optionally pass an array of strings,
	 *  each containing a predefined token. Or, an array of arrays with
	 *  "token" and "Q.sig" keys (the function will check the signatures).
	 * @param {array} [$signatures] If tokens are passed, pass signatures
	 */
	static function invites($count, array $tokens = array(), $options = array())
	{
		$maxPerCall = Q_Config::get('Streams', 'invites', 'maxPerCall', 100);
		if ($count > $maxPerCall) {
			throw new Q_Exception_WrongValue(array(
				'field' => 'count',
				'range' => "< $maxPerCall",
				'value' => $count
			));
		}
		$invites = array();
		for ($i = 0; $i < $count; ++$i) {
			$invite = new Streams_Invite();
			$t = isset($tokens[$i]) ? $tokens[$i] : null;
			$token = null;
			if (is_array($t)) {
				Q_Valid::requireFields(array('token', 'Q.sig'), $t, true);
				if (!Q_Valid::signature(true, $t)) {
					throw new Q_Exception_InvalidInput(array('source' => 'token'));
				}
				$token = $t['token'];
			} else if (is_string($t)) {
				$token = $t;
			}
			if ($token) {
				$invite->token = $token;
				if ($invite->retrieve()) {
					throw new Q_Exception_AlreadyExists(array('source' => 'invite with this token'));
				}
			}
			$invite->userId = '';
			$invite->state = 'pending';
			$invites[] = $invite;
		}
		return $invites;
	}

	/**
	 * Called once an invite has been resolved one way or the other.
	 * This is the seam where an app decides what flow comes next (e.g.
	 * onboarding), independent of the accept/decline outcome.
	 * @method inviteResolved
	 * @static
	 * @param {Streams_Invite} $invite
	 * @param {Streams_Stream} $stream
	 * @param {Users_User} $user
	 * @param {boolean} $accepted
	 */
	static function inviteResolved($invite, $stream, $user, $accepted)
	{
		Q::event('Streams/invite/resolved',
			@compact('invite', 'stream', 'user', 'accepted'), 'after');
	}

	
	/**
	 * This is for any user to request access to a stream (rather than being invited).
	 * Each user has at most one request per stream at a time. While it is pending,
	 * calling this again returns it (updating its extra, if passed). A request which
	 * was granted, rejected or has expired is replaced by a new pending one.
	 * Posts a "Streams/request" message to the stream, so that someone with
	 * adminLevel >= invite can grant or reject it.
	 * @method request
	 * @static
	 * @param {string} $publisherId The id of the stream publisher
	 * @param {string} $streamName The name of the stream the request is about
	 * @param {array} [$options=array()] All of these are optional
	 *  @param {string} [$options.userId=Users::loggedInUser()->id]
	 *    The id of the user requesting the upgraded access.
	 *  @param {string|integer} [$options.readLevel] upgrade to read level being requested
	 *  @param {string|integer} [$options.writeLevel] upgrade to write level being requested
	 *  @param {string|integer} [$options.adminLevel] upgrade to admin level being requested
	 *  @param {array} [$options.permissions] array of additional permissions to request
	 *  @param {array} [$options.actions] array of actions to take automatically
	 *    right after a request is granted: "Streams/join" or "Streams/subscribe".
	 *  @param {array} [$options.extra] anything the one granting it needs to know.
	 *    It is not put into the message, which others may be able to read.
	 *  @param {boolean} [$options.skipMessage=false] Don't post the message
	 * @return {Streams_Request} The request row
	 */
	static function request($publisherId, $streamName, $options = array())
	{
		$userId = isset($options['userId'])
			? $options['userId']
			: Users::loggedInUser(true)->id;

		$existing = self::fetchRequest($publisherId, $streamName, $userId);
		if ($existing) {
			if ($existing->isPending()) {
				if (isset($options['extra'])) {
					$existing->setExtra($options['extra']);
					$existing->save();
				}
				return $existing;
			}
		}

		// fetch the stream as the requesting user
		$stream = Streams_Stream::fetch($userId, $publisherId, $streamName, true);

		$request = new Streams_Request();
		$request->publisherId = $publisherId;
		$request->streamName = $streamName;
		$request->userId = $userId;
		foreach (array('readLevel', 'writeLevel', 'adminLevel') as $level) {
			if (isset($options[$level])) {
				$method = 'numeric' . ucfirst($level);
				$request->$level = Streams_Stream::$method($options[$level]);
			}
		}
		foreach (array('permissions', 'actions') as $field) {
			if (!isset($options[$field])) {
				continue;
			}
			if (!is_array($options[$field])) {
				throw new Q_Exception_WrongType(array('field' => $field, 'type' => 'array'));
			}
			$request->$field = Q::json_encode($options[$field]);
		}
		if (isset($options['extra'])) {
			$request->setExtra($options['extra']);
		}

		// calculate expireTime
		$duration = Streams_Stream::getConfigField($stream->type, array("request", "duration"), false);
		if ($duration) {
			$db = Streams_Request::db();
			$request->expireTime = $db->toDateTime($db->getCurrentTimestamp() + $duration);
		}
		$request->state = 'pending';

		/**
		 * @event Streams/request {before}
		 * @param {Streams_Request} request
		 * @param {string} userId
		 */
		if (false === Q::event('Streams/request', @compact('userId', 'request'), 'before')) {
			throw new Users_Exception_NotAuthorized();
		}
		if ($existing) {
			$existing->remove(); // so that it gets a new insertedTime
		}
		$request->save();

		if (empty($options['skipMessage'])) {
			Streams_Message::post($userId, $publisherId, $streamName, array(
				'type' => 'Streams/request',
				'instructions' => self::requestInstructions($request)
			), true);
		}

		/**
		 * @event Streams/request {after}
		 * @param {Streams_Request} request
		 */
		Q::event('Streams/request', @compact('request'), 'after');

		return $request;
	}

	/**
	 * Get a user's request for access to a stream
	 * @method fetchRequest
	 * @static
	 * @return {Streams_Request|null}
	 */
	static function fetchRequest($publisherId, $streamName, $userId)
	{
		$request = new Streams_Request();
		$request->publisherId = $publisherId;
		$request->streamName = $streamName;
		$request->userId = $userId;
		return $request->retrieve(null, false, array('ignoreCache' => true))
			? $request
			: null;
	}

	/**
	 * Grant a pending request. Gives the user the levels and permissions they asked
	 * for (never lowering what they were given before), runs the request's actions,
	 * and posts a "Streams/request/granted" message.
	 * @method grantRequest
	 * @static
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @param {string} $userId Who made the request
	 * @param {array} [$options=array()]
	 *  @param {string} [$options.asUserId=Users::loggedInUser()->id] Who is granting it.
	 *    They need adminLevel >= invite, and can't give more than they have.
	 *  @param {boolean} [$options.skipAccess=false] Don't check any of that
	 *  @param {boolean} [$options.skipMessage=false] Don't post the message
	 * @return {Streams_Request}
	 */
	static function grantRequest($publisherId, $streamName, $userId, $options = array())
	{
		list($request, $stream, $asUserId) = self::answerableRequest(
			$publisherId, $streamName, $userId, $options
		);
		$levels = array();
		foreach (array('readLevel', 'writeLevel', 'adminLevel') as $level) {
			if (isset($request->$level)) {
				$levels[$level] = (int)$request->$level;
			}
		}
		$permissions = $request->permissions ? json_decode($request->permissions, true) : array();
		if (empty($options['skipAccess'])) {
			foreach ($levels as $level => $value) {
				$method = 'test' . ucfirst($level);
				if (!$stream->$method($value)) {
					throw new Users_Exception_NotAuthorized();
				}
			}
			foreach ($permissions as $permission) {
				if (!$stream->testPermission($permission)) {
					throw new Users_Exception_NotAuthorized();
				}
			}
		}

		/**
		 * @event Streams/request/grant {before}
		 * @param {Streams_Request} request
		 * @param {string} asUserId
		 */
		if (false === Q::event('Streams/request/grant', @compact('request', 'asUserId'), 'before')) {
			throw new Users_Exception_NotAuthorized();
		}

		if ($levels or $permissions) {
			$access = new Streams_Access();
			$access->publisherId = $publisherId;
			$access->streamName = $streamName;
			$access->ofUserId = $userId;
			$access->ofContactLabel = '';
			$access->ofParticipantRole = '';
			if (!$access->retrieve(null, false, array('ignoreCache' => true))) {
				// negative levels are ignored
				$access->readLevel = $access->writeLevel = $access->adminLevel = -1;
			}
			foreach ($levels as $level => $value) {
				$access->$level = max((int)$access->$level, $value);
			}
			if ($permissions) {
				$previous = $access->permissions ? json_decode($access->permissions, true) : array();
				$access->permissions = Q::json_encode(
					array_values(array_unique(array_merge($previous, $permissions)))
				);
			}
			$access->grantedByUserId = $asUserId;
			$access->save();
		}

		$request->state = 'granted';
		$request->save();

		$actions = $request->actions ? json_decode($request->actions, true) : array();
		if (in_array('Streams/join', $actions)) {
			$stream->join(array('userId' => $userId, 'skipAccess' => true));
		}
		if (in_array('Streams/subscribe', $actions)) {
			$stream->subscribe(array('userId' => $userId, 'skipAccess' => true));
		}

		if (empty($options['skipMessage'])) {
			Streams_Message::post($asUserId, $publisherId, $streamName, array(
				'type' => 'Streams/request/granted',
				'instructions' => self::requestInstructions($request)
			), true);
		}

		/**
		 * @event Streams/request/grant {after}
		 */
		Q::event('Streams/request/grant', @compact('request', 'asUserId'), 'after');

		return $request;
	}

	/**
	 * Reject a pending request, and post a "Streams/request/rejected" message.
	 * The user may ask again, unless a "Streams/request" before hook says no.
	 * @method rejectRequest
	 * @static
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @param {string} $userId Who made the request
	 * @param {array} [$options=array()] Same as for grantRequest
	 * @return {Streams_Request}
	 */
	static function rejectRequest($publisherId, $streamName, $userId, $options = array())
	{
		list($request, $stream, $asUserId) = self::answerableRequest(
			$publisherId, $streamName, $userId, $options
		);
		$request->state = 'rejected';
		$request->save();

		if (empty($options['skipMessage'])) {
			Streams_Message::post($asUserId, $publisherId, $streamName, array(
				'type' => 'Streams/request/rejected',
				'instructions' => self::requestInstructions($request)
			), true);
		}
		Q::event('Streams/request/reject', @compact('request', 'asUserId'), 'after');

		return $request;
	}

	private static function answerableRequest($publisherId, $streamName, $userId, $options)
	{
		$asUserId = isset($options['asUserId'])
			? $options['asUserId']
			: Users::loggedInUser(true)->id;
		$stream = Streams_Stream::fetch($asUserId, $publisherId, $streamName, true);
		if (empty($options['skipAccess']) and !$stream->testAdminLevel('invite')) {
			throw new Users_Exception_NotAuthorized();
		}
		$request = self::fetchRequest($publisherId, $streamName, $userId);
		if (!$request or !$request->isPending()) {
			throw new Q_Exception_MissingRow(array(
				'table' => 'pending request',
				'criteria' => "from user $userId"
			));
		}
		return array($request, $stream, $asUserId);
	}

	private static function requestInstructions($request)
	{
		$result = array('userId' => $request->userId);
		foreach (array('readLevel', 'writeLevel', 'adminLevel', 'expireTime', 'state') as $field) {
			$result[$field] = isset($request->$field) ? $request->$field : null;
		}
		return $result;
	}

	/**
	 * Closes a stream, which prevents anyone from posting messages to it
	 * unless they have WRITE_LEVEL >= "close". Also attempts to remove
	 * all relations to other streams, moving the higher weights down by one.
	 * A "cron job" can later go and delete closed streams. The reason you should avoid deleting streams right away
	 * is that other subscribers may still want to receive the last messages
	 * posted to the stream.
	 * @method close
	 * @param {string} $asUserId The id of the user who would be closing the stream
	 * @param {string} $publisherId The id of the user publishing the stream
	 * @param {string} $streamName The name of the stream
	 * @param {array} [$options=array()] Can include "skipAccess",
	 * @param {boolean} [$options.skipAccess] Don't check access before closing the stream
	 * @param {boolean|array} [$options.unrelate=false] Pass true here, or options that will be passed to Streams::unrelate()
	 * @static
	 */
	static function close($asUserId, $publisherId, $streamName, $options = array())
	{
		if (!isset($asUserId)) {
			$asUserId = Users::loggedInUser();
			if (!$asUserId) $asUserId = "";
		}
		if ($asUserId instanceof Users_User) {
			$asUserId = $asUserId->id;
		}
		
		$stream = new Streams_Stream();
		$stream->publisherId = $publisherId;
		$stream->name = $streamName;
		if (!$stream->retrieve()) {
			throw new Q_Exception_MissingRow(array(
				'table' => 'stream', 
				'criteria' => "{publisherId: '$publisherId', name: '$streamName'}"
			));
		}
		
		// Authorization check
		if (empty($options['skipAccess'])) {
			if ($asUserId !== $publisherId) {
				$stream->calculateAccess($asUserId);
				if (!$stream->testWriteLevel('close')) {
					throw new Users_Exception_NotAuthorized();
				}
			}
		}

		/**
		 * @event Streams/close/$streamType {before}
		 * @param {Streams_Stream} stream
		 * @param {string} asUserId
		 * @return {false} To cancel further processing
		 */
		if (Q::event("Streams/close/{$stream->type}", compact('stream'), 'before') === false) {
			return false;
		}

		// Clean up relations from other streams to this category
		list($relations, $related) = Streams::related(
			$asUserId, 
			$stream->publisherId, 
			$stream->name, 
			true,
			array('dontFilterUsers' => true)
		);
		foreach ($relations as $r) {
			try {
				Streams::unrelate(
					$asUserId,
					$stream->publisherId,
					$stream->name,
					$r->type,
					$r->fromPublisherId,
					$r->fromStreamName,
					isset($options['unrelate']) ? $options['unrelate'] : array()
				);
			} catch (Exception $e) {}
		}

		// Clean up relations from this stream to categories
		list($relations, $related) = Streams::related(
			$asUserId,
			$stream->publisherId,
			$stream->name,
			false,
			array('dontFilterUsers' => true)
		);
		if (empty($options['unrelate']) or $options['unrelate'] === true) {
			$options['unrelate'] = array(
				'skipAccess' => true
			);
		}
		foreach ($relations as $r) {
			try {
				// ACCESS: remove the "relatedTo" even if we didn't have access
				Streams::unrelate(
					$asUserId, 
					$r->toPublisherId,
					$r->toStreamName,
					$r->type,
					$stream->publisherId,
					$stream->name,
					$options['unrelate']
				);
			} catch (Exception $e) {}
		}

		$result = false;
		try {
			$db = $stream->db();
			$stream->closedTime = $closedTime = 
				$db->toDateTime($db->getCurrentTimestamp());
			if ($stream->save()) {
				$stream->post($asUserId, array(
					'type' => 'Streams/closed',
					'content' => '',
					'instructions' => @compact('closedTime')
				), true);
				$result = true;
			}
		} catch (Exception $e) {
			throw $e;
		}
		/**
		 * @event Streams/close/$streamType {after}
		 * @param {Streams_Stream} stream
		 * @param {string} asUserId
		 * @return {false} To cancel further processing
		 */
		Q::event("Streams/close/{$stream->type}", compact('stream'), 'after');
		return $result;
	}

	/**
	 * Get first and last name out of full name
	 * @method splitFullName
	 * @static
	 * @param {string} $fullName The string representing full name
	 * @return {array} array containing 'first' and 'last' properties
	 */
	static function splitFullName ($fullName) {
		$capitalize = Q_Config::get('Streams', 'inputs', 'fullName', 'capitalize', true);
		$last = null;
		if (strpos($fullName, ',') !== false) {
			list($last, $first) = explode(',', $fullName);
		} else if (strpos($fullName, ' ') !== false) {
			$parts = explode(' ', $fullName);
			if ($capitalize) {
				foreach ($parts as $k => $v) {
					$parts[$k] = Q_Utils::ucfirst($v);
				}
			}
			$nonEmptyParts = array();
			foreach ($parts as $k => $v) {
				$v = trim($v);
				if ($v) {
					$nonEmptyParts[$k] = $v;
				}
			}
			$lastPart = end($nonEmptyParts);
			if (count($nonEmptyParts) >= 3) {
				if (mb_strpos($lastPart, '.') !== false
				or strlen($lastPart === 3)) {
					// heuristic: 'Chon Lee' or 'Foo Sr.'
					$suffix = $lastPart;
					array_pop($nonEmptyParts);
				}
			} else {
				$suffix = null;
			}
			if (count($nonEmptyParts) >= 3) {
				$last = join(' ', array_slice($nonEmptyParts, 2));
				$first = join(' ', array_slice($nonEmptyParts, 0, 2));
			} else {
				$last = join(' ', array_slice($nonEmptyParts, 1));
				$first = $nonEmptyParts[0];
			}
			if ($suffix) {
				$last = $last . ' ' . $suffix;
			}
		} else {
			$first = $fullName;
			$last = '';
		}
		$first = trim($first);
		$last = trim($last);

		return @compact('first', 'last');
	}
	
	/**
	 * Get a stream of type "Streams/experience" published by the community
	 * @method experience
	 * @static
	 * @param {string} [$experienceId='main']
	 * @return {Streams_Stream}
	 */
	static function experience($experienceId = 'main')
	{
		$communityId = Users::communityId();
		return Streams_Stream::fetch(null, $communityId, "Streams/experience/$experienceId", true);
	}
	/**
	 * Get the url of the stream's icon
	 * @param {object} [$stream] Stream row or Streams_Stream object
	 * @param {string|false} [$size=null] The last part after the slash, such as "50.jpg" or "50". Setting it to false skips appending "/basename"
	 * @return {string} The stream's icon url
	 */
	static function iconUrl($stream, $size = null)
	{
		if (empty($stream->icon)) return '';
		$url = Q_Uri::interpolateUrl($stream->icon, array(
			'publisherId' => Q_Utils::splitId($stream->publisherId)
		));
		$url = (Q_Valid::url($url) or mb_substr($stream->icon, 0, 2) === '{{')
			? $url
			: "{{Streams}}/img/icons/$url";
		$baseUrl = Q_Request::baseUrl();
		$themedUrl = Q_Html::themedUrl($url);
		if ($size !== false
		&& Q::startsWith($themedUrl, $baseUrl)
		&& !preg_match("/\w+\/\w+\.\w+$/", $themedUrl)) {
			if ($size === null or $size === true) {
				$size = '40';
			}
			if ($size === 'largestWidth' or $size === 'largestHeight') {
				$size = Q_Image::largestSize('Streams/image', $size === 'largestHeight');
			}
			if (strpos($size, '.') === false) {
				$size .= '.jpg';
			}
			$url .= "/$size";
			return Q_Html::themedUrl($url);
		}
		return $themedUrl;
	}
	/**
	 * Registers a user. Can be hooked to 'Users/register' before event
	 * so it can override standard functionality.
	 * Method ensures user registration based on full name and also handles registration of
	 * invited user
	 * @method register
	 * @static
	 * @param {array|string} $fullName A string, or an array with keys
	 * @param {string} $fullName.first The first name
	 * @param {string} $fullName.last The last name
	 * @param {string|array} $identifier Can be an email address or mobile number. Or it could be an array of $type => $info
	 * @param {string} [$identifier.identifier] an email address or phone number
	 * @param {array} [$identifier.device] an array with keys
	 *   "deviceId", "platform", "appId", "version", "formFactor"
	 *   to store in the Users_Device table for sending notifications
	 * @param {array} [$identifier.app] an array with "platform" key, and optional "appId"
	 * @param {array|string|true} [$icon=array()] By default, the user icon would be "default".
	 *  But you can pass here an array of basename => filename or basename => url pairs, or a gravatar url to
	 *  download the various sizes from gravatar. 
	 *  You can pass a closure or a string here, referring to a function to call for the icon, such as "b" or "A::b" or an anonymous function () { }
	 *  If $identifier['app']['platform'] is specified, and $icon array is empty, then
	 *  an attempt will be made to download the icon from the user's account on the platform.
	 *  Finally, you can pass true to generate an icon instead of using the default icon.
	 * @param {array} [$options=array()] An array of options to Users::register() and also options that could include:
	 * @param {string} [$options.activation] The key under "Users"/"transactional" config to use for sending an activation message.
	 *   Set to false to skip sending the activation message and automatically set the email or phone number as confirmed.
	 * @param {string} [$options.username] You can use this to set a custom username
	 * @return {Users_User}
	 * @throws {Q_Exception_WrongType} If identifier is not a valid email address or mobile number
	 * @throws {Q_Exception} If identifier was already verified for someone else
	 * @throws {Users_Exception_AlreadyVerified} If user was already verified
	 * @throws {Users_Exception_UsernameExists} If username exists
	 */
	static function register(
		$fullName, 
		$identifier, 
		$icon = true,  
		$options = array())
	{	
		/**
		 * @event Streams/register {before}
		 * @param {string} $fullName
		 * @param {string|array} $identifier
		 * @param {string} $icon
		 * @param {array} $options
		 * @return {Users_User}
		 */
		$return = Q::event('Streams/register', @compact(
			'name', 'fullName', 'identifier', 'icon', 'options'), 'before'
		);
		if (isset($return)) {
			return $return;
		}

		// this will be used in Streams_after_Users_User_saveExecute
		if (is_string($fullName)) {
			$fullName = Streams::splitFullName($fullName);
		}
		Streams::$cache['fullName'] = $fullName ? $fullName : array(
			'first' => '',
			'last' => ''
		);

		$username = Q::ifset($options, 'username', '');
		$user = Users::register($username, $identifier, $icon, $options);

		/**
		 * @event Streams/register {after}
		 * @param {string|array} $identifier
		 * @param {string} $icon
		 * @param {Users_User} $user
		 * @param {Users_User} $options
		 * @return {Users_User}
		 */
		Q::event('Streams/register', @compact(
			'identifier', 'icon', 'user', 'options'
		), 'after');

		return $user;
	}
	
	/**
	 * A convenience method to get the URL of the streams-related action
	 * @method actionUrl
	 * @static
	 * @param {string} $publisherId
	 *	The name of the publisher
	 * @param {string} $name
	 *	The name of the stream
	 * @param {string} $what
	 *	Defaults to 'stream'. Can also be 'message', 'relation', etc.
	 * @return {string} 
	 *	The corresponding URL
	 */
	static function actionUrl($publisherId, $name, $what = 'stream')
	{
		switch ($what) {
			case 'stream':
			case 'message':
			case 'relation':
				$qs = http_build_query(@compact('publisherId', 'name'));
				return Q_Uri::url("Streams/$what?$qs");
		}
		return null;
	}
	
	/**
	 * Look up stream by types and title filter
	 * @method lookup
	 * @static
	 * @param {string} $publisherId
	 *	The id of the publisher whose streams to look through
	 * @param {string|array} $types
	 *	The possible stream type, or an array of types
	 * @param {string} $title
	 *	A string to compare titles by using SQL's "LIKE" statement
	 * @param {boolean} [$orderByTitle=false]
	 *  Put true to order by title, by default it's ordered by 'type,title'
	 */
	static function lookup($publisherId, $types, $title, $orderByTitle=false)
	{
		$fc = $title[0];
		if ($fc === '%' and strlen($title) > 1
		and Q_Config::get('Streams', 'lookup', 'requireTitleIndex', true)) {
			throw new Q_Exception_WrongValue(array(
				'field' => 'title',
				'range' => "something that doesn't start with %"
			));
		}
		$limit = Q_Config::get('Streams', 'lookup', 'limit', 10);
		$where = array(
			'type' => $types,
			'title LIKE ' => $title,
			'closedTime' => null
		);
		if ($publisherId) {
			$where["publisherId"] = $publisherId;
		}
		return Streams_Stream::select()->where($where)->orderBy($orderByTitle ? 'title' : 'type, title')
		->limit($limit)->fetchDbRows();
	}
	
	/**
	 * Get a structured, sorted array with all the interests in a community
	 * @method interests
	 * @static
	 * @param {string} [$communityId=Users::communityId()] the id of the community
	 * @param {boolean} [$skipStreams] - if true skip interests streams, use only from json file
	 * @return {array} an array of $category => ($subcategory =>) $interest
	 */
	static function interests($communityId = null, $skipStreams = false)
	{
		if (!isset($communityId)) {
			$communityId = Users::communityId();
		}
		$tree = new Q_Tree();
		$basename = Q_Text::basename();
		$tree->load("files/Streams/interests/$communityId/$basename.json");
		$interests = $tree->getAll();
		$interestsStreams = array();
		if (!$skipStreams) {
			$interestsStreams = Streams_Stream::select()->where(array(
				"publisherId" => $communityId,
				"type" => "Streams/interest"
			))->fetchDbRows();
		}
		foreach ($interests as $category => &$v1) {
			// add interests from streams
			foreach ($interestsStreams as $interestsStream) {
				$prefix = "Streams/interest/".$category."_";
				if (stripos($interestsStream->name, $prefix) !== 0) {
					continue;
				}
				$interestIndex = preg_replace("/".$category.":\s?/i", "", $interestsStream->title);
				// if (!array_key_exists($interestIndex, $v1[""])) {
				// 	$v1[""][$interestIndex] = array();
				// }
			}

			foreach ($v1 as $k2 => &$v2) {
				if (!Q::isAssociative($v2)) {
					ksort($v1);
					break;
				}
				ksort($v2);
			}
		}
		return $interests;
	}
	
	static function getExtendClasses($type)
	{
		static $result = array();
		if (isset($result[$type])) {
			return $result[$type];
		}
		$extend = Streams_Stream::getConfigField($type, 'extend', null);
		if (is_string($extend)) {
			$extend = array($extend);
		}
		$classes = array();
		if ($extend) {
			if (!Q::isAssociative($extend)) {
				$temp = array();
				foreach ($extend as $k) {
					$temp[$k] = true;
				}
				$extend = $temp;
			}
			foreach ($extend as $k => $v) {
				if (!class_exists($k, true)) {
					throw new Q_Exception_MissingClass(array(
						'className' => $k
					));
				}
				if (!is_subclass_of($k, 'Db_Row')) {
					throw new Q_Exception_BadValue(array(
						'internal' => "Streams/types/$type/extend",
						'problem' => "$k must extend Db_Row"
					));
				}
				if ($v === true) {
					$v = call_user_func(array('Base_'.$k, 'fieldNames'));
					$v = array_diff($v, array('publisherId', 'streamName', 'name'));
				} else if (Q::isAssociative($v)) {
					$v = array_keys($v);
				}
				$classes[$k] = $v;
			}
		}
		return $result[$type] = $classes;
	}

	/**
	 * Save a relation between two stream templates,
	 * authorizing creation of $fromType streams
	 * related to $toType category streams.
	 * @method saveTemplateRelation
	 * @static
	 * @param {string} $toStreamName Template type ("Websites/page/") or specific stream name
	 * @param {string} $relationType The relation type (e.g. "Websites/sections")
	 * @param {string} $fromType The child stream type (e.g. "Websites/section")
	 * @param {string} [$publisherId='']
	 * @param {array|boolean} [$options=array()] Pass true for array('directions' => array('to', 'from'))
	 *   @param {array} [$options.directions=array("to")] Which rows to save: "to", "from", or both
	 *   @param {string|array} [$options.extra=null] Extra info on the RelatedTo row
	 *   @param {float} [$options.weight=null] Weight on the RelatedTo row
	 * @return {array} The saved Streams_RelatedTo and/or Streams_RelatedFrom rows
	 */
	static function saveTemplateRelation(
		$toStreamName,
		$relationType,
		$fromType,
		$publisherId = '',
		$options = array())
	{
		if ($options === true) {
			$options = array('directions' => array('to', 'from'));
		}
		$directions = Q::ifset($options, 'directions', array('to'));
		$extra = Q::ifset($options, 'extra', null);
		$weight = Q::ifset($options, 'weight', null);
		if (is_string($extra)) {
			$extra = array('extra' => $extra);
		}
		$fromStreamName = $fromType . '/';
		$results = array();
		foreach ($directions as $dir) {
			if ($dir === 'to') {
				$rt = new Streams_RelatedTo();
				$rt->toPublisherId = $publisherId;
				$rt->toStreamName = $toStreamName;
				$rt->type = $relationType;
				$rt->fromPublisherId = $publisherId;
				$rt->fromStreamName = $fromStreamName;
				$rt->retrieve();
				if (isset($weight)) $rt->weight = $weight;
				if (isset($extra)) $rt->extra = is_array($extra) ? Q::json_encode($extra) : $extra;
				$rt->save(true);
				$results['to'] = $rt;
			} else if ($dir === 'from') {
				$rf = new Streams_RelatedFrom();
				$rf->fromPublisherId = $publisherId;
				$rf->fromStreamName = $fromStreamName;
				$rf->type = $relationType;
				$rf->toPublisherId = $publisherId;
				$rf->toStreamName = $toStreamName;
				$rf->retrieve();
				$rf->save(true);
				$results['from'] = $rf;
			}
		}
		return $results;
	}
	
	/**
	 * Use this function to save a template for a specific stream type and publisher.
	 * @method saveTemplate
	 * @static
	 * @param {string} $streamType
	 * @param {string} $publisherId=''
	 * @param {array} [$overrides=array()]
	 * @param {array} [$overrides.readLevel] override public default readLevel
	 * @param {array} [$overrides.writeLevel] override public default writeLevel
	 * @param {array} [$overrides.adminLevel] override public default adminLevel
	 * @param {array} [$accessLabels=null] Pass labels for which to save access rows.
	 * @param {array} [$accessLevels=array('max','max','max')]
	 *  Pass here the array of readLevel, writeLevel, adminLevel to save in access rows
	 *  (can include strings or numbers, including -1 to not affect the type of access)
	 * @return {Streams_Stream} The template stream
	 */
	static function saveTemplate(
		$streamType,
		$publisherId='',
		$overrides = array(),
		$accessLabels = null,
		$accessLevels = array(40, 40, 40))
	{
		$defaults = Streams_Stream::getConfigField($streamType, 'defaults', Streams_Stream::$DEFAULTS);
		$templateName = $streamType . '/';
		$template = new Streams_Stream();
		$template->publisherId = $publisherId;
		$template->name = $templateName;
		$template->type = "Streams/template";
		$template->retrieve();
		$template->title = $defaults['title'];
		$template->icon = $defaults['icon'];
		$template->readLevel = Q::ifset($overrides, 'readLevel', $defaults['readLevel']);
		$template->writeLevel = Q::ifset($overrides, 'writeLevel', $defaults['writeLevel']);
		$template->adminLevel = Q::ifset($overrides, 'adminLevel', $defaults['adminLevel']);
		$template->save();
		foreach ($accessLabels as $label) {
			$label = Q::interpolate($label, array('app' => Q::app()));
			$access = new Streams_Access();
			$access->publisherId = $publisherId;
			$access->streamName = $templateName;
			$access->ofContactLabel = $label;
			$access->retrieve();
			$access->readLevel = $numeric = Streams_Stream::numericReadLevel($accessLevels[0]);
			$access->writeLevel = Streams_Stream::numericWriteLevel($accessLevels[1]);
			$access->adminLevel = Streams_Stream::numericAdminLevel($accessLevels[2]);
			$access->save();
		}
		return $template;
	}
	
	/**
	 * Use this function to save mutable access for a specific stream type and publisher.
	 * @method saveMutable
	 * @static
	 * @param {string} $streamType
	 * @param {string} $publisherId=''
	 * @param {array} [$accessLabels=null] Pass labels for which to save access rows.
	 *    Otherwise we try to look in Streams/types/$streamType/admins
	 * @param {array} [$accessLevels=array('max','max','max')]
	 *  Pass here the array of readLevel, writeLevel, adminLevel to save in access rows
	 *  (can include strings or numbers, including -1 to not affect the type of access)
	 * @return {Streams_Stream} The template stream
	 */
	static function saveMutable(
		$streamType,
		$publisherId='',
		$accessLabels = null,
		$accessLevels = array(40, 40, 40))
	{
		if (!isset($accessLabels)) {
			$accessLabels = Streams_Stream::getConfigField($streamType, 'admins', array());
		}
		foreach ($accessLabels as $label) {
			$label = Q::interpolate($label, array('app' => Q::app()));
			$access = new Streams_Access();
			$access->publisherId = $publisherId;
			$access->streamName = $streamType . '*';
			$access->ofContactLabel = $label;
			$access->retrieve();
			$access->readLevel = $numeric = Streams_Stream::numericReadLevel($accessLevels[0]);
			$access->writeLevel = Streams_Stream::numericWriteLevel($accessLevels[1]);
			$access->adminLevel = Streams_Stream::numericAdminLevel($accessLevels[2]);
			$access->save();
		}
		return $access;
	}
	
	static function getExtendFieldNames($type, $asOwner = true)
	{
		$classes = Streams::getExtendClasses($type);
		$fieldNames = array('title', 'icon', 'content', 'attributes');
		if ($asOwner) {
			$fieldNames = array_merge($fieldNames, array(
				'readLevel', 'writeLevel', 'adminLevel', 'inheritAccess', 'closedTime'
			));
		}
		foreach ($classes as $k => $v) {
			foreach ($v as $f) {
				$fieldNames[] = $f;
			}
		}
		return $fieldNames;
	}
	
	static function inviteUrl ($token) {
		$baseUrl = Q_Config::get(array('Streams', 'invites', 'baseUrl'), "i");
		return Q_Html::themedUrl("$baseUrl/$token");
	}
	
	static function invitationsPath($invitingUserId)
	{
		$app = Q::app();
		$subpath = Q_Config::get(
			'Streams', 'invites', 'subpath',
			'{{app}}/uploads/Streams/invitations'
		);
		return APP_FILES_DIR
			.DS.Q::interpolate($subpath, @compact('app'))
			.DS.Q_Utils::splitId($invitingUserId);
	}
	
	// Per-request cache. A class property, so persistent servers can reset it.
	protected static $userStreamsTree_p = null;
	protected static $userStreamsTree_previousArr = null;

	/**
	 * Use this function to merge all the files under Streams/userStreams config,
	 * and get descriptions of all potential user streams, indexed by their name.
	 *
	 * After loading all configs, each top-level entry is interpolated using
	 * Q::interpolate($value, $rootArray).
	 *
	 * @method userStreamsTree
	 * @static
	 */
	static function userStreamsTree()
	{

		$arr = Q_Config::get('Streams', 'userStreams', array());
		if (self::$userStreamsTree_p && self::$userStreamsTree_previousArr === $arr) {
			return self::$userStreamsTree_p;
		}
		self::$userStreamsTree_previousArr = $arr;

		self::$userStreamsTree_p = new Q_Tree();
		$app = Q::app();

		foreach ($arr as $k => $v) {
			$PREFIX = ($k === $app ? 'APP' : strtoupper($k).'_PLUGIN');
			$path = constant($PREFIX . '_CONFIG_DIR');
			self::$userStreamsTree_p->load($path . DS . $v);
		}

		// Interpolate each top-level entry
		$communityId = Users::communityId();
		$currentCommunityId = Users::currentCommunityId();
		$loggedInUser = Users::loggedInUser();
		$loggedInUserId = $loggedInUser ? $loggedInUser->id : null;
		$vars = compact(
			'communityId', 'currentCommunityId', 'loggedInUserId'
		);
		$all = self::$userStreamsTree_p->getAll();
		$interp = array();
		foreach ($all as $key => $value) {
			$newKey = Q::interpolate($key, $vars);
			if ($newKey !== $key) {
				self::$userStreamsTree_p->clear($key);
				$interp[$newKey] = $value;
			}
		}
		foreach ($interp as $k => $v) {
			self::$userStreamsTree_p->set($k, $v);
		}
		return self::$userStreamsTree_p;
	}
	
	/**
	 * Generate an invite URL that can be transmitted by QR codes or NFC tags,
	 * containing additional querystring fields such as "u" (userId), "e" (expires)
	 * and "s" which is a signature truncated to have length specified in config
	 * Streams/userInviteUrl/signature/length.
	 * The "sig" may be missing if the Q/internal/secret config is empty.
	 * @param {string} $userId The id of the user for whom to generate this url
	 * @param {string} $appUrl The url to bring the user to, defaults to their profile
	 * @param {string} [$streamName=null] Optional stream
	 * @param {Streams_Invite} [&$invite=null] You can pass a variable reference here
	 *  to be filled with the Streams_Invite object.
	 * @return {string}
	 */
	static function userInviteUrl(
		$userId, 
		$appUrl = null, 
		$streamName = 'Streams/user/profile',
		&$invite = null)
	{
		$expires = time() + Q_Config::get('Streams', 'invites', 'expires', 86400);
		$fields = array(
			'u' => $userId,
			'e' => $expires
		);
		$len = Q_Config::get('Streams', 'invites', 'signature', 'length', 10);
		$fields = Q_Utils::sign($fields, array('s'));
		if (!empty($fields['s'])) {
			$fields['s'] = substr($fields['s'], 0, $len);
		}
		$streamName = 'Streams/user/profile';
		$stream = Streams_Stream::fetch($userId, $userId, $streamName);
		$now = time();
		if (!$stream) {
			$stream = Streams::create($userId, $userId, 'Streams/user/profile', array(
				'name' => $streamName
			));
		}
		if ($stream->getAttribute('userInviteExpires', 0) < $now) {
			$options = isset($appUrl) ? compact('appUrl') : null;
			$ret = $stream->invite(array('token' => true), $options);
			// $invite = $ret['invite']->exportArray();
			$userInviteUrl = $ret['invite']->url();
			$stream->setAttribute('userInviteUrl', $userInviteUrl);
			$stream->setAttribute('userInviteExpires', $expires);
			$stream->changed();
		} else {
			$userInviteUrl = $stream->getAttribute('userInviteUrl');
		}
		return $userInviteUrl . '?' . http_build_query($fields, '', '&');
	}

	/**
	 * Get a bunch of user ids in a given community,
	 * starting with contacts of the logged-in user (if any).
	 * Useful for passing to the Users/list tool, to render
	 * a list of users in a community.
	 * @method userIds
	 * @param {array} [$options=array()]
	 * @param {integer} [$options.limit=100] The maximum number to return
	 * @param {integer} [$options.offset=0] The offfset
	 * @param {string} [$options.communityId=null] The community from which to get stream participants, defaults to main community
	 * @param {string} [$options.experienceId='main'] Can be used to override the name of the experience
	 * @param {Users_User|false} [$options.userId=Users::loggedInUserId()] The user, if any, whose contacts to get
	 * @param {boolean} [$options.includeUser=false] Whether to include the specified user in the list
	 * @param {boolean} [$options.includeCommunities=false] Whether to include community users
	 * @param {boolean} [$options.includeReverseContacts=false] Whether to show users who have you in their contacts already
	 * @param {boolean} [$options.includeFutureUsers=false] Whether to include users who have not yet signed in even once, but who have a custom icon at least
	 * @param {array} [$options.filterByLabels] you can pass an array of roles, user must have at least one
	 * @param {boolean} [$options.customIconsFirst=false] Whether to sort the non-contact users in a way to have the ones with custom photos be listed first.
	 * @param {array} [$options.idPrefixes]
	 * @param {array} [$options.idPrefixes.require] Only return users with this id prefix
	 * @param {array} [$options.idPrefixes.exclude] Exclude users with this id prefix
	 */
	static function userIds($options = array())
	{
		$options = Q::take($options, array(
			'limit' => 100,
			'offset' => 0,
			'communityId' => Users::currentCommunityId(true),
			'experienceId' => 'main',
			'userId' => null,
			'filterByLabels' => array(),
			'includeUser' => false,
			'includeCommunities' => false,
			'includeReverseContacts' => false,
			'includeFutureUsers' => false,
			'customIconsFirst' => false,
			'customIconsOnly' => false,
			'idPrefixes' => array()
		));
		if (isset($options['limit'])) {
			$maxLimit = Q_Config::get('Users', 'people', 'userIds', 'maxLimit', 1000);
			$options['limit'] = min($options['limit'], $maxLimit);
		}

		if (!isset($options['userId'])) {
			$options['userId'] = Users::loggedInUserId();
		}
		if (!isset($options['communityId'])) {
			$options['communityId'] = Users::currentCommunityId(true);
		}
		$criteria = array(
			'p.publisherId' => $options['communityId'],
			'p.streamName' => "Streams/experience/".$options['experienceId'],
			'p.state' => 'participating'
		);
		$orCriteria = null;
		if (!empty($options['idPrefixes']['require'])) {
			$criteria['u.id'] = new Db_Range($options['idPrefixes']['require'], true, false, true);
		} else if (!empty($options['idPrefixes']['exclude'])) {
			$ope = $options['idPrefixes']['exclude'];
			$criteria['u.id <'] = $ope;
			$orCriteria = array('u.id >' => $ope);
		}
		if ($options['filterByLabels']) {
			$criteria['c.label'] = $orCriteria['c.label'] = $options['filterByLabels'];
		}
		if ($options['userId']) {
			$rows = Users_Contact::select('u.id, u.sessionCount, u.icon', 'c')
				->join(Streams_Participant::table(true, 'p'), array(
					'c.contactUserId' => 'p.userId'
				))->join(Users_User::table(true, 'u'), array(
					'c.contactUserId' => 'u.id'
				))->where(array('c.userId' => $options['userId']))
				->andWhere($criteria, $orCriteria)
				// ->groupBy('u.id')
				->orderBy('c.label', false)
				->orderBy('u.sessionCount', false)
				->limit($options['limit'], $options['offset'])
				->fetchDbRows(null, '', 'id');
			if ($options['includeReverseContacts']) {
				$rows2 = Users_Contact::select('u.id, u.sessionCount, u.icon', 'c')
					->join(Streams_Participant::table(true, 'p'), array(
						'c.contactUserId' => 'p.userId'
					))->join(Users_User::table(true, 'u'), array(
						'c.userId' => 'u.id'
					))->where(array('c.contactUserId' => $options['userId']))
					->andWhere($criteria)
					// ->groupBy('u.id')
					->orderBy('c.label', false)
					->orderBy('u.sessionCount', false)
					->limit($options['limit'])
					->fetchDbRows(null, '', 'id');
				$rows = array_merge($rows, $rows2);
			}
		} else {
			$rows = array();
		}
		$contactsCount = count($rows);
		$m = 2;
		$o = 0;
		// try finding more up to 10 times
		for ($i=0; $i<10; ++$i) {
			if (!empty($options['customIconsOnly'])) {
				$temp = array();
				foreach ($rows as $uid => $row) {
					if (Users::isCustomIcon($row->icon)) {
						$temp[$uid] = $row;
					}
				}
				$rows = $temp;
			} elseif (!empty($options['customIconsFirst'])) {
				// sort array with custom icons first
				$temp = array();
				foreach ($rows as $uid => $row) {
					if (Users::isCustomIcon($row->icon)) {
						$temp[$uid] = $row;
					}
				}
				foreach ($rows as $uid => $row) {
					if (empty($temp[$uid])) {
						$temp[$uid] = $row;
					}
				}
				$rows = $temp;
			}

			// filter futureUsers and Community users and current user
			$includeFutureUsers = !empty($options['includeFutureUsers']);
			$includeCommunities = !empty($options['includeCommunities']);
			$temp = array();
			foreach ($rows as $uid => $row) {
				if ($row->sessionCount == 0
				&& (!$includeFutureUsers && !Users::isCustomIcon($row->icon))) {
					continue;	
				}
				if ((!$includeCommunities && Users::isCommunityId($uid))) {
					continue;
				}
				if (empty($options['includeUser']) and $user and $uid === $options['userId']) {
					continue;
				}
				$temp[$uid] = $row;
			}
			$b = count($rows);
			$rows = $temp;
			$c = count($rows);
			if ($c) {
				$m = ceil($b/$c); // try to guess how many might be filtered in the next pass
			}
			if ($c >= $options['limit']) {
				break; // we got enough results to return
			}
			// get multiple times as many rows, since some may be removed
			$rows3 = Streams_Participant::select('u.id, u.sessionCount, u.icon', 'p')
				->join(Users_User::table(true, 'u'), array(
					'p.userId' => 'u.id'
				))
				->join(Users_Contact::table(true, 'c'), array(
					'p.userId' => 'c.contactUserId'
				), "LEFT")
				->where($criteria)
				->orWhere($orCriteria)
				->orderBy('c.label', false)
				->orderBy('u.sessionCount', false)
				->orderBy('p.insertedTime', false)
				->limit(
					$options['limit'] * $m - $contactsCount,
					$o + max(0, $options['offset'] - $contactsCount)
				)
				->caching(true)
				->fetchDbRows(null, '', 'id');
			if (empty($rows3)) {
				break; // no more userIds are coming by
			}
			$o += count($rows3);
			$rows = array_merge($rows, $rows3);
		}
		$userIds = array_slice(array_keys($rows), 0, $options['limit']);
		$userIds = Q::event('Users/filter/users', array(
			'from' => 'Streams::userIds'
		), 'after', false, $userIds);
		return $userIds;
	}
	
	protected static function afterFetchExtended($publisherId, $streams)
	{
		if (!$streams) return;
		$classes = array();
		$rows = array();
		$streamNamesByType = array();
		foreach ($streams as $stream) {
			if (!$stream) continue;
			$streamNamesByType[$stream->type][] = $stream->name;
		}
		$classes = array();
		foreach ($streams as $stream) {
			if (!$stream) continue;
			$type = $stream->type;
			if (!isset($classes[$type])) {
				$classes[$type] = Streams::getExtendClasses($type);
				foreach ($classes[$type] as $className => $fieldNames) {
					$rows[$className] = call_user_func(array($className, 'select'))
						->where(array(
							'publisherId' => $publisherId,
							'streamName' => $streamNamesByType[$type]
						))->fetchDbRows(null, '', 'streamName');
				}
			}
		}
		foreach ($streams as $stream) {
			if (!$stream) continue;
			$streamName = $stream->name;
			foreach ($classes[$stream->type] as $className => $fieldNames) {
				if (empty($rows[$className][$streamName])) continue;
				foreach ($fieldNames as $f) {
					if (!isset($rows[$className][$streamName])) continue;
					$stream->$f = $rows[$className][$streamName]->$f;
				}
				$stream->wasModified(false);
				$row = $stream->rows[$className] = $rows[$className][$streamName];
				$row->set('Streams_Stream', $stream);
				$stream->set($className, $row);
			}
		}
	}
	
	private static function messageTotals($publisherId, $name, $options, $streams)
	{
		if (empty($options['withMessageTotals'])) {
			return $streams;
		}
		$infoForTotals = array();
		if (isset($options['withMessageTotals']['*'])) {
			$trows = Streams_MessageTotal::select()->where(array(
				'publisherId' => $publisherId,
				'streamName' => $name,
				'messageType' => $options['withMessageTotals']['*']
			))->fetchDbRows();
			unset($options['withMessageTotals']['*']);
		} else {
			$trows = array();
		}
		foreach ($options['withMessageTotals'] as $n => $mt) {
			if (!$mt) {
				continue;
			}
			if (!is_array($mt)) {
				$mt = array($mt);
			}
			ksort($mt);
			$frows = Streams_MessageTotal::select()->where(array(
				'publisherId' => $publisherId,
				'streamName' => $n,
				'messageType' => $mt
			))->fetchDbRows();
			$trows = array_merge($trows, $frows);
		}
		foreach ($streams as $s) {
			if (!$s->testReadLevel('messages')) {
				continue;
			}
			$messageTotals = array();
			foreach ($trows as $row) {
				if ($row->streamName === $s->name) {
					$messageTotals[$row->messageType] = $row->messageCount;
				}
			}
			$s->set('messageTotals', $messageTotals);
		}
		return $streams;
	}

	/**
	 * Get info about relations TO streams
	 * @method relatedToTotals
	 * @static
	 * @param {string} $publisherId Stream publisher id
	 * @param {string|array} $name Stream name or array of names
	 * @param {array} $options Can be:
	 *	 array('withRelatedToTotals' => array('streamName' => true)) for all rows
	 *	 array('withRelatedToTotals' => array('streamName' => array('relationType', ...))) for particular rows
	 * @return {array} Returns array('relationType_1' => array('fromStreamType' => relationCount), 'relationType_2' => ...)
	*/
	private static function relatedToTotals($publisherId, $name, $options, $streams)
	{
		$options = Q::ifset($options, 'withRelatedToTotals', null);
		if (empty($options) || !is_array($options)) {
			return $streams;
		}

		$infoForTotals = array();
		if ($options === true){
			$trows = Streams_RelatedToTotal::select()->where(array(
				'toPublisherId' => $publisherId,
				'toStreamName' => $name
			))->fetchDbRows();
		} elseif (isset($options['*'])) {
			$trows = Streams_RelatedToTotal::select()->where(array(
				'toPublisherId' => $publisherId,
				'toStreamName' => $name,
				'relationType' => $options['*']
			))->fetchDbRows();
			unset($options['*']);
		} else {
			$trows = array();
		}
		foreach ($options as $n => $mt) {
			if (!$mt) {
				continue;
			}
			if (!is_array($mt)) {
				$mt = array($mt);
			}
			ksort($mt);
			if ($mt === array(true)) { // all relations
				$frows = Streams_RelatedToTotal::select()->where(array(
					'toPublisherId' => $publisherId,
					'toStreamName' => $n
				))->fetchDbRows();
			} else { // particular relations
				$frows = Streams_RelatedToTotal::select()->where(array(
					'toPublisherId' => $publisherId,
					'toStreamName' => $n,
					'relationType' => $mt
				))->fetchDbRows();
			}
			$trows = array_merge($trows, $frows);
		}

		foreach ($streams as $s) {
			if (!$s->testReadLevel('relations')) {
				continue;
			}
			$relatedToTotals = array();
			foreach ($trows as $row) {
				if ($row->toStreamName !== $s->name) {
					continue;
				}

				$relatedToTotals[$row->relationType][$row->fromStreamType] = $row->relationCount;
			}
			$s->set('relatedToTotals', $relatedToTotals);
		}
		return $streams;
	}

	/**
	 * Get info about relations FROM streams
	 * @method relatedFromTotals
	 * @static
	 * @param {string} $publisherId Stream publisher id
	 * @param {array} $options Can be:
	 *	 array('withRelatedFromTotals' => array('streamName' => true)) for all rows
	 *	 array('withRelatedFromTotals' => array('streamName' => array('relationType', ...))) for particular rows
	 * @return {array} Returns array('relationType_1' => array('fromStreamType' => relationCount), 'relationType_2' => ...)
	*/
	private static function relatedFromTotals($publisherId, $name, $options, $streams)
	{
		$options = Q::ifset($options, 'withRelatedFromTotals', null);
		if (empty($options) || !is_array($options)) {
			return $streams;
		}

		$infoForTotals = array();
		if ($options === true){
			$trows = Streams_RelatedFromTotal::select()->where(array(
				'fromPublisherId' => $publisherId,
				'fromStreamName' => $name
			))->fetchDbRows();
		} elseif (isset($options['*'])) {
			$trows = Streams_RelatedFromTotal::select()->where(array(
				'fromPublisherId' => $publisherId,
				'fromStreamName' => $name,
				'relationType' => $options['*']
			))->fetchDbRows();
			unset($options['*']);
		} else {
			$trows = array();
		}
		foreach ($options as $n => $mt) {
			if (!$mt) {
				continue;
			}
			if (!is_array($mt)) {
				$mt = array($mt);
			}
			ksort($mt);
			if ($mt === array(true)) { // all relations
				$frows = Streams_RelatedFromTotal::select()->where(array(
					'fromPublisherId' => $publisherId,
					'fromStreamName' => $n
				))->fetchDbRows();
			} else { // particular relations
				$frows = Streams_RelatedFromTotal::select()->where(array(
					'fromPublisherId' => $publisherId,
					'fromStreamName' => $n,
					'relationType' => $mt
				))->fetchDbRows();
			}
			$trows = array_merge($trows, $frows);
		}

		foreach ($streams as $s) {
			if (!$s->testReadLevel('relations')) {
				continue;
			}
			$relatedFromTotals = array();
			foreach ($trows as $row) {
				if ($row->fromStreamName !== $s->name) {
					continue;
				}

				$relatedFromTotals[$row->relationType][$row->toStreamType] = $row->relationCount;
			}
			$s->set('relatedFromTotals', $relatedFromTotals);
		}
		return $streams;
	}
	/**
	 * Get or create interest stream
	 * @method getInterest
	 * @static
	 * @param {string} $title Stream title which will convert to stream name
	 * @param {string} $publisherId If null, set to main community id Users::communityId()
	 * @return {Streams_Stream}
	 */
	static function getInterest ($title, $publisherId = null) {
		$streamName = 'Streams/interest/' . Q_Utils::normalize(str_replace(array("'", '"'), '', trim($title)));
		$publisherId = $publisherId ?: Users::communityId();

		$stream = Streams_Stream::fetch(null, $publisherId, $streamName);
		if ($stream) {
			return $stream;
		}

		$parts = array_map('trim', explode(":", $title));
		if (sizeof($parts) > 1) {
			$title = $parts[0].": ".$parts[1];
		}

		// Check if interest in the list of interests defined in app by file files/Streams/interests/<communityId>/en.json and allow to create this stream for common user
		// doesn't listed interests can be created by admins
		$tree = new Q_Tree();
		$tree->load("files/Streams/interests/".Users::communityId()."/".Q_Text::basename().".json");
		$interests = $tree->getAll();
		$arr = Q::ifset($interests, $parts[0], array());
		$skipAccess = false;
		foreach ($arr as $section => $list) {
			$c = isset($section[0]) ? $section[0] : '';
			if ($c === '@' or $c === '#') {
				continue;
			}
			if (isset($list[$parts[1]])) {
				$skipAccess = true;
				break;
			}
		}
		if (!$stream) {
			$stream = Streams::create(null, $publisherId, 'Streams/interest', array(
				'name' => $streamName,
				'title' => $title,
				'icon' => 'Streams/interest/default'
			), array(
				'skipAccess' => $skipAccess
			));
		}
		if (is_dir(APP_WEB_DIR.DS."plugins".DS."Streams".DS."img".DS."icons".DS.$streamName)) {
			$stream->icon = $streamName;
		} else {
			$t = strtolower($title);
			$t = str_replace(':', ' ', $t);
			$t = trim(preg_replace('/\s+/', ' ', $t));
			$keywords = explode(' ', $t);
			$data = null;
			while (sizeof($keywords)) {
				$subpath = "Streams/interest/".strtolower(implode("_", $keywords));
				if (is_dir(STREAMS_PLUGIN_FILES_DIR.DS."Streams".DS."icons".DS.$subpath)) {
					$stream->icon = $subpath;
					break;
				}

				try {
					$data = Q_Image::pixabay(strtolower(implode(" ", $keywords)), array(
						'orientation' => 'horizontal',
						'min_width' => '500',
						'safesearch' => 'true',
						'image_type' => 'photo'
					), true);
				} catch (Exception $e) {
					Q::log("Exception during Streams/interest post: " . $e->getMessage());
					$data = null;
				}
				if (!empty($data)) {
					break;
				}
				array_pop($keywords);
			}
			$subpath = Q_Utils::splitId($publisherId, 3, '/')
				.'/'.$streamName."/icon/".time();
			if ($data) {
				$params = array(
					'data' => $data,
					'path' => 'Q/uploads/Streams',
					'subpath' => $subpath,
					'save' => 'Streams/interest',
					'skipAccess' => true
				);
				Q_Image::save($params);
				$stream->icon = '{{baseUrl}}/Q/uploads/Streams/' . $subpath;
			}
		}
		$stream->changed();
		return $stream;
	}

	/**
	 * Get the directory to upload files into, for a stream.
	 * @method uploadsDirectory
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @return {string}
	 */
	static function uploadsDirectory($publisherId, $streamName)
	{
		$splitId = Q_Utils::splitId($publisherId);
		$sn = implode(DS, explode('/', $streamName));
		$path = APP_WEB_DIR . DS . 'Q' . DS . 'uploads' . DS . 'Streams';
		if ($realpath = realpath($path)) {
			$path = $realpath;
		}
		$subpath = $splitId . DS . $sn;
		return $path . DS . $subpath;
	}

	/**
	 * Get the directory to import the icon into, for a stream.
	 * Use this with Users::importIcon().
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @param {string} [$extra] You can pass time() here or something,
	 *  if you don't want to overwrite old values. It will append to the directory path.
	 * @return {string}
	 */
	static function iconDirectory($publisherId, $streamName, $extra = null)
	{
		$splitId = Q_Utils::splitId($publisherId);
		$sn = implode(DS, explode('/', $streamName));
		$path = APP_WEB_DIR . DS . 'Q' . DS . 'uploads' . DS . 'Streams';
		if ($realpath = realpath($path)) {
			$path = $realpath;
		}
		$subpath = $splitId . DS . $sn . DS . 'icon';
		if ($extra) {
			$subpath .= DS . $extra;
		}
		return $path . DS . $subpath;
	}

	/**
	 * Remove streams from the system, including all related rows
	 * and their upload directories under Q/uploads/Streams.
	 * @method remove
	 * @static
	 * @param {string} $publisherId
	 * @param {string|array} $streamNames
	 */
	static function remove($publisherId, $streamNames)
	{
		if (is_string($streamNames)) {
			$streamNames = array($streamNames);
		}

		$params = @compact('publisherId', 'streamNames');
		
		/**
		 * @event Streams/remove {before}
		 * @param {string} $publisherId
		 * @param {string} $streamNames
		 */
		Q::event("Streams/remove", $params, 'before');

		$db = self::db();
		$fieldsRelatedToStreams = array(
			array("publisherId", "streamName"),
			array("toPublisherId", "toStreamName"),
			array("fromPublisherId", "fromStreamName")
		);
		$tables = $db->rawQuery('SHOW TABLES')->fetchAll();
		foreach ($tables as $table) {
			$tableName = $table[0];
			$fields = $db->rawQuery("SHOW COLUMNS FROM ".$tableName)->execute()->fetchAll(PDO::FETCH_ASSOC);
			foreach ($fieldsRelatedToStreams as $fieldsRelatedToStream) {
				$matchAmount = 0;
				foreach ($fields as $field) {
					$fieldName = $field["Field"];
					if (!in_array($fieldName, $fieldsRelatedToStream)) {
						continue;
					}

					$matchAmount++;
				}

				if ($matchAmount == count($fieldsRelatedToStream)) {
					$query = "delete from ".$tableName." where ".$fieldsRelatedToStream[0]."='".$publisherId."' and ".$fieldsRelatedToStream[1]." in ('".implode("','", $streamNames)."')";
					$db->rawQuery($query)->execute();
				}
			}
		}

		Streams_Stream::delete()
			->where(array('publisherId' => $publisherId, 'name' => $streamNames))
			->execute();

		foreach ($streamNames as $streamName) {
			Q_Utils::rmdir(self::uploadsDirectory($publisherId, $streamName));
		}
		
		/**
		 * @event Streams/remove {after}
		 * @param {string} $publisherId
		 * @param {string} $streamNames
		 */
		Q::event("Streams/remove", $params, 'after');
	}

	/**
	 * Converts the publisherId and the first 24 characters of
	 * an ID that is typically used as the final segment in a streamName
	 * to a hex string starting with "0x" representing a uint256 type.
	 * Both inputs are padded by 0's on the right in the hex string.
	 * For example Streams::toHexString("abc", "def") returns
	 * 0x6162630000000000646566000000000000000000000000000000000000000000
	 * while Streams::toHexString("abc/123", "def") returns
	 * 0x616263000000007b646566000000000000000000000000000000000000000000
	 * @param {string} $publisherId Takes the first 8 ASCII characters.
	 *  If the $publisherId contains a slash, then the last part is interpreted as an unsigned integer up to 255,
	 *  and determines the 15th and 16th hexit in the string. This is typically used for "seriesId" under a publisher.
	 * @param {string|integer} $streamId Takes the next 24 ASCII characters, or an unsigned integer up to PHP_INT_MAX
	 * @param {boolean} [$isNotNumeric=null] Set to true to encode $streamId as an ASCII string, even if it is numeric
	 * @return {string} A hex string starting with "0x..." followed by 16 hexits and then 48 hexits.
	 */
	static function toHexString($publisherId, $streamId, $isNotNumeric = null)
	{
		$parts = explode('/', $publisherId);
		$seriesId = null;
		$publisherHex = Q_Utils::asc2hex(substr($publisherId, 0, 8));
		$hexFirstPart = str_pad($publisherHex, 16, '0', STR_PAD_RIGHT);
		if (count($parts) > 1) {
			list($publisherId, $seriesId) = $parts;
			if ($seriesId > 255 || $seriesId < 0
			|| floor($seriesId) != $seriesId) {
				throw new Q_Exception_WrongValue(array(
					'field' => 'seriesId',
					'range' => 'integer 0-255'
				));
			}
			$hexFirstPart = substr($hexFirstPart, 0, 14)
				. str_pad(dechex($seriesId), 2, '0', STR_PAD_LEFT);
		}
		if (!$isNotNumeric and is_numeric($streamId)) {
			$streamHex = dechex($streamId);
			$pad = STR_PAD_LEFT;
		} else {
			$streamHex = Q_Utils::asc2hex(substr($streamId, 0, 24));
			$pad = STR_PAD_RIGHT;
		}
		$hexSecondPart = str_pad($streamHex, 48, '0', $pad);
		return "0x$hexFirstPart$hexSecondPart";
	}

	/**
	 * Converts a string previously generated with toHexString
	 * back to the publisherId and up to the first 16 characters
	 * of the streamId.
	 * @param {string} $hexString Should start with "0x"
	 * @param {bool} [$hasSeriesId=false] Set to true if it was produced with a seriesId,
	 *  so publisherId will be recovered in the form "abcdefg/123".
	 *  Note that it will be missing the last letter of the true publisherId,
	 *  so you may have to use a Db_Range when using it in database queries.
	 * @param {boolean} [$urlencoded] Whether to return a urlencoded string,
	 *  to handle leading zeros in the string
	 * @return {array} Assign to list($publisherId, $streamIdPrefix)
	 */
	static function fromHexString(
		$hexString, 
		$hasSeriesId = false, 
		$urlencoded = false
	) {
		if (substr($hexString, 0, 2) === '0x') {
			$hexString = substr($hexString, 2);
		}
		if ($hasSeriesId) {
			$publisherHex = substr($hexString, 0, 14);
			$seriesHex = substr($hexString, 14, 2);
			$seriesId = hexdec($seriesHex);
		} else {
			$publisherHex = substr($hexString, 0, 16);
		}
		$streamHex = substr($hexString, 16);
		$publisherId = Q_Utils::hex2asc($publisherHex);
		$streamIdPrefix = $urlencoded 
			? Q_Utils::hex2urlencoded($streamHex)
			: Q_Utils::hex2asc($streamHex);
		if ($hasSeriesId) {
			$publisherId = "$publisherId/$seriesId";
		}
		return array($publisherId, $streamIdPrefix);
	}

	/**
	 * Imports an icon and sets $stream->icon to the new icon's url.
	 * @method importIcon
	 * @static
	 * @param {string} $publisherId
	 * @param {string} $streamName
	 * @param {string|array} $sources - URL of an image (fetched through Q_Fetch:
	 *   http/https, public targets only), or, with allowPath, path to a local
	 *   image file; or an array of these keyed by size
	 * @param {string} [$save] - name of config under Q/image/sizes
	 * @param {array} [$options=array]
	 * @param {boolean} [$options.skipAccess=false]
	 * @param {boolean} [$options.allowPath=false] - read a source without a URL
	 *   scheme as a local file. Only a trusted caller sets this, for a path it
	 *   produced itself (such as a Q_Fetch::toTempFile() result), never for a
	 *   value from request input. Otherwise such a source is skipped.
	 */
	static function importIcon($publisherId, $streamName, $sources, $save="Streams/icon", $options = array())
	{
		if (is_string($sources)) {
			$sources = array('' => $sources);
		}

		// sort by area if keys are sizes like "80x80"
		Q_Utils::sortKeysByArea($sources);
		$sources = array_reverse($sources, true); // biggest first

		foreach ($sources as $basename => $imageURL) {
			if (!is_string($imageURL) || $imageURL === '') {
				continue;
			}
			// A URL (often a member's or a third party's) is fetched only
			// through Q_Fetch: http/https, public targets, re-checked on
			// every redirect (ro#1034). Anything with a scheme is a URL, so
			// file://, php:// and other stream wrappers are never opened.
			// A path is read as a file only when the caller opts in with
			// allowPath, so a future caller that forwards request
			// input cannot turn it into a local file read.
			$data = null;
			if (preg_match('#^[a-z][a-z0-9+.-]*:#i', $imageURL)) {
				try {
					$response = Q_Fetch::get($imageURL, array('maxBytes' => 5242880));
					if ($response['status'] === 200 && !$response['truncated']) {
						$data = $response['body'];
					}
				} catch (Exception $e) {
					Q::log("Streams::importIcon: " . $e->getMessage());
				}
			} else if (!empty($options['allowPath']) && is_file($imageURL)) {
				$data = file_get_contents($imageURL);
			}

			if (!$data || !@imagecreatefromstring($data)) {
				continue;
			}

			$subpath = Q_Utils::splitId($publisherId, 3, '/') . "/{$streamName}/icon/" . time();
			$result = Q_Image::save(array(
				'data' => $data,
				'path' => "Q/uploads/Streams",
				'subpath' => $subpath,
				'save' => $save,
				'skipAccess' => !empty($options['skipAccess'])
			));

			if (!empty($result)) {
				$url = $result[''];
				$stream = Streams::fetchOne($publisherId, $publisherId, $streamName);
				$stream->icon = Q_Valid::url($url) ? $url : '{{baseUrl}}/' . $url;
				$stream->save();
				return $subpath;
			}
		}

		return null;
	}

	/**
	 * Check if an icon is custom or whether it's been automatically generated
	 * @method isCustomIcon
	 * @static
	 * @param {String} $icon
	 * @return {boolean}
	 */
	static function isCustomIcon ($icon) {
		if (!$icon) {
			return false;
		}
		return strpos($icon, '/Q/uploads/Streams/') !== false;
	}

	static private function _fields()
	{
		$fields = array(
			'Streams' => array(
				'Stream' => 'name',
				'Message' => 'streamName',
				'MessageTotal' => 'streamName',
				'RelatedTo' => array('toStreamName', 'fromStreamName'),
				'RelatedToTotal' => 'toStreamName',
				'RelatedFrom' => array('toStreamName', 'fromStreamName'),
				'RelatedFromTotal' => 'fromStreamName',
				'Participant' => 'streamName',
				'Subscription' => 'streamName',
				'SubscriptionRule' => 'streamName',
				'Notification' => 'streamName',
				'Request' => 'streamName',
				'Invite' => 'streamName',
				'Task' => 'streamName'
			)
		);
		$publisherIdFields = array(
			'Streams' => array(
				'RelatedTo' => array('toPublisherId', 'fromPublisherId'),
				'RelatedToTotal' => array('toPublisherId'),
				'RelatedFrom' => array('toPublisherId', 'fromPublisherId'),
				'RelatedFromTotal' => array('fromPublisherId')
			)
		);
		return array($fields, $publisherIdFields);
	}

	/**
	 * Call this method to delete a bunch of streams from tables
	 * This should delete them from many tables of the Streams plugin.
	 * Also, other plugins can add a hook to create their own updates.
	 * @method deleteStreams
	 * @static
	 * @param {array} $criteria array of (publisherId => streamNames) arrays
	 * @param {array} [$options=array()]
	 * @param {boolean} [$options.accumulateErrors=false] set to true to keep going
	 *  even if an update fails, accumulating errors
	 * @return {array} any errors that have accumulated, if accumulateErrors is true, otherwise empty array
	 */
	static function deleteStreams(array $criteria, array $options = array())
	{
		$chunkSize = 100;
		$transactionKey = Q_Utils::randomString(10);
		$errors = array();
		Streams_Stream::begin(null, $transactionKey)->execute();
		// can be rolled back on any exception
		list($fields, $publisherIdFields) = self::_fields();
		foreach ($fields as $Connection => $f1) {
			foreach ($f1 as $Table => $fields2) {
				if (!is_array($fields2)) {
					$fields2 = array($fields2);
				}
				$ClassName = $Connection . '_' . $Table;
				foreach ($fields2 as $i => $field) {
					$publisherIdField = Q::ifset($publisherIdFields, $Connection, $Table, $i, 'publisherId');
					foreach ($criteria as $publisherId => $streamNames) {
						try {
							$c = array();
							foreach ($streamNames as $streamName) {
								$c[] = array($publisherId, $streamName);
							}
							call_user_func(array($ClassName, 'delete'))
							->where(array(
								"$publisherIdField,$field" => $c
							))->execute();
						} catch (Exception $e) {
							if (!empty($options['accumulateErrors'])) {
								$errors[] = $e;
							} else {
								throw $e;
							}
						}
					}
				}
			}
		}
		$params = array_merge(@compact(
			'criteria', 'fields', 'publisherIdFields'
		), $options);
		$params['errors'] =& $errors;
		/**
		 * Gives any plugin or app a chance to update stream names in its own tables
		 * @event Streams/updateStreamNames
		 * @param {array} $publisherId
		 * @param {array} $updates an array of (oldStreamName => newStreamName) pairs
		 * @param {boolean} [$accumulateErrors=false] if true, accumulate errors and keep going
		 * @param {boolean} [$errors=array()] reference to an array to push errors here
		 */
		Q::event('Streams/deleteStreams', $params, 'after');
		Streams_Stream::commit($transactionKey)->execute();
		return $errors;
	}

	/**
	 * Call this method to update names of one or more streams.
	 * This should update them in many tables of the Streams plugin.
	 * Also, other plugins can add a hook to create their own updates.
	 * @method updateStreamNames
	 * @static
	 * @param {array} $updates pairs of (oldStreamName => newStreamName)
	 * @param {array} [$options=array()]
	 * @param {boolean} [$options.accumulateErrors=false] set to true to keep going
	 *  even if an update fails, accumulating errors
	 * @param {string|array} [$publisherId=null] can be used to limit to only streams by certain publishers
	 * @param {string} [$newPublisherId=null] set a new publisherId for the streams, in addition to name
	 * @return {array} any errors that have accumulated, if accumulateErrors is true, otherwise empty array
	 */
	static function updateStreamNames(array $updates, $options = array())
	{
		$chunkSize = 100;
		$chunks = array_chunk($updates, $chunkSize, true);
		$transactionKey = Q_Utils::randomString(10);
		$errors = array();
		Streams_Stream::begin(null, $transactionKey)->execute();
		// can be rolled back on any exception
		list($fields, $publisherIdFields) = self::_fields();
		foreach ($fields as $Connection => $f1) {
			foreach ($f1 as $Table => $fields2) {
				if (!is_array($fields2)) {
					$fields2 = array($fields2);
				}
				$ClassName = $Connection . '_' . $Table;
				foreach ($fields2 as $i => $field) {
					$publisherIdField = Q::ifset($publisherIdFields, $Connection, $Table, $i, 'publisherId');
					foreach ($chunks as $chunk) {
						$criteria = array($field => array_keys($chunk));
						if (isset($options['publisherId'])) {
							$criteria[$publisherIdField] = $options['publisherId'];
						}
						try {
							$values = Db_Expression::interpolateArray($chunk, array(
								'publisherId' => $publisherIdField
							));
							$changes = array($field => $values);
							if (!empty($options['newPublisherId'])) {
								$changes[$publisherIdField] = $options['newPublisherId'];
							}
							call_user_func(array($ClassName, 'update'))
							->set($changes)
							->where($criteria)
							->execute();
						} catch (Exception $e) {
							if (!empty($options['accumulateErrors'])) {
								$errors[] = $e;
							} else {
								throw $e;
							}
						}
					}
				}
			}
		}
		$params = array_merge(@compact(
			'updates', 'chunks', 'fields', 'publisherIdFields'
		), $options);
		$params['errors'] =& $errors;
		/**
		 * Gives any plugin or app a chance to update stream names in its own tables
		 * @event Streams/updateStreamNames
		 * @param {array} $publisherId
		 * @param {array} $updates an array of (oldStreamName => newStreamName) pairs
		 * @param {boolean} [$accumulateErrors=false] if true, accumulate errors and keep going
		 * @param {boolean} [$errors=array()] reference to an array to push errors here
		 */
		Q::event('Streams/updateStreamNames', $params, 'after');
		Streams_Stream::commit($transactionKey)->execute();
		return $errors;
	}

    /**
     * Returns the parsed ontology array from a module's config/ontology.json,
     * or null if the module doesn't ship one.
     *
     * Uses Q_Tree to parse the file — handles comment stripping, trailing
     * commas, and Q_Cache integration. Repeat calls hit Q_Tree's internal
     * cache.
     *
     * @method ontology
     * @static
     * @param {string} $moduleName  Plugin name (e.g. "Streams", "Safebox")
     *                              or app name (matches Q::app()).
     * @return {array|null}  Parsed ontology, or null if the module doesn't
     *   ship one or isn't loaded. Returns null silently — does not throw
     *   on missing file.
     * @throws {Q_Exception_InvalidInput}  If the file exists but Q_Tree
     *   can't parse it as JSON.
     */
    static function ontology($moduleName)
    {
        if (!is_string($moduleName) || $moduleName === '') {
            throw new Q_Exception_RequiredField(array('field' => 'moduleName'));
        }
        $dirname = ($moduleName === Q::app())
            ? APP_CONFIG_DIR
            : Q::pluginDir($moduleName, 'CONFIG');
        if (!$dirname) {
            return null;
        }
        $filename = $dirname . DS . 'ontology.json';
        if (!file_exists($filename)) {
            return null;
        }
        // dontThrow=false: if the file exists but is malformed JSON,
        // we want the Q_Exception_InvalidInput to surface so authors
        // see exactly which file is broken.
        $tree = Q_Tree::createAndLoad($filename);
        return $tree->getAll();
    }

	/**
	 * @property $fetch
	 * @static
	 * @type array
	 * @protected
	 */
	protected static $fetch = array();
	/**
	 * @property $cache
	 * @static
	 * @type array
	 */
	static $cache = array();
	/**
	 * @property $requestedPublisherId_override
	 * @static
	 * @type string
	 */
	static $requestedPublisherId_override = null;
	/**
	 * @property $requestedName_override
	 * @static
	 * @type string
	 */
	static $requestedName_override = null;
	static $beingSaved = null;
	static $beingSavedQuery = null;
	static $arePublic = array();
	/**
	 * You can set this to true to prevent caching for a while,
	 * e.g. during installer scripts, but make sure to set it back to false when done.
	 * @property $dontCache
	 * @static
	 * @type string
	 */
	static $dontCache = false;

	/**
	 * @property $relationTransitions
	 * @static
	 * @type array
	 * @protected
	 */
	protected static $relationTransitions = array();
}