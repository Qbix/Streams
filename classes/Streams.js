"use strict";
/*jshint node:true */
/**
 * Streams model
 * @module Streams
 * @main Streams
 */
var Q = require('Q');
var fs = require('fs');
var path = require('path');
var child_process = require('child_process');

/**
 * Static methods for the Streams model
 * @class Streams
 * @extends Base.Streams
 * @static
 */
function Streams() { }
module.exports = Streams;

var Base_Streams = require('Base/Streams');
Q.mixin(Streams, Base_Streams);


/*
 * This is where you would place all the static methods for the models,
 * the ones that don't strongly pertain to a particular row or table.
 * Just assign them as methods of the Streams object.
 
 * * * */

if (!Q.plugins.Users) {
	throw new Q.Exception("Streams: Users plugin is required");
}

var util = require('util');
var Db = Q.require('Db');
var Users = Q.require('Users');
var socket = null;

Q.makeEventEmitter(Streams);

/**
 * Read levels
 * @property READ_LEVEL
 * @type Object
 */
/**
 * Can't see the stream
 * @property READ_LEVEL.none
 * @type integer
 * @default 0
 * @final
 */
/**
 * Can see icon and title
 * @property READ_LEVEL.see
 * @type integer
 * @default 10
 * @final
 */
/**
 * Can see teaser:Streams/.. attributes
 * @property READ_LEVEL.teaser
 * @type integer
 * @default 15
 * @final
 */
/**
 * Can see relations to other streams
 * @property READ_LEVEL.relations
 * @type integer
 * @default 20
 * @final
 */
/**
 * Can see the stream's content
 * @property READ_LEVEL.content
 * @type integer
 * @default 23
 * @final
 */
/**
 * Can see most of the stream's fields
 * @property READ_LEVEL.fields
 * @type integer
 * @default 25
 * @final
 */
/**
 * Can see participants in the stream
 * @property READ_LEVEL.participants
 * @type integer
 * @default 30
 * @final
 */
/**
 * Can play stream in a player
 * @property READ_LEVEL.messages
 * @type integer
 * @default 35
 * @final
 */
/**
 * Can see other users' play receipts
 * @property READ_LEVEL.receipts
 * @type integer
 * @default 35
 * @final
 */
/**
 * Max read level
 * @property READ_LEVEL.max
 * @type integer
 * @default 40
 * @final
 */
Streams.READ_LEVEL = {
	'none':			0,		// can't see the stream
	'see':			10,		// can see icon and title
	'teaser':		15, 	// can see teaser:Streams/.. attributes
	'relations':	20,		// can see relations to other streams
	'content':		23,		// can see the stream's content
	'fields':		25,		// can see most of the stream's fields
	'participants':	30,		// can see participants in the stream
	'messages':		35,		// can play stream in a player
	'receipts':     40, 	// can see other users' play receipts
	'max':      	40  	// max read level
};
/**
 * Write levels
 * @property WRITE_LEVEL
 * @type Object
 */
/**
 * Cannot affect stream or participants list
 * @property WRITE_LEVEL.none
 * @type integer
 * @default 0
 * @final
 */
/**
 * Can become a participant, chat, and leave
 * @property WRITE_LEVEL.join
 * @type integer
 * @default 10
 * @final
 */
/**
 * Can vote for a relation message posted to the stream.
 * @property WRITE_LEVEL.vote
 * @type integer
 * @default 13
 * @final
 */
/**
 * Can post messages, but manager must approve
 * @property WRITE_LEVEL.suggest
 * @type integer
 * @default 15
 * @final
 */
/**
 * Can send ephemeral payloads to the stream to be broadcast
 * @property WRITE_LEVEL.ephemeral
 * @type integer
 * @default 16
 * @final
 */
/**
 * Can contribute to the stream (e.g. "join the stage")
 * @property WRITE_LEVEL.contribute
 * @type integer
 * @default 18
 * @final
 */
/**
 * Can fork the stream, to make progress on a fork
 * @property $WRITE_LEVEL.fork
 * @type integer
 * @default 19
 * @final
 */
/**
 * Can post durable messages which appear immediately
 * @property WRITE_LEVEL.messages
 * @type integer
 * @default 20
 * @final
 */
/**
 * Can post messages relating other streams to this one
 * @property WRITE_LEVEL.relate
 * @type integer
 * @default 23
 * @final
 */
/**
 * Can update weights and relations directly, and unrelate
 * @property WRITE_LEVEL.relations
 * @type integer
 * @default 25
 * @final
 */
/**
 * Can post messages to edit stream content immediately
 * @property WRITE_LEVEL.edit
 * @type integer
 * @default 30
 * @final
 */
/**
 * Can post a message requesting to close the stream
 * @property WRITE_LEVEL.closePending
 * @type integer
 * @default 35
 * @final
 */
/**
 * Don't delete, just prevent any new changes to stream
 * however, joining and leaving is still ok
 * @property WRITE_LEVEL.close
 * @type integer
 * @default 40
 * @final
 */
/**
 * Max write level
 * @property WRITE_LEVEL.max
 * @type integer
 * @default 40
 * @final
 */
Streams.WRITE_LEVEL = {
	'none':			0,		// cannot affect stream or participants list
	'join':			10,		// can become a participant, chat, and leave
	'vote':         13,		// can vote for a relation message posted to the stream
	'suggest':	    15,		// can suggest actions, but manage must approve
	'ephemeral':    16, 	// can send ephemeral payloads to the stream to be broadcast
	'contribute':   18,		// can contribute to the stream (e.g. "join the stage")
	'fork':         19,		// can contribute to the stream (e.g. "join the stage")
	'post':			20,		// can post durable messages which take effect immediately
	'relate':       23,		// can relate other streams to this one
	'relations':    25,		// can update weights and relations directly
	'edit':			30,		// can edit stream content immediately
	'closePending':	35,		// can post a message requesting to close the stream
	'close':		40,		// don't delete, just prevent any new changes to stream
							// however, joining and leaving is still ok
	'max':      	40 		// max write level
};
/**
 * Admin levels
 * @property ADMIN_LEVEL
 * @type Object
 */
/**
 * Cannot do anything related to admin / users
 * @property ADMIN_LEVEL.none
 * @type integer
 * @default 0
 * @final
 */
/**
 * Can prove things about the stream's content or participants
 * @property ADMIN_LEVEL.tell
 * @type integer
 * @default 10
 * @final
 */
/**
 * Can share the stream's actual content with others
 * @property $ADMIN_LEVEL.share
 * @type integer
 * @default 15
 * @final
 */
/**
 * Able to create invitations for others, granting access
 * and permissions up to what they themselves have
 * @property ADMIN_LEVEL.invite
 * @type integer
 * @default 20
 * @final
 */
/**
 * Can approve posts, and give people any adminLevel < 'manage'
 * @property ADMIN_LEVEL.manage
 * @type integer
 * @default 30
 * @final
 */
/**
 * Can give people any adminLevel <= 'own'
 * @property ADMIN_LEVEL.own
 * @type integer
 * @default 40
 * @final
 */
/**
 * Max admin level
 * @property ADMIN_LEVEL.max
 * @type integer
 * @default 40
 * @final
 */
Streams.ADMIN_LEVEL = {
	'none':	 		0,		// cannot do anything related to admin / users
	'tell':	 		10,		// can prove things about the stream's content or participants
	'share': 		15,		// can share the stream's actual content with others
	'invite':		20,		// able to create invitations for others, granting access
	'manage':		30,		// can approve posts and give people any adminLevel < 30
	'own':			40,		// can give people any adminLevel <= 40
	'max':      	40  	// max admin level
};
/**
 * Access sources
 * @property ACCESS_SOURCES
 * @type object
 */
/**
 * Public access
 * @config ACCESS_SOURCES['public']
 * @type integer
 * @default 0
 * @final
 */
/**
 * From contact
 * @config ACCESS_SOURCES['contact']
 * @type integer
 * @default 1
 * @final
 */
/**
 * From participant
 * @config ACCESS_SOURCES['participant']
 * @type integer
 * @default 2
 * @final
 */
/**
 * Direct access
 * @config ACCESS_SOURCES['direct']
 * @type integer
 * @default 3
 * @final
 */
/**
 * Inherited public access
 * @config ACCESS_SOURCES['inherited_public']
 * @type integer
 * @default 4
 * @final
 */
/**
 * Inherited from contact
 * @config ACCESS_SOURCES['inherited_contact']
 * @type integer
 * @default 5
 * @final
 */
/**
 * Inherited from participant
 * @config ACCESS_SOURCES['inherited_participant']
 * @type integer
 * @default 6
 * @final
 */
/**
 * Inherited direct access
 * @config ACCESS_SOURCES['inherited_direct']
 * @type integer
 * @default 7
 * @final
 */
Streams.ACCESS_SOURCES = {
	'public':                0,
	'contact':               1,
	'participant':           2,
	'direct':                3,
	'inherited_public':      4,
	'inherited_contact':     5,
	'inherited_participant': 6,
	'inherited_direct':      7
};

/**
 * Calculate the canonical key of a stream
 * @static
 * @method key
 * @param {String} publisherId
 * @param {String} streamName
 * @return {String} the key
 */
Streams.key = function (publisherId, streamName) {
	return publisherId + "\t" + streamName;
};

Streams.defined = {};

/**
 * Call this function to set a constructor for a stream type
 * @static
 * @method define
 * @param {String} type The type of the message, e.g. "Streams/chat/message"
 * @param {String|Function} ctor Your message's constructor, or path to a javascript file which will define it
 * @param {Object} methods An optional hash of methods. You can also override methods of the
 *  Stream object, such as "url".
 */
Streams.define = function (type, ctor, methods) {
	if (typeof type === 'object') {
		for (var t in type) {
			Streams.define(t, type[t]);
		}
		return;
	};
	type = Q.normalize(type);
	if (typeof ctor !== 'function') {
		throw new Q.Error("Streams.Stream.define requires ctor to be a function");
	}
	function CustomStreamConstructor() {
		CustomStreamConstructor.constructors.apply(this, arguments);
		ctor.apply(this, arguments);
	}
	Q.mixin(CustomStreamConstructor, Streams.Stream);
	Q.extend(CustomStreamConstructor.prototype, methods);	
	return Streams.defined[type] = CustomStreamConstructor;
};

/**
 * Start internal listener for Streams plugin. Accepts messages such as<br/>
 * "Streams/Stream/join",
 * "Streams/Stream/leave",
 * "Streams/Stream/create",
 * "Streams/Stream/remove",
 * "Streams/Message/post",
 * "Streams/Message/postMessages",
 * "Streams/Stream/invite"
 * @method listen
 * @static
 * @param {Object} options={} So far no options are implemented.
 * @return {Object} Object with any servers that have been started, "internal" or "socket"
 */
Streams.listen = function (options, servers) {

	if (Streams.listen.result) {
		return Streams.listen.result;
	}

	var Transcript        = Q.require('Streams/Transcript');
	var TranscriptSession = Q.require('Streams/Transcript/Session');
	var transcriptEmitter = Q.require('Streams/TranscriptEmitter').transcriptEmitter;
	
	// Start internal server
	var server = Q.listen();

	// Register Q/method handlers via the framework's IPC dispatcher.
	// The legacy /Q/node mount point has been replaced by server.addMethod().
	_registerStreamsMethods(server);

	// Restore the legacy /Q/node Express endpoint as a fallback so that
	// any other plugins which mounted their own handlers on it continue to work.
	server.attached.express.post('/Q/node', function (req, res, next) {
		var parsed = req.body;
		if (!parsed || !parsed['Q/method']
		|| !req.internal || !req.validated) {
			return next();
		}
		next();
	});

	// Start external socket server
	var node = Q.Config.get(['Q', 'node']);
	if (!node) {
		return false;
	}
	var pubHost = Q.Config.get(['Streams', 'node', 'host'], Q.Config.get(['Q', 'node', 'host'], null));
	var pubPort = Q.Config.get(['Streams', 'node', 'port'], Q.Config.get(['Q', 'node', 'port'], null));

	if (pubHost === null) {
		throw new Q.Exception("Streams: Missing config field: Streams/node/host");
	}
	if (pubPort === null) {
		throw new Q.Exception("Streams: Missing config field: Streams/node/port");
	}

	// Handle messages being posted to streams
	Streams.Stream.on('post', function (stream, msg, clientId) {
		if (!stream) {
			return console.error("Streams.Stream.on POST: invalid stream!!!");
		}

		Q.Response.invalidateCacheDeps(
			stream.fields.publisherId + '/' + stream.fields.name
		);

		if (_messageHandlers[msg.fields.type]) {
			_messageHandlers[msg.fields.type].call(this, msg);
		}

		Streams.Stream.emit('post/'+msg.fields.type, stream, msg);
		stream.notifyParticipants('Streams/post', msg);
	});

	/**
	 * @property socketServer
	 * @type {SocketNamespace}
	 * @private
	 */
	socket = Users.Socket.listen({
		host: pubHost,
		port: pubPort,
		https: Q.Config.get(['Q', 'node', 'https'], false) || {},
	});

	socket.io.of('/Q').on('connection', function(client) {
		if (client.alreadyListeningStreams) {
			return;
		}
		client.alreadyListeningStreams = true;

		client.on('Streams/observe', _clientHandlers.observe);
		client.on('Streams/neglect', _clientHandlers.neglect);
		client.on('Streams/ephemeral', _clientHandlers.ephemeral);
		client.on('Streams/check', _clientHandlers.check);
		client.on('Streams/transcript/session/start', _clientHandlers.transcriptStart);
		client.on('Streams/transcript/session/modes', _clientHandlers.transcriptModes);
		client.on('Streams/transcript/session/stop', _clientHandlers.transcriptStop);
		client.on('Streams/utterance', _clientHandlers.utterance);
		client.on('disconnect', _clientHandlers.disconnect);

		// PeerMesh: register signaling handlers for WebRTC peer discovery
		try {
			var PeerMesh = require('./Streams/PeerMesh');
			PeerMesh.register(client);
		} catch (e) { /* PeerMesh not available */ }
	});
	return Streams.listen.result = {
		internal: server,
		socket: socket
	};
};

/**
 * Stores socket.io clients observing streams
 * @property clients
 * @type {Object}
 */ 
Streams.observers = {};

/**
 * Stores streams that socket.io clients are observing
 * @property clients
 * @type {Object}
 */ 
Streams.observing = {};

// Register all Streams/* Q/method handlers against the server's IPC dispatcher.
// Each case in the legacy Streams_request_handler switch is now a declarative
// onMethod() registration. Shared top-level locals have been scoped per handler;
// no handler depended on state bleeding from another case.
function _registerStreamsMethods(server) {

	// Streams/Stream/join — a user joined a stream; fan out to their clients.
	server.addMethod('Streams/Stream/join', function (parsed) {
		var clientId = parsed["Q.clientId"];
		var stream = parsed.stream
			&& Streams.Stream.construct(JSON.parse(parsed.stream), true);
		var participant = new Streams.Participant(JSON.parse(parsed.participant));
		participant.fillMagicFields();
		var userId = participant.fields.userId;
		if (Q.Config.get(['Streams', 'logging'], false)) {
			Q.log('Streams.listen: Streams/Stream/join {'
				+ '"publisherId": "' + stream.fields.publisherId
				+ '", "name": "' + stream.fields.name
				+ '"}'
			);
		}
		// invalidate cache for this stream
		// Streams.getParticipants.forget(stream.fields.publisherId, stream.fields.name);
		Users.Socket.emitToUser(userId, 'Streams/join', participant);
		Streams.Stream.emit('join', stream, userId, clientId);
	});

	// Streams/Stream/visit — a user visited a stream.
	server.addMethod('Streams/Stream/visit', function (parsed) {
		var clientId = parsed["Q.clientId"];
		var stream = parsed.stream
			&& Streams.Stream.construct(JSON.parse(parsed.stream), true);
		var participant = JSON.parse(parsed.participant);
		var userId = participant.userId;
		Streams.Stream.emit('visit', stream, userId, clientId);
	});

	// Streams/Stream/leave — a user left a stream; fan out to their clients.
	server.addMethod('Streams/Stream/leave', function (parsed) {
		var clientId = parsed["Q.clientId"];
		var stream = parsed.stream
			&& Streams.Stream.construct(JSON.parse(parsed.stream), true);
		var participant = new Streams.Participant(JSON.parse(parsed.participant));
		participant.fillMagicFields();
		var userId = participant.fields.userId;
		if (Q.Config.get(['Streams', 'logging'], false)) {
			Q.log('Streams.listen: Streams/Stream/leave {'
				+ '"publisherId": "' + stream.fields.publisherId
				+ '", "name": "' + stream.fields.name
				+ '"}'
			);
		}
		// invalidate cache for this stream
		// Streams.getParticipants.forget(stream.fields.publisherId, stream.fields.name);
		Users.Socket.emitToUser(userId, 'Streams/leave', participant);
		Streams.Stream.emit('leave', stream, userId, clientId);
	});

	// Streams/Stream/remove — a stream was removed; notify participants.
	server.addMethod('Streams/Stream/remove', function (parsed) {
		var clientId = parsed["Q.clientId"];
		var stream = parsed.stream
			&& Streams.Stream.construct(JSON.parse(parsed.stream), true);
		if (Q.Config.get(['Streams', 'logging'], false)) {
			Q.log('Streams.listen: Streams/Stream/remove {'
				+ '"publisherId": "' + stream.fields.publisherId
				+ '", "name": "' + stream.fields.name
				+ '"}'
			);
		}
		stream.notifyParticipants('Streams/remove', null, {
			publisherId: stream.fields.publisherId,
			name: stream.fields.name
		});
		Streams.Stream.emit('remove', stream, clientId);

		Q.Response.invalidateCacheDeps(
			stream.fields.publisherId + '/' + stream.fields.name
		);
	});

	// Streams/Stream/create — a stream was created; emit local event.
	server.addMethod('Streams/Stream/create', function (parsed) {
		var clientId = parsed["Q.clientId"];
		var stream = parsed.stream
			&& Streams.Stream.construct(JSON.parse(parsed.stream), true);
		if (Q.Config.get(['Streams', 'logging'], false)) {
			Q.log('Streams.listen: Streams/Stream/create {'
				+ '"publisherId": "' + stream.fields.publisherId
				+ '", "name": "' + stream.fields.name
				+ '"}'
			);
		}
		Streams.Stream.emit('create', stream, clientId);

		Q.Response.invalidateCacheDeps(
			stream.fields.publisherId + '/' + stream.fields.name
		);
	});

	// Streams/Message/post — a single message was posted.
	server.addMethod('Streams/Message/post', function (parsed) {
		var clientId = parsed["Q.clientId"];
		var stream = parsed.stream
			&& Streams.Stream.construct(JSON.parse(parsed.stream), true);
		var msg = Streams.Message.construct(JSON.parse(parsed.message), true);
		msg.fillMagicFields();
		if (Q.Config.get(['Streams', 'logging'], false)) {
			Q.log('Streams.listen: Streams/Message/post {'
				+ '"publisherId": "' + stream.fields.publisherId
				+ '", "name": "' + stream.fields.name
				+ '", "msg.type": "' + msg.fields.type
				+ '"}'
			);
		}
		Streams.Stream.emit('post', stream, msg, clientId);
	});

	// Streams/Message/postMessages — a batch of messages was posted across streams.
	server.addMethod('Streams/Message/postMessages', function (parsed) {
		var clientId = parsed["Q.clientId"];
		var posted = JSON.parse(parsed.posted);
		var streams = parsed.streams && JSON.parse(parsed.streams);
		if (!streams) return;
		for (var k in posted) {
			var msg = Streams.Message.construct(posted[k], true);
			msg.fillMagicFields();
			var stream = Streams.Stream.construct(
				streams[msg.fields.publisherId][msg.fields.streamName], true
			);
			if (Q.Config.get(['Streams', 'logging'], false)) {
				Q.log('Streams.listen: Streams/Message/post {'
					+ '"publisherId": "' + stream.fields.publisherId
					+ '", "name": "' + stream.fields.name
					+ '", "msg.type": "' + msg.fields.type
					+ '"}'
				);
			}
			Streams.Stream.emit('post', stream, msg, clientId);
		}
	});

	// Streams/Stream/invite — synchronously acks, then persists invitations async.
	// This is the one handler that responds with res.send() before doing async work.
	server.addMethod('Streams/Stream/invite', function (parsed, req, res) {
		var stream = parsed.stream
			&& Streams.Stream.construct(JSON.parse(parsed.stream), true);
		var userIds, invitingUserId, username, appUrl;
		var readLevel, writeLevel, adminLevel, permissions;
		var displayName, label, addLabel, addMyLabel, alwaysSend, expireTime;
		var logKey;

		try {
			userIds = JSON.parse(parsed.userIds);
			invitingUserId = parsed.invitingUserId;
			username = parsed.username;
			appUrl = parsed.appUrl;
			readLevel = parsed.readLevel || null;
			writeLevel = parsed.writeLevel || null;
			adminLevel = parsed.adminLevel || null;
			permissions = parsed.permissions || null;
			displayName = parsed.displayName || '';
			label = parsed.label || '';
			addLabel = parsed.addLabel || [];
			addMyLabel = parsed.addMylabel || [];
			alwaysSend = parsed.alwaysSend || false;
			expireTime = parsed.expireTime ? new Date(parsed.expireTime*1000) : null;
		} catch (e) {
			return res.send({data: false});
		}
		res.send({data: true});

		if (logKey = Q.Config.get(['Streams', 'logging'], false)) {
			Q.log(
				'Streams.listen: Streams/Stream/invite {'
				+ '"publisherId": "' + stream.fields.publisherId
				+ '", "name": "' + stream.fields.name
				+ '", "userIds": ' + parsed.userIds
				+ '}',
				logKey
			);
		}

		if (expireTime && expireTime <= new Date()) {
			return;
		}

		_persistInvite(parsed, stream, {
			userIds: userIds,
			invitingUserId: invitingUserId,
			appUrl: appUrl,
			readLevel: readLevel,
			writeLevel: writeLevel,
			adminLevel: adminLevel,
			permissions: permissions,
			displayName: displayName,
			label: label,
			addLabel: addLabel,
			addMyLabel: addMyLabel,
			alwaysSend: alwaysSend,
			expireTime: expireTime
		});
	});

	// Streams/Notification/pause — pause notifications.
	server.addMethod('Streams/Notification/pause', function () {
		Streams.Notification.paused = true;
	});

	// Streams/Notification/resume — resume notifications.
	server.addMethod('Streams/Notification/resume', function () {
		Streams.Notification.paused = false;
	});
}

// Extracted from the legacy Streams_request_handler#persist() closure.
// Accepts `parsed` (original request body) and a pre-constructed `stream`
// along with an args bag of everything the closure used to capture from
// the switch scope. Behavior is preserved verbatim.
function _persistInvite(parsed, stream, args) {
	var userIds        = args.userIds;
	var invitingUserId = args.invitingUserId;
	var appUrl         = args.appUrl;
	var readLevel      = args.readLevel;
	var writeLevel     = args.writeLevel;
	var adminLevel     = args.adminLevel;
	var permissions    = args.permissions;
	var displayName    = args.displayName;
	var label          = args.label;
	var addLabel       = args.addLabel;
	var addMyLabel     = args.addMyLabel;
	var alwaysSend     = args.alwaysSend;
	var expireTime     = args.expireTime;

	Q.each(userIds, function (i, userId) {
		var token = null;
		var user = null;
		var invite;
		var participated = false;

		// TODO: Change this to a getter, so that we can do throttling in case there are too many userIds
		(new Users.User({
			"userId": userId
		})).retrieve(_user);

		function _user(err, rows) {
			if (!rows || !rows.length) {
				// User wasn't found in the database
				return;
			}
			user = rows[0];

			(new Streams.Participant({
				"publisherId": stream.fields.publisherId,
				"streamName": stream.fields.name,
				"userId": userId,
				"state": "participating"
			})).retrieve(_participant);
		}

		function _participant(err, rows) {
			if (rows && rows.length) {
				participated = true;

				// if alwaysSend do further
				if (!alwaysSend) {
					// User is already a participant in the stream.
					return;
				}
			}
			var extra = {};
			if (label) {
				extra.label = label;
			}
			if (addLabel) {
				extra.addLabel = addLabel;
			}
			if (addMyLabel) {
				extra.addMyLabel = addMyLabel;
			}
			(new Streams.Invite({
				"userId": userId,
				"state": "pending",
				"publisherId": stream.fields.publisherId,
				"streamName": stream.fields.name,
				"invitingUserId": invitingUserId,
				"displayName": displayName,
				"appUrl": appUrl,
				"readLevel": readLevel,
				"writeLevel": writeLevel,
				"adminLevel": adminLevel,
				"permissions": permissions,
				"expireTime": expireTime,
				"extra": JSON.stringify(extra)
			})).save(_inviteSaved);
		}

		function _inviteSaved(err) {
			if (err) {
				Q.log("ERROR: Failed to save Streams.Invite for user '"+userId+"' during invite");
				Q.log(err);
				return;
			}
			token = this.fields.token;
			invite = this;
			// now ready to save Streams.Invited row
			(new Streams.Invited({
				"token": token,
				"userId": userId,
				"state": "pending",
				"expireTime": expireTime
			})).save(_invitedSaved);
		}

		function _invitedSaved(err) {
			if (err) {
				Q.log("ERROR: Failed to save Streams.Invited for user '"+userId+"' during invite");
				Q.log(err);
				return;
			}
			if (participated) {
				_participantSaved();
			} else {
				(new Streams.Participant({
					"publisherId": stream.fields.publisherId,
					"streamName": stream.fields.name,
					"streamType": stream.fields.type,
					"userId": userId,
					"state": "invited",
					"reason": ""
				})).save(true, _participantSaved);
			}

			// Write some files, if requested
			// SECURITY: Here we trust the input, which should only be sent internally
			if (parsed.template) {
				new Users.User({id: userId})
				.retrieve(function () {
					var fields = Q.extend({}, parsed, {
						stream: stream,
						user: this,
						invite: invite,
						link: invite.url(),
						app: Q.app.name,
						communityId: Users.communityId(),
						communityName: Users.communityName(),
						appRootUrl: Q.Config.expect(['Q', 'web', 'appRootUrl'])
					});
					var html = Q.Handlebars.render(parsed.template, fields);
					var path = Streams.invitationsPath(invitingUserId)
						+'/'+parsed.batchName;
					var filename = path + '/'
						+ Q.normalize(stream.fields.publisherId) + '-'
						+ Q.normalize(stream.fields.name) + '-'
						+ this.fields.id + '.html';
					fs.writeFile(filename, html, function (err) {
						if (err) {
							Q.log(err);
						}
					});
				});
			}
		}

		function _participantSaved(err) {
			if (err) {
				Q.log("ERROR: Failed to save Streams.Participant for user '"+userId+"' during invite");
				Q.log(err);
				return;
			}

			// Now post a message to Streams/invited stream
			Streams.fetchOne(invitingUserId, userId, 'Streams/invited', _stream);
		}

		function _stream(err, invited) {
			if (err) {
				Q.log("ERROR: Failed to get invited stream for user '"+userId+"' during invite");
				Q.log(err);
				return;
			}
			Streams.Stream.emit('invite', invited.getFields(), userId, stream);
			if (!invited.testWriteLevel('post')) {
				Q.log("ERROR: Not authorized to post to invited stream for user '"+userId+"' during invite");
				return;
			}
			var inviteUrl = Streams.inviteUrl(token);
			displayName = displayName || "Someone";
			var text = Q.Text.get('Streams/content', {
				language: user.fields.preferredLanguage
			});
			var msg = {
				publisherId: invited.fields.publisherId,
				streamName: invited.fields.name,
				byUserId: invitingUserId,
				type: 'Streams/invited',
				sentTime: new Db.Expression("CURRENT_TIMESTAMP"),
				state: 'posted',
				content: text.invite.messageContent.interpolate({
					displayName: displayName,
					inviteUrl: inviteUrl
				}),
				instructions: JSON.stringify({
					token: token,
					displayName: displayName,
					label: label,
					appUrl: appUrl,
					userId: userId,
					inviteUrl: inviteUrl,
					type: stream.fields.type,
					title: stream.fields.title,
					content: stream.fields.content,
					template: parsed.template,
					templateName: parsed.templateName
				})
			};
			invited.post(msg, function (err) {
				if (err) {
					Q.log("ERROR: Failed to save message for user '"+userId+"' during invite");
					Q.log(err);
				}
			});
		}
	});
}

// Connection from socket.io
Users.on('connected', function(client, wasOnline) {
	if (!wasOnline) {
		// post "connected" message to Streams/participating stream
		new Streams.Stream({
			publisherId: client.userId,
			name: 'Streams/participating'
		}).post(client.userId, {
			type: 'Streams/connected'
		}, function(err) {
			if (err) console.error(err);
		});
	}
});

Users.on('disconnected', function (userId) {
	// post "disconnected" message to Streams/participating stream
	new Streams.Stream({
		publisherId: userId,
		name: 'Streams/participating'
	}).post({
		byUserId: userId,
		type: 'Streams/disconnected'
	}, function(err) {
		if (err) console.error(err);
		Q.log('User disconnected: ' + userId);
	});	
});

/**
 * Retrieve stream with calculated access rights
 * @method fetch
 * @static
 * @param {String}  asUserId
 *	The user id to calculate access rights
 * @param {String} publisherId
 *	The publisher Id
 * @param {String|Array|Db.Range} streamName
 *	The name of the stream, or an array of names, or a Db.Range
 * @param callback=null {function}
 *	Callback receives (err, streams) as parameters
 * @param {String} [fields='*']
 *  Comma delimited list of fields to retrieve in the stream.
 *  Must include at least "publisherId" and "name".
 *  since make up the primary key of the stream table.
 *  You can skip this argument if you want.
 * @param {Object} [options={}]
 *  Provide additional query options like 'limit', 'offset', 'orderBy', 'where' etc.
 *  @see Db_Query_Mysql::options().
 */
/**
 * Returns the names of the Db.Row classes that extend a given stream type,
 * as configured under Streams/types/<type>/extend (merged with the '*' default).
 * Node mirror of the PHP Streams::getExtendClasses(). Node does not join extend
 * tables automatically the way PHP does, so callers that need extend fields pass
 * {withExtendClasses: true} to Streams.fetch (see below).
 * @method getExtendClasses
 * @static
 * @param {String} type The stream type, e.g. "Safebox/action"
 * @return {Array} array of class names, e.g. ["Safebox_ActionExtend"]
 */
Streams.getExtendClasses = function (type) {
	var result = [];
	['*', type].forEach(function (t) {
		var e = Q.Config.get(['Streams', 'types', t, 'extend'], null);
		if (!e) {
			return;
		}
		if (typeof e === 'string') {
			result.push(e);
		} else if (Array.isArray(e)) {
			e.forEach(function (k) { if (typeof k === 'string') { result.push(k); } });
		} else if (Q.isPlainObject(e)) {
			for (var k in e) { result.push(k); }
		}
	});
	return result.filter(function (v, i) { return result.indexOf(v) === i; });
};

/**
 * For each stream, loads any configured extend-table rows (keyed by
 * publisherId + streamName) and merges their columns into stream.fields,
 * so extend fields become first-class on the fetched stream. Missing extend
 * rows and missing Node classes are skipped silently. Used by Streams.fetch
 * when options.withExtendClasses is true.
 * @method fetchExtendClasses
 * @static
 * @param {Array} streams array of Streams.Stream objects (with .fields)
 * @param {Function} callback receives (err)
 */
Streams.fetchExtendClasses = function (streams, callback) {
	var pending = 1, firstErr = null;
	function done() { if (--pending === 0) { callback(firstErr); } }
	(streams || []).forEach(function (stream) {
		if (!stream || !stream.fields || !stream.fields.type) {
			return;
		}
		Streams.getExtendClasses(stream.fields.type).forEach(function (className) {
			var Cls;
			try { Cls = Q.require(className.replace(/_/g, '/')); }
			catch (e) { return; }
			if (!Cls || typeof Cls.SELECT !== 'function') {
				return;
			}
			++pending;
			Cls.SELECT('*').where({
				publisherId: stream.fields.publisherId,
				streamName:  stream.fields.name
			}).execute(function (err, rows) {
				if (err) { firstErr = firstErr || err; return done(); }
				if (rows && rows.length && rows[0] && rows[0].fields) {
					var rf = rows[0].fields;
					for (var f in rf) {
						if (f === 'publisherId' || f === 'streamName') { continue; }
						stream.fields[f] = rf[f];
					}
				}
				done();
			});
		});
	});
	done();
};

Streams.fetch = function (asUserId, publisherId, streamName, callback, fields, options) {
	if (!callback) return;
	if (!publisherId || !streamName) {
		return callback(new Error("Wrong arguments"));
	}
	if (typeof streamName.charAt === 'function'
	&& streamName.charAt(streamName.length-1) === '/') {
		streamName = new Db.Range(streamName, true, false, streamName.slice(0, -1)+'0');
	}
	if (Q.isPlainObject(fields)) {
		options = fields;
		fields = '*';
	}
	fields = fields || '*';
	options = options || {};
	var inviteToken = options.inviteToken || null;
	if (inviteToken) {
		options = Q.copy(options);
		delete options.inviteToken;
	}

	// Workspace cascade: expand publisherId to workspace stack
	var workspaces = options.workspaces || [];
	if (typeof workspaces === 'string') {
		workspaces = workspaces.split(',');
	}
	var publisherIds = [publisherId];
	if (workspaces.length) {
		publisherIds = [];
		for (var i = 0; i < workspaces.length; i++) {
			publisherIds.push(publisherId + '~' + workspaces[i]);
		}
		publisherIds.push(publisherId);
	}

	Streams.Stream.SELECT(fields)
	.where({publisherId: publisherIds, name: streamName})
	.options(options)
	.execute(function(err, res) {
		if (err) {
		    return callback(err);
		}
		if (!res.length) {
		    return callback(null, []);
		}

		// Priority-select: for each name keep highest-priority publisherId
		if (publisherIds.length > 1) {
			var priorityMap = {};
			for (var i = 0; i < publisherIds.length; i++) {
				priorityMap[publisherIds[i]] = i;
			}
			var best = {};
			for (var i = 0; i < res.length; i++) {
				var row = res[i];
				var name = row.fields.name;
				var pri = priorityMap.hasOwnProperty(row.fields.publisherId)
					? priorityMap[row.fields.publisherId]
					: Number.MAX_VALUE;
				if (!best.hasOwnProperty(name)
				|| pri < priorityMap[best[name].fields.publisherId]) {
					best[name] = row;
				}
			}
			res = [];
			for (var name in best) {
				res.push(best[name]);
			}
		}

		var p = new Q.Pipe(res.map(function(a) { return a.fields.name; }),
		function(params, subjects) {
			for (var name in params) {
				if (params[name][0]) {
					callback(params[name][0]);
					return;
				}
			}
			if (!options.withExtendClasses) {
				return callback(null, subjects);
			}
			// opt-in: merge configured extend-table fields into the fetched streams
			Streams.fetchExtendClasses(res, function (extendErr) {
				if (extendErr) {
					return callback(extendErr);
				}
				callback(null, subjects);
			});
		});
		for (var i=0; i<res.length; i++) {
			if (inviteToken) {
				res[i].inviteToken = inviteToken;
			}
			res[i].calculateAccess(asUserId, p.fill(res[i].fields.name));
		}
	});
};

/**
 * Retrieve stream with calculated access rights
 * @method fetchOne
 * @static
 * @param {String} asUserId
 *	The user id to calculate access rights
 * @param {String} publisherId
 *	The publisher Id
 * @param {String} streamName
 *	The name of the stream
 * @param {Function} [callback=null]
 *	Callback receives the (err, stream) as parameters
 * @param {String} [fields='*']
 *  Comma delimited list of fields to retrieve in the stream.
 *  Must include at least "publisherId" and "name".
 *  since make up the primary key of the stream table.
 *  You can skip this argument if you want.
 * @param {Object} [options={}]
 *  Provide additional query options like 'limit', 'offset', 'orderBy', 'where' etc.
 *  Pass options.inviteToken to apply a followed invite's access levels.
 *  @see Db_Query_Mysql::options().
 */
Streams.fetchOne = function (asUserId, publisherId, streamName, callback, fields, options) {
	if (!callback) return;
	if (!publisherId || !streamName
	|| typeof publisherId !== 'string'
	|| typeof streamName !== 'string') {
		return callback(new Error("Wrong arguments"));
	}
	if (Q.isPlainObject(fields)) {
		options = fields;
		fields = '*';
	}
	var inviteToken = options && options.inviteToken || null;
	if (inviteToken) {
		options = Q.copy(options);
		delete options.inviteToken;
	}
	Streams.Stream.SELECT('*')
	.where({publisherId: publisherId, name: streamName})
	.options(options)
	.limit(1).execute(function(err, res) {
		if (err) {
		    return callback(err);
		}
		if (!res.length) {
		    return callback(null, null);
		}
		if (inviteToken) {
			res[0].inviteToken = inviteToken;
		}
		res[0].calculateAccess(asUserId, function (accessErr) {
			if (accessErr) {
				return callback(accessErr);
			}
			if (!options || !options.withExtendClasses) {
			    return callback.call(res[0], null, res[0]);
			}
			// opt-in: merge configured extend-table fields into the fetched stream
			Streams.fetchExtendClasses([res[0]], function (extendErr) {
				if (extendErr) {
					return callback.call(res[0], extendErr);
				}
				callback.call(res[0], null, res[0]);
			});
		});
	});
};

/**
 * Closes a stream in the database, and marks it for removal unless it is required.
 * @method close
 * @static
 * @param {String} asUserId	The user id to calculate access rights
 * @param {String} publisherId The publisher Id
 * @param {String} streamName The name of the stream
 * @param {Function} [callback=null] Callback receives the (err, stream) as parameters
 */
Streams.close = function (asUserId, publisherId, streamName, callback) {
	var phpScriptPath = path.dirname(__dirname) + '/scripts/api.php';
	var args = {
		"appRoot": Q.app.DIR,
		"action": "close",
		"asUserId": asUserId,
		"publisherId": publisherId,
		"streamName": streamName
	};
	args.signature = Q.Utils.signature(args);
	var argsString = '';
	Object.entries(args).forEach(([key, value]) => { argsString += '--' + key + '=' + value + ' '; });
	child_process.exec("php " + phpScriptPath + " " + argsString, function(err, response, stderr) {
		if(err){
			console.log(err);
		}

		Q.handle(callback, null, [publisherId, streamName]);
	});
};

/**
 * Register a message handler
 * @method messageHandler
 * @static
 * @param {String} msgType
 *	Type of stream
 * @param {Function} callback
 *	The handler for stream messages
 */
Streams.messageHandler = function(msgType, callback) {
	if (callback === undefined) {
		return _messageHandlers[msgType];
	}
	if (typeof callback !== 'function') {
		throw new Q.Exception("Streams: callback passed to messageHandler is not a function");
	}
	_messageHandlers[msgType] = callback;
};

/**
 * Calculate the url of a stream's icon
 * @static
 * @method iconUrl
 * @param {String} icon the value of the stream's "icon" field
 * @param {String|Number|false} [basename=40] The last part after the slash, such as "50.jpg" or "50". Setting it to false skips appending "/basename"
 * @return {String} the url
 */
Streams.iconUrl = function(icon, basename) {
	if (!icon) {
		console.warn("Streams.iconUrl: icon is empty");
		return '';
	}
	if ((basename === true) // for backward compatibility
		|| (!basename && basename !== false)) {
		basename = '40';
	}
	basename = (String(basename).match(/\.\w+$/g)) ? basename : basename+'.jpg';
	icon = icon.match(/\.\w+$/g) ? icon : icon + (basename ? '/' + basename : '');
	var src = Q.interpolateUrl(icon);
	return src.isUrl() || icon.substring(0, 2) == '{{'
		? Q.url(src)
		: Q.url('{{Streams}}/img/icons/'+src);
};

Streams.inviteUrl = function _Streams_inviteUrl(token) {
	return Q.url(Q.Config.get(['Streams', 'invites', 'baseUrl'], "i"))
		+ "/" + token;
};

Streams.invitationsPath = function _Streams_invitationsPath(userId) {
	var subpath = Q.Config.get(
		'Streams', 'invites', 'subpath',
		'{{app}}/uploads/Streams/invitations'
	);
	return Q.app.FILES_DIR + '/' + subpath.interpolate({
		app: Q.Config.expect(['Q', 'app'])
	}) + '/' + Q.Utils.splitId(userId);
};
/**
 * Use this to check whether variable is a Q.plugins.Streams.Stream object
 * @static
 * @method isStream
 * @param {mixed} testing
 * @return {boolean}
 */
Streams.isStream = function (testing) {
	return Q.typeOf(testing) === "Q.Streams.Stream";
};

/**
 * Returns the type name to display from a stream type.
 * If none is set, try to figure out a displayable title from a stream's type
 * @method displayType
 * @param {String} type
 * @param {Function} callback The first parameter will be the displayType
 * @param {Object} [options] Options to use with Q.Text.get, and also
 * @param {string} [$options.plural=false] Whether to display plural, when available
 */
Streams.displayType = function _Streams_displayType(type, callback, options) {
	var parts = type.split('/');
	var module = parts.shift();
	var ret = parts.pop();
	var text = Q.Text.get(module+'/content', options);
	var field = 'displayType' + (options && options.plural) ? 'Plural' : '';
	var result = Q.getObject(['types', type, 'displayType']);
	if (options && options.plural) {
		result = Q.getObject(['types', type, 'displayTypePlural'], text) || result;
	}
	callback(result || ret);
};

/**
 * Fetch streams related to or from a given stream.
 *
 * @method related
 * @static
 * @param {String} asUserId
 * @param {String} publisherId
 * @param {String|Array|Db.Range} streamName
 * @param {Boolean} [isCategory=true]
 * @param {Object} [options]
 * @param {Boolean} [options.relationsOnly=false]
 * @param {Boolean} [options.streamsOnly=false]
 * @param {Number} [options.limit]
 * @param {Number} [options.offset]
 * @param {String|Db.Range|Array} [options.type]
 * @param {Number|Db.Range|Array} [options.weight]
 * @return {Promise}
 */
Streams.related = function (
	asUserId,
	publisherId,
	streamName,
	isCategory,
	options
) {
	options = options || {};
	if (isCategory === undefined) isCategory = true;

	// Workspace cascade
	var workspaces = options.workspaces || [];
	if (typeof workspaces === 'string') {
		workspaces = workspaces.split(',');
	}
	var workspacePublisherIds = [publisherId];
	if (workspaces.length) {
		workspacePublisherIds = [];
		for (var i = 0; i < workspaces.length; i++) {
			workspacePublisherIds.push(publisherId + '~' + workspaces[i]);
		}
		workspacePublisherIds.push(publisherId);
	}

	var query = (isCategory ? Streams.RelatedTo : Streams.RelatedFrom).SELECT('*');

	if (isCategory) {
		query.where({
			toPublisherId: workspacePublisherIds,
			toStreamName: streamName
		});
	} else {
		// For isCategory=false, don't expand fromPublisherId —
		// workspace overlay rows are anchored on toPublisherId (category side)
		query.where({
			fromPublisherId: publisherId,
			fromStreamName: streamName
		});
	}

	if (options.type) {
		query.andWhere({ type: options.type });
	}

	if (options.weight) {
		query.andWhere({ weight: options.weight });
	}

	if (options.limit !== undefined) {
		query.limit(options.limit, options.offset || 0);
	}

	return new Promise(function (resolve, reject) {

		query.execute(function (err, rows) {

			if (err) {
				reject(err);
				return;
			}

			// Workspace overlay merge — same logic as PHP Streams::related()
			if (workspacePublisherIds.length > 1) {
				var priorityMap = {};
				for (var i = 0; i < workspacePublisherIds.length; i++) {
					priorityMap[workspacePublisherIds[i]] = i;
				}
				rows = rows.slice().sort(function (a, b) {
					var pa = priorityMap.hasOwnProperty(a.fields.toPublisherId)
						? priorityMap[a.fields.toPublisherId]
						: Number.MAX_VALUE;
					var pb = priorityMap.hasOwnProperty(b.fields.toPublisherId)
						? priorityMap[b.fields.toPublisherId]
						: Number.MAX_VALUE;
					return pa - pb;
				});
				var seen = {};
				var filtered = [];
				for (var i = 0; i < rows.length; i++) {
					var r = rows[i];
					var otherName = isCategory
						? r.fields.fromStreamName
						: r.fields.toStreamName;
					var isTombstone = r.fields.type.indexOf('Streams/-/') === 0;
					var baseType = isTombstone
						? r.fields.type.slice('Streams/-/'.length)
						: r.fields.type;
					var key = otherName + '\t' + baseType;
					if (seen.hasOwnProperty(key)) {
						continue;
					}
					seen[key] = true;
					if (!isTombstone) {
						filtered.push(r);
					}
				}
				rows = filtered;
			}

			if (options.relationsOnly) {
				resolve(rows);
				return;
			}

			var nameField = isCategory
				? 'fromStreamName'
				: 'toStreamName';

			var names = [];
			for (var i = 0; i < rows.length; i++) {
				names.push(rows[i].fields[nameField]);
			}

			if (!names.length) {
				resolve([rows, {}, null]);
				return;
			}

			Streams.fetch(asUserId, publisherId, names, function (err, streams) {
				if (err) return reject(err);

				if (options.streamsOnly) {
					resolve(streams);
					return;
				}

				resolve([rows, streams]);

			}, '*', { workspaces: workspaces });

		});

	});
};

/**
 * Convert relation type specification into Db.Range filters.
 *
 * @method relationTypes
 * @static
 * @param {Object} spec
 * @param {Number} [maxLen=64]
 * @return {Object}
 */
Streams.relationTypes = function (spec, maxLen) {

	maxLen = maxLen || 64;

	var typeRange = null;
	var weightRange = null;

	for (var type in spec) {

		var args = spec[type];

		if (args === true) {

			var r = new Db.Range(type, true, false, true);

			typeRange = typeRange
				? Db.Range.union(typeRange, r)
				: r;

			continue;
		}

		if (Array.isArray(args) && args.length >= 4) {

			var from = args[0];
			var includeMin = args[1];
			var includeMax = args[2];
			var to = args[3];

			var prefix = type + "=";

			var min = from !== null
				? prefix + String(from).slice(0, maxLen)
				: prefix;

			var max = to !== null
				? prefix + String(to).slice(0, maxLen)
				: prefix + "\uffff";

			var range = new Db.Range(
				min,
				includeMin,
				includeMax,
				max
			);

			typeRange = typeRange
				? Db.Range.union(typeRange, range)
				: range;
		}

		if (args.filter) {

			args.filter.forEach(function (v) {

				if (v == null) return;

				var r = new Db.Range(
					type + "=" + v,
					true,
					false,
					true
				);

				typeRange = typeRange
					? Db.Range.union(typeRange, r)
					: r;
			});
		}

		if (args.weight) {

			var w = args.weight;

			var wr = new Db.Range(
				w[0],
				w[1],
				w[2],
				w[3]
			);

			weightRange = weightRange
				? Db.Range.union(weightRange, wr)
				: wr;
		}
	}

	return {
		type: typeRange,
		weight: weightRange
	};
};

/**
 * Apply relation criteria using EXISTS subqueries.
 *
 * @method relationCriteria
 * @static
 * @param {Db.Query} query
 * @param {Array} criteriaSpecs
 * @param {Boolean} isCategory
 * @param {String} baseAlias
 * @param {Boolean} withRelevance
 * @return {Db.Query|Db.Expression}
 */
Streams.relationCriteria = function (
	query,
	criteriaSpecs,
	isCategory,
	baseAlias,
	withRelevance
) {

	if (!criteriaSpecs || !criteriaSpecs.length) {
		return query;
	}

	var db = Streams.db();

	var table = isCategory
		? Streams.RelatedTo.table()
		: Streams.RelatedFrom.table();

	var anchor = isCategory
		? ["toPublisherId","toStreamName","fromPublisherId","fromStreamName"]
		: ["fromPublisherId","fromStreamName","toPublisherId","toStreamName"];

	var relevance = [];

	criteriaSpecs.forEach(function (spec) {

		var ranges = Streams.relationTypes(spec);

		if (!ranges.type && !ranges.weight) {
			return;
		}

		var sub = db.SELECT("1", table);

		var where = {};

		anchor.forEach(function (field) {
			where[field] = new Db.Expression(baseAlias + "." + field);
		});

		if (ranges.type) where.type = ranges.type;
		if (ranges.weight) where.weight = ranges.weight;

		sub.where(where).limit(1);

		query.where(
			new Db.Expression("EXISTS (" + sub + ")")
		);

		if (withRelevance) {

			relevance.push(
				new Db.Expression(
					"CASE WHEN EXISTS (" + sub + ") THEN 1 ELSE 0 END"
				)
			);
		}

	});

	if (withRelevance && relevance.length) {

		var expr = relevance[0];

		for (var i=1; i<relevance.length; ++i) {

			expr = new Db.Expression(
				expr + " + " + relevance[i]
			);
		}

		return expr;
	}

	return query;
};

/**
 * @static
 * @method batchFunction
 * @param {String} baseUrl
 * @param {String} action
 * @return {Function}
 */
Streams.batchFunction = function Streams_batchFunction(baseUrl, action) {
	action = action || 'batch';
	return Q.batcher.factory(Streams.batchFunction.functions, baseUrl,
		"/action.php/Streams/"+action, "batch", "batch",
		_Streams_batchFunction_options[action]
	);
};
Streams.batchFunction.functions = {};

/**
 * Returns the parsed ontology object from a module's config/ontology.json,
 * or null if the module doesn't ship one.
 *
 * Uses Q.Tree to parse the file (handles comment stripping, trailing
 * commas, error reporting). Caches per-process per moduleName; the
 * cache holds null entries for modules without ontology files so we
 * don't re-stat the filesystem on every call.
 *
 * Add this method to the Streams module alongside other static methods.
 *
 * @method ontology
 * @static
 * @param {String} moduleName  Plugin name (matches a key in Q.pluginInfo)
 *                             or app name (matches Q.app.name).
 * @return {Promise<Object|null>}  Resolves to the parsed ontology object,
 *   or null if the module doesn't ship one or isn't loaded. Rejects only
 *   if the file exists but Q.Tree.load reports an error parsing it.
 */
Streams.ontology = function (moduleName) {
	if (typeof moduleName !== 'string' || !moduleName) {
		return Promise.reject(new Error(
			'Streams.ontology: moduleName must be a non-empty string'));
	}
	if (Object.prototype.hasOwnProperty.call(Streams.ontology._cache, moduleName)) {
		return Promise.resolve(Streams.ontology._cache[moduleName]);
	}
	var dirname;
	if (moduleName === Q.app.name) {
		dirname = Q.app.CONFIG_DIR;
	} else if (Q.pluginInfo[moduleName] && Q.pluginInfo[moduleName].CONFIG_DIR) {
		dirname = Q.pluginInfo[moduleName].CONFIG_DIR;
	}
	if (!dirname) {
		// Module not loaded or unknown. Cache null so repeat calls don't
		// keep checking; if the plugin gets installed later, Q reloads
		// the process anyway.
		Streams.ontology._cache[moduleName] = null;
		return Promise.resolve(null);
	}
	var filename = dirname + Q.DS + 'ontology.json';
	return new Promise(function (resolve, reject) {
		// Probe existence first so a missing file is null, not error.
		// (Q.Tree.load would callback with an ENOENT err otherwise.)
		fs.access(filename, fs.constants.R_OK, function (accessErr) {
			if (accessErr) {
				Streams.ontology._cache[moduleName] = null;
				return resolve(null);
			}
			var tree = new Q.Tree();
			tree.load(filename, function (err, data) {
				if (err) {
					return reject(new Error(
						'Streams.ontology: failed to load ' + filename
						+ ': ' + (err.message || err)));
				}
				Streams.ontology._cache[moduleName] = data;
				resolve(data);
			});
		});
	});
};
Streams.ontology._cache = {};

/**
 * Look up streams by type(s) and title prefix/pattern.
 * Mirrors PHP Streams::lookup().
 *
 * The `title` column has a composite B-tree index on (publisherId, type, title).
 * Prefix patterns like "Karpathy%" hit the index. Leading-wildcard patterns
 * like "%Karpathy%" do not — which is why requireTitleIndex (default true)
 * rejects titles starting with '%'.
 *
 * The where key `'title LIKE '` is intentional. Db.Query.Mysql's
 * criteria_internal detects the trailing space as a non-word character,
 * sets eq='', and produces:
 *   `title` LIKE :_criteria_N
 * with the value safely bound as a parameter.
 *
 * @method lookup
 * @static
 * @param {String} publisherId
 *   The publisher whose streams to search. Pass null or '' to search all publishers.
 * @param {String|Array} types
 *   A stream type string, or an array of types. Array produces IN(...).
 * @param {String} title
 *   SQL LIKE pattern matched against the title column, e.g. "Elon%" or "Andrej K%".
 *   Leading-wildcard patterns are rejected by default (see requireTitleIndex config).
 * @param {Boolean} [orderByTitle=false]
 *   Pass true to ORDER BY title. Default orders by type, title.
 * @param {Function} callback
 *   Receives (err, Streams_Stream[]).
 */
Streams.lookup = function (publisherId, types, title, orderByTitle, callback) {
	if (typeof orderByTitle === 'function') {
		callback     = orderByTitle;
		orderByTitle = false;
	}
	if (!types || !title) {
		return callback(new Error('Streams.lookup: types and title are required'));
	}
	var fc = title[0];
	if (fc === '%' && title.length > 1
	&& Q.Config.get(['Streams', 'lookup', 'requireTitleIndex'], true)) {
		return callback(new Q.Exception(
			"Streams.lookup: title must not start with '%' " +
			"(Streams/lookup/requireTitleIndex is enabled)"
		));
	}
	var limit = Q.Config.get(['Streams', 'lookup', 'limit'], 10);
	var where = {
		'type':        types,
		'title LIKE ': title,
		'closedTime':  null
	};
	if (publisherId) {
		where['publisherId'] = publisherId;
	}
	Streams.Stream.SELECT('*').where(where)
	.orderBy(orderByTitle ? 'title' : 'type, title')
	.limit(limit)
	.execute(function (err, rows) {
		if (err) return callback(err);
		callback(null, rows || []);
	});
};

/**
 * Get a structured, sorted object with all interests in a community.
 * Mirrors PHP Streams::interests().
 *
 * Merges two sources in order:
 *   1. JSON file at APP/files/Streams/interests/{communityId}/{locale}.json,
 *      loaded via Q.Tree so it respects the same path conventions as PHP.
 *   2. DB rows of type 'Streams/interest' published under communityId,
 *      unless skipStreams is true.
 *
 * Return shape (same as PHP):
 *   { category: { subcategory: { interestLabel: {} } } }
 * Each level is sorted alphabetically, mirroring PHP's ksort().
 *
 * @method interests
 * @static
 * @param {String} [communityId]
 *   The community whose interests to load. Defaults to Users.communityId().
 * @param {Boolean} [skipStreams=false]
 *   If true, skip the DB query and return JSON contents only.
 * @param {Function} callback
 *   Receives (err, interests{}).
 */
Streams.interests = function (communityId, skipStreams, callback) {
	if (typeof communityId === 'function') {
		callback    = communityId;
		skipStreams  = false;
		communityId  = null;
	} else if (typeof skipStreams === 'function') {
		callback    = skipStreams;
		skipStreams  = false;
	}
	communityId = communityId || Users.communityId();
	var locale  = Q.Text.basename();
	var tree    = new Q.Tree();
	tree.load('files/Streams/interests/' + communityId + '/' + locale + '.json');
	var interests = tree.getAll();
	if (skipStreams) {
		_sortInterests(interests);
		return callback(null, interests);
	}
	Streams.Stream.SELECT('*').where({
		'publisherId': communityId,
		'type':        'Streams/interest'
	}).execute(function (err, interestsStreams) {
		if (err) return callback(err);
		interestsStreams = interestsStreams || [];
		interestsStreams.forEach(function (stream) {
			var name = stream.fields.name || '';
			for (var category in interests) {
				var prefix = 'Streams/interest/' + category + '_';
				if (name.toLowerCase().indexOf(prefix.toLowerCase()) !== 0) {
					continue;
				}
				// Strip "Category: " prefix from title if present
				var interestLabel = (stream.fields.title || '').replace(
					new RegExp('^' + category + ':\\s*', 'i'), ''
				).trim();
				if (!interestLabel) continue;
				if (!interests[category])      interests[category]      = {};
				if (!interests[category][''])  interests[category]['']  = {};
				if (!interests[category][''][interestLabel]) {
					interests[category][''][interestLabel] = {};
				}
			}
		});
		_sortInterests(interests);
		callback(null, interests);
	});
};

/**
 * Sort an interests object in-place at each level.
 * Mirrors PHP's ksort() calls in Streams::interests().
 * @method _sortInterests
 * @private
 */
function _sortInterests(interests) {
	Q.each(interests, function (category, v1) {
		if (!Q.isPlainObject(v1)) return;
		if (!Q.isAssociative(v1)) {
			interests[category] = _ksort(v1);
			return;
		}
		Q.each(v1, function (k2, v2) {
			if (Q.isAssociative(v2)) {
				v1[k2] = _ksort(v2);
			}
		});
		interests[category] = _ksort(v1);
	});
}

/**
 * Return a new object with keys sorted alphabetically.
 * Mirrors PHP ksort() with default string comparison.
 * @method _ksort
 * @private
 */
function _ksort(obj) {
	var sorted = {};
	Object.keys(obj).sort().forEach(function (k) { sorted[k] = obj[k]; });
	return sorted;
}

Streams.Mentions = require('Streams/Mentions');
Streams.Ephemeral = require('Streams/Ephemeral');
Streams.Actions = require('Streams/Actions');
Streams.Commands =  Q.require('Streams/Commands');

/**
 * Socket.io client event handlers for the Streams plugin.
 * Each method is registered via client.on() in the /Q namespace
 * connection handler. Socket.io binds `this` to the client.
 * @property _clientHandlers
 * @type Object
 * @private
 */
var _clientHandlers = {

	/**
	 * Client wants to observe a stream (receive real-time updates).
	 * Validates capability, checks access level, enforces observer cap,
	 * and catches up any messages missed since the client's messageCount.
	 * @method observe
	 * @param {String} publisherId
	 * @param {String} streamName
	 * @param {Number} messageCount Client's last known messageCount
	 * @param {Function} fn Acknowledgment callback
	 */
	observe: function (publisherId, streamName, messageCount, fn) {
		var client = this;
		if (typeof messageCount === 'number') {
			Streams.Message.SELECT().where({
				publisherId: publisherId,
				streamName: streamName,
				ordinal: new Db.Range(messageCount, false)
			}).execute(function (err, rows) {
				_continueObserve(client, publisherId, streamName,
					err ? [] : rows.map(function (row) { return row.fields; }), fn);
			});
		} else {
			_continueObserve(client, publisherId, streamName, [], fn);
		}
	},

	/**
	 * Client wants to stop observing a stream.
	 * @method neglect
	 * @param {String} publisherId
	 * @param {String} streamName
	 * @param {Function} fn Acknowledgment callback
	 */
	neglect: function (publisherId, streamName, fn) {
		var client = this;
		var o = Streams.observers;
		if (!Q.getObject([publisherId, streamName, client.id], o)) {
			return (typeof fn == 'function') && fn(null, false);
		}
		delete o[publisherId][streamName][client.id];
		delete Streams.observing[client.id][publisherId][streamName];
		return (typeof fn == 'function') && fn(null, true);
	},

	/**
	 * Client sends an ephemeral (non-persisted broadcast).
	 * Validates capability and checks that the ephemeral type
	 * is allowed for this stream type.
	 * @method ephemeral
	 * @param {String} publisherId
	 * @param {String} streamName
	 * @param {Object} payload Ephemeral payload with type property
	 * @param {Boolean} dontNotifyObservers
	 * @param {Function} fn Callback
	 */
	ephemeral: function (publisherId, streamName, payload, dontNotifyObservers, fn) {
		var client = this;
		if (!payload.type) {
			return (typeof fn == 'function') && fn("Payload must have type set");
		}
		if (!Q.Utils.validateCapability(client.capability, 'Users/socket')) {
			return (typeof fn == 'function') && fn("Capability not valid", null);
		}
		var byUserId = client.capability.userId;
		var inviteToken = client.capability && client.capability.inviteToken;
		Streams.fetchOne(byUserId, publisherId, streamName, function (err, stream) {
			if (err) {
				return (typeof fn == 'function') && fn(err, false);
			}
			var ephemeralTypes = Streams.Stream.getConfigField(
				stream.fields.type, 'ephemerals'
			);
			if (!ephemeralTypes[payload.type]) {
				var err2 = 'Ephemeral of type "' + payload.type
					+ '" is not supported by stream of type "'
					+ stream.fields.type + '"';
				return (typeof fn == 'function') && fn(err2, false);
			}
			var ephemeral = new Streams.Ephemeral(payload, Date.now() / 1000);
			stream.notifyParticipants(
				'Streams/ephemeral', ephemeral, dontNotifyObservers, fn
			);
		}, inviteToken ? { inviteToken: inviteToken } : undefined);
	},

	/**
	 * Client asks which of its retained streams have new messages
	 * since its last known messageCount. Uses Streams.fetchOne()
	 * for access control. Rate-limited via Users.Quota.
	 * @method check
	 * @param {Object} data { publisherId: { streamName: messageCount, ... }, ... }
	 * @param {Function} callback Receives changed streams or { error: msg }
	 */
	check: function (data, callback) {
		if (typeof callback !== 'function') return;
		if (!data || typeof data !== 'object') {
			return callback({ error: 'Invalid data' });
		}
		var client = this;
		var userId = client.userId || '';
		Users.Quota.check(
			userId || 'anonymous', 'Streams/check', false,
			function (err, quota) {
				if (err || quota === false) {
					return callback({ error: 'Quota exceeded' });
				}
				_doStreamsCheck(client, userId, data, callback);
			}
		);
	},

	/**
	 * A transcript session begins. Creates the session bag and
	 * fires 'sessionStart', which AI (pipeline) and Media
	 * (presentation start record) react to.
	 * @method transcriptStart
	 * @param {Object} data Session configuration
	 */
	transcriptStart: function (data) {
		var client = this;
		if (!Q.Utils.validateCapability(client.capability, 'Users/socket')) return;
		var userId = client.capability && client.capability.userId;
		if (!userId) return;
		var TranscriptSession = Q.require('Streams/Transcript/Session');
		var transcriptEmitter = Q.require('Streams/TranscriptEmitter').transcriptEmitter;
		function _start(d) {
			var session = TranscriptSession.create(client, userId, d, Q);
			transcriptEmitter.emitSessionStart(session, Q);
		}
		data = (data && typeof data === 'object') ? data : {};
		var publisherId = data.publisherId, streamName = data.streamName;
		if (!publisherId && !streamName) return _start(data);
		// Each final utterance is posted to this stream as the speaker, so the
		// speaker must be allowed to post there. Without this check any signed-in
		// user could write into any stream, private chats included.
		if (typeof publisherId !== 'string' || typeof streamName !== 'string') return;
		Streams.fetchOne(userId, publisherId, streamName, function (err, stream) {
			if (err || !stream) return;
			stream.testWriteLevel('post', function (err, allowed) {
				if (err || !allowed) {
					Q.log && Q.log('Streams.transcriptStart: ' + userId
						+ ' may not post to ' + publisherId + ' ' + streamName);
					return;
				}
				_start(data);
			});
		});
	},

	/**
	 * Runtime mode toggle (composition / navigation / transcription).
	 * @method transcriptModes
	 * @param {Object} data Mode flags
	 */
	transcriptModes: function (data) {
		var client = this;
		var TranscriptSession = Q.require('Streams/Transcript/Session');
		var session = TranscriptSession.get(client.id);
		if (!session || !data) return;
		['composition', 'navigation', 'transcription'].forEach(function (m) {
			if (data[m] !== undefined) session.modes[m] = !!data[m];
		});
	},

	/**
	 * Stop a transcript session.
	 * @method transcriptStop
	 */
	transcriptStop: function () {
		var client = this;
		var TranscriptSession = Q.require('Streams/Transcript/Session');
		var session = TranscriptSession.get(client.id);
		if (session) TranscriptSession.close(session);
	},

	/**
	 * Single handler for every utterance source — native
	 * SpeechRecognition, an AI adapter's results, typed text.
	 * Interim chunks are dropped inside process(); each final
	 * fires Streams.Transcript's 'processed' event.
	 * @method utterance
	 * @param {Object} data { transcript, isFinal, confidence, speaker, ... }
	 */
	utterance: function (data) {
		var client = this;
		var Transcript = Q.require('Streams/Transcript');
		var TranscriptSession = Q.require('Streams/Transcript/Session');
		var session = TranscriptSession.get(client.id);
		if (!session || !data || typeof data !== 'object') return;
		// The speaker is whoever owns this socket, never a name the browser sends.
		data = Object.assign({}, data, { speaker: session.userId });
		Transcript.process(session, data, Q, Users);
	},

	/**
	 * Client disconnected — clean up transcript sessions
	 * and observer records.
	 * @method disconnect
	 */
	disconnect: function () {
		var client = this;

		// Clean up transcript session
		var TranscriptSession = Q.require('Streams/Transcript/Session');
		var transcriptEmitter = Q.require('Streams/TranscriptEmitter').transcriptEmitter;
		var session = TranscriptSession.get(client.id);
		if (session) {
			TranscriptSession.close(session);
			transcriptEmitter.emitSessionEnd(session);
			TranscriptSession.remove(client.id);
		}

		// Clean up observer records
		var observing = Streams.observing[client.id];
		if (!observing) return;
		for (var publisherId in observing) {
			var p = observing[publisherId];
			for (var streamName in p) {
				delete Streams.observers[publisherId][streamName][client.id];
			}
		}
		delete Streams.observing[client.id];
	}
};

/**
 * Continue the observe flow after message catchup query.
 * Validates capability, checks access, enforces observer cap.
 * @method _continueObserve
 * @private
 * @param {Object} client Socket.io client
 * @param {String} publisherId
 * @param {String} streamName
 * @param {Array} messages Missed messages to send with ack
 * @param {Function} fn Callback
 */
function _continueObserve(client, publisherId, streamName, messages, fn) {
	var NotAuthorizedException = {
		type: 'Users.Exception.NotAuthorized',
		message: 'Not Authorized'
	};
	if (!Q.Utils.validateCapability(client.capability, 'Streams/observe')) {
		return (typeof fn == 'function') && fn(NotAuthorizedException);
	}
	if (typeof publisherId !== 'string'
	|| typeof streamName !== 'string') {
		return (typeof fn == 'function') && fn({
			type: 'Streams.Exception.BadArguments',
			message: 'Bad arguments'
		});
	}
	var observer = Q.getObject(
		[publisherId, streamName, client.id], Streams.observers
	);
	if (observer) {
		return (typeof fn == 'function') && fn(null, []);
	}
	var byUserId = client.capability.userId;
	var inviteToken = client.capability && client.capability.inviteToken;
	Streams.fetchOne(byUserId || '', publisherId, streamName, function (err, stream) {
		if (err || !stream) {
			return (typeof fn == 'function') && fn(NotAuthorizedException);
		}
		stream.testReadLevel('messages', function (err, allowed) {
			if (err || !allowed) {
				return (typeof fn == 'function') && fn(NotAuthorizedException);
			}
			var clients = Q.getObject(
				[publisherId, streamName], Streams.observers
			) || {};
			var max = Streams.Stream.getConfigField(
				stream.fields.type, 'observersMax'
			);
			if (max && Object.keys(clients).length >= max - 1) {
				return (typeof fn == 'function') && fn({
					type: 'Streams.Exception.TooManyObservers',
					message: 'too many observers already'
				});
			}
			Q.setObject(
				[publisherId, streamName, client.id], client, Streams.observers
			);
			Q.setObject(
				[client.id, publisherId, streamName], true, Streams.observing
			);
			return (typeof fn == 'function') && fn(null, messages);
		});
	}, inviteToken ? { inviteToken: inviteToken } : undefined);
}

/**
 * Validate, filter, and fetch streams for a Streams/check request.
 * Only checks streams the client is currently observing.
 * @method _doStreamsCheck
 * @private
 * @param {Object} client Socket.io client
 * @param {String} userId Authenticated user or empty string
 * @param {Object} data { publisherId: { streamName: messageCount } }
 * @param {Function} callback Receives { publisherId: { streamName: { messageCount, updatedTime } } }
 */
function _doStreamsCheck(client, userId, data, callback) {
	var max = Q.Config.get(['Streams', 'check', 'maxStreams'], 100);
	var fetches = [];
	var observing = Streams.observing[client.id] || {};
	var hasObserving = !Q.isEmpty(observing);

	Q.each(data, function (publisherId, streams) {
		if (typeof publisherId !== 'string') return;
		if (!streams || typeof streams !== 'object') return;
		Q.each(streams, function (streamName, clientMC) {
			if (fetches.length >= max) return;
			if (typeof streamName !== 'string') return;
			if (typeof clientMC !== 'number') return;
			if (hasObserving && (!observing[publisherId]
			|| !observing[publisherId][streamName])) return;
			fetches.push({
				publisherId: publisherId,
				streamName: streamName,
				clientMC: clientMC
			});
		});
	});

	if (!fetches.length) return callback({});

	var changed = {};
	var remaining = fetches.length;

	var inviteToken = client.capability && client.capability.inviteToken;
	var fetchOptions = inviteToken ? { inviteToken: inviteToken } : undefined;
	Q.each(fetches, function (i, f) {
		Streams.fetchOne(userId, f.publisherId, f.streamName, function (err, stream) {
			if (!err && stream
			&& parseInt(stream.fields.messageCount) > f.clientMC) {
				if (!changed[f.publisherId]) changed[f.publisherId] = {};
				changed[f.publisherId][f.streamName] = {
					messageCount: parseInt(stream.fields.messageCount),
					updatedTime: stream.fields.updatedTime
				};
			}
			if (--remaining === 0) callback(changed);
		}, fetchOptions);
	});
}

/**
 * @property _messageHandlers
 * @type object
 * @private
 */
var _messageHandlers = {};
/**
 * @property _streams
 * @type object
 * @private
 */
var _streams = {};

/* * * */