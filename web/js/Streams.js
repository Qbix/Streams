/**
 * Streams plugin's front end code
 *
 * @module Streams
 * @class Streams
 */
"use strict";
/* jshint -W014 */
(function(Q, $) {

var Users = Q.Users;

/**
 * @class Streams
 */
var Streams = Q.Streams = Q.plugins.Streams = {

	cache: {
		where: null // to override default, use 'document', 'session' or 'local'
	}

};

var dc = Q.extend.dontCopy;
dc["Q.Streams.Stream"] = true;
dc["Q.Streams.Message"] = true;
dc["Q.Streams.Participant"] = true;
dc["Q.Streams.Avatar"] = true;

Q.text.Streams = {
	access: {

	},
	onboarding: {
		prompt: null, //"Fill our your basic information to complete your signup.",
		title: "Basic Information"
	},
	avatar: {
        firstName: "First Name",
        lastName: "Last Name",
        username: "username"
    },
	login: {
		prompt: "Let friends recognize you:",
		newUser: "or create a new account below",
		picTooltip: "You can change this picture later",
		placeholders: {
			fullName: 'Enter your full name'
		}
	},
	invite: {
		complete: {
			// this is just a fallback, see Streams/types/*/invite/dialog config
			prompt: "Let friends recognize you:",
			accept: "Accept Invite"
		},
		chat: {
			prompt: "You'll be inviting people to a conversation where you can stay in touch, share photos together, and more. Give it a name:"
		}
	},
	chat: {
		noMessags: "",
		noOneSaid: "No messages yet",
		placeholders: {
			"Public": "Add a comment",
			"Private": "Write a private message"
		}
	},
	followup: {
		mobile: {
			title: 'Follow up'
		},
		email: {
			title: 'Follow up'
		}
	},

	userChooser: {
		Placeholder: "Name of a user..."
	},

	identifier: {
		privacySettings: "Privacy Settings"
	},

	addStream: function (streamType) {
		var Add = Q.getObject(['relate', 'Add'], Q.text.Streams);
		var displayType = Streams.displayType(streamType);
		return Add.interpolate({streamDisplayType: displayType})
	}

};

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
 * @property READ_LEVEL.messages
 * @type integer
 * @default 40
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
	'none':			0,  // can't see the stream
	'see':			10, // can see icon and title
	'teaser':		15, // can see teaser:Streams/.. attributes
	'relations':	20,	// can see relations to other streams
	'content':		23, // can see the stream's content
	'fields':		25, // can see most of the stream's fields
	'participants':	30, // can see participants in the stream
	'messages':		35, // can play stream in a player,
	'receipts':     40, // can see other users' play receipts
	'max':          40  // max read level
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
 * Can privately suggest actions for stream managers to consider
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
 * @property WRITE_LEVEL.post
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
 * Can update weights and relations directly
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
	'vote':		    13,		// can vote for a relation message posted to the stream
	'suggest':      15, 	// can privately suggest actions for stream admins to consider
	'ephemeral':    16, 	// can send ephemeral payloads to the stream to be broadcast
	'contribute':	18,		// can contribute to the stream (e.g. "join the stage")
	'post':			20,		// can post durable messages which take effect immediately
	'relate':	    23,		// can relate other streams to this one
	'relations':	25,		// can update weights and relations directly
	'edit':			30,		// can edit stream content immediately
	'closePending':	35,		// can post a message requesting to close the stream
	'close':		40,		// don't delete, just prevent any new changes to stream
	// however, joining and leaving is still ok
	'max':	  	40  	// max write level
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
	'own':	 		40,		// can give people any adminLevel <= 40
	'max':			40  	// max admin level
};

Streams.defined = {};

Streams.options = {
	overrideUserRegistrationForm: true
};

/**
 * Call this function to define a stream type
 * @static
 * @method define
 * @param {String} type The type of the stream, e.g. "Streams/smalltext"
 * @param {String|Function} ctor Your tool's constructor, or path to a javascript file which will define it
 * @param {Object} methods An optional hash of methods
 */
Streams.define = function (type, ctor, methods) {
	if (typeof type === 'object') {
		for (var t in type) {
			Q.Tool.define(t, type[t]);
		}
		return;
	};
	type = Q.normalize(type);
	if (typeof ctor === 'string') {
		if (typeof Streams.defined[type] !== 'function') {
			return Streams.defined[type] = ctor;
		}
		return ctor;
	}
	if (typeof ctor !== 'function') {
		throw new Q.Error("Q.Streams.define requires ctor to be a string or a function");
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
 * Calculate the url of a stream's icon
 * @static
 * @method iconUrl
 * @param {String} icon the value of the stream's "icon" field
 * @param {String|Number|false} [size=40] The last part after the slash, such as "50.jpg" or "50".
 *  Setting it to false skips appending "/size".
 *  Setting it to "largestWidth"or "largestHeight" gets the size with largest explicit width or height, respectively.
 * @param {String} [ext="jpg"] default image extension
 * @return {String} the url
 */
Streams.iconUrl = function(icon, size, ext="jpg") {
	if (!icon) {
		console.warn("Streams.iconUrl: icon is empty");
		return '';
	}
	if ((size === true) // for backward compatibility
	|| (!size && size !== false)) {
		size = '40';
	}
	if (size === 'largestWidth' || size === 'largestHeight') {
		size = Q.largestSize(Q.image.sizes['Streams/image'], size === 'largestHeight');
	}
	size = (String(size).match(/\.\w+$/g)) ? size : `${size}.${ext}`;
	icon = icon.match(/\w+\/\w+\.\w+$/g) ? icon : `${icon}${size ? '/'+size : ''}`;
	var src = Q.interpolateUrl(icon);
	return src.isUrl() || icon.substring(0, 2) == '{{'
		? Q.url(src)
		: Q.url('{{Streams}}/img/icons/'+src);
};

/**
 * Get the Q.Socket, if any, corresponding to a stream
 * @static
 * @method getSocket
 * @param {String} publisherId
 * @param {String} streamName
 * @return {Q.Socket|null} the Q.socket, or null if not connected
 */
Streams.getSocket = function(publisherId, streamName) {
	return Q.Socket.get('Q', Q.nodeUrl({
		publisherId: publisherId,
		streamName: streamName
	}));
};

var priv = {
    _messageHandlers: {},
    _ephemeralHandlers: {},
    _seenHandlers: {},
    _unseenClassHandlers: {},
    _avatarHandlers: {},
    _constructHandlers: {},
    _refreshHandlers: {},
	_retainHandlers: {},
    _beforeSetHandlers: {},
    _beforeSetAttributeHandlers: {},
    _streamMessageHandlers: {},
    _streamEphemeralHandlers: {},
    _streamFieldChangedHandlers: {},
    _streamAttributeHandlers: {},
    _streamClosedHandlers: {},
    _streamRelatedFromHandlers: {},
    _streamRelatedToHandlers: {},
    _streamUnrelatedFromHandlers: {},
    _streamUnrelatedToHandlers: {},
    _streamUpdatedRelateFromHandlers: {},
    _streamUpdatedRelateToHandlers: {},
    _streamConstructHandlers: {},
    _streamRefreshHandlers: {},
    _streamRetainHandlers: {},
    _streamReleaseHandlers: {},
    _retain: undefined,
	_observedByStream: {},
    _retainedByKey: {},
    _retainedByStream: {},
    _retainedStreams: {},
    _retainedNodes: {},
    _connectedNodes: {},
    
    _messageShouldRefreshStream: {},
    
    // methods from scope
    _refreshUnlessSocket: function priv_refreshUnlessSocket(publisherId, streamName, options) {
        return Q.Streams.Stream.refresh(publisherId, streamName, null, Q.extend({
            messages: true,
            unlessSocket: true
        }, options));
    },
    
    updateMessageTotalsCache: function priv_updateMessageTotalsCache(publisherId, streamName, messageTotals) {
        if (!messageTotals) {
            return;
        }
        for (var type in messageTotals) {
            Streams.Message.Total.get.cache.each([publisherId, streamName, type],
                function (k, v) {
                    var args = JSON.parse(k);
                    var result = v.params[1];
                    if (Q.isInteger(result)) {
                        v.params[1] = messageTotals[type];
                    } else if (Q.isPlainObject[result] && (type in result)) {
                        result[type] = messageTotals[type];
                    }
                }, {
                    evenIfNoIndex: true
                });
            Streams.Message.Total.get.cache.set([publisherId, streamName, type],
                0, Streams.Message.Total, [null, messageTotals[type]]
            );
        }
    },
    prepareStream: function priv_prepareStream(stream) {
        if (stream.fields.messageCount) {
            stream.fields.messageCount = parseInt(stream.fields.messageCount);
        }
        try {
            stream.pendingAttributes = stream.attributes
                = stream.fields.attributes ? JSON.parse(stream.fields.attributes) : {};
        } catch (e) {
            stream.pendingAttributes = stream.attributes = {};
        }
        stream.pendingFields = {};
    },
    updateStreamCache: function priv_updateStreamCache(stream) {
        Q.Streams.get.cache.each(
            [stream.fields.publisherId, stream.fields.name],
            function (k) {
                var params = Q.Streams.get.cache.get(k).params;
                this.set(k, 0, stream, [null, stream].concat(params.slice(2)));
            }
        );
    },
    syncStreamInstances: function priv_syncStreamInstances(canonical) {
        if (!canonical || !canonical.fields) {
            return;
        }
        var publisherId = canonical.fields.publisherId;
        var streamName = canonical.fields.name;
        Q.Streams.get.cache.each([publisherId, streamName], function (k, cached) {
            var subject = cached && cached.subject;
            if (!subject || subject === canonical) {
                return;
            }
            Q.extend(subject.fields, canonical.fields);
            priv.prepareStream(subject);
            if (canonical.messageTotals) {
                subject.messageTotals = Q.extend({}, canonical.messageTotals);
            }
        });
    },
    updateAvatarCache: function priv_updateAvatarCache(stream) {
        var avatarStreamNames = {
            'Streams/user/firstName': true,
            'Streams/user/lastName': true,
            'Streams/user/username': true,
            'Streams/user/icon': true
        };
        var sf = stream.fields;
        var cache, item;
        if (avatarStreamNames[sf.name]) {
            var field = sf.name.split('/').pop();
            var userId = sf.publisherId;
            var isIcon = sf.name === 'Streams/user/icon';
            var c = isIcon ? sf.icon : sf.content;
            cache = Q.Streams.Avatar.get.cache;
            if ((item = cache.get([userId])) && item.subject) {
                item.subject[field] = c;
                cache.set([userId], 0, item.subject, [null, item.subject]);
            }
            if (field === 'username' || field === 'icon') {
                cache = Q.Users.get.cache;
                if (item = cache.get([userId])) {
                    var user = item.subject;
                    user[field] = c;
                    cache.set([userId], 0, item.subject, [null, item.subject]);
                }
            }
        }
    },
    
    // Go through the messages and simulate the posting
    // NOTE: the messages will arrive a lot quicker than they were posted,
    // and moreover without browser refresh cycles in between,
    // which may cause confusion in some visual representations
    // until things settle down on the screen
    _simulatePosting: function priv_simulatePosting(messages, extras) {
        Q.each(messages, function () {
            Q.Socket.onEvent('Streams/post').handle(this, extras);
        }, {ascending: true, numeric: true});
    }

}

/**
 * Calculate the key of a stream used internally for retaining and releasing
 * @static
 * @method key
 * @param {String} publisherId
 * @param {String} streamName
 * @return {String} the key
 */
Streams.key = function (publisherId, streamName) {
	return publisherId + "\t" + streamName;
};

/**
 * This event is fired if an error occurs in any Streams function
 * @event onError
 */
Streams.onError = new Q.Event(function (err, data) {

	var code = Q.getObject([0, 'errors', 0, 'code'], data)
		|| Q.getObject([1, 'errors', 0, 'code'], data);
	if (!code && !err) {
		return;
	}
	var errors = data && data.errors
		&& (data[0] && data[0].errors)
		&& (data[1] && data[1].errors);
	console.warn(err, data);
}, 'Streams.onError');

/**
 * Returns Q.Event that occurs after the system learns of a new ephemeral payload came in on a stream.
 * @event onEphemeral
 * @static
 * @param {String} [streamType] id of publisher which is publishing the stream
 * @param {String} [ephemeralType] type of the ephemeral, pass "" for all types
 */
Streams.onEphemeral = Q.Event.factory(priv._ephemeralHandlers, ["", ""]);

/**
 * Returns Q.Event that occurs after the system learns of a new message that was posted.
 * The platform makes sure the ordinals come in the right order, for each stream.
 * So you just have to handle the messages to update your tools, pages, etc.
 * By the time this event happens, the platform has already taken any default actions
 * for standard events such as "Streams/joined", etc. so the stream and all caches
 * are up-to-date, e.g. the participants include the newly joined participant, etc.
 * Handlers are called with the up-to-date stream as `this` when it is cached or retained,
 * otherwise `this` is the Streams namespace.
 * @event onMessage
 * @param {String} streamType type of the stream to which a message is posted, pass "" for all types
 * @param {String} messageType type of the message, pass "" for all types
 * @return {Q.Event}
 */
Streams.onMessage = Q.Event.factory(priv._messageHandlers, ["", ""]);

/**
 * Returns Q.Event that occurs on a message coming in that hasn't been seen yet.
 * You can call .seen() on the message to mark it as seen, otherwise if no
 * handlers mark it seen, some other code might show a badge for "unseen" messages.
 * @event onMessageUnseen
 * @param {Streams.Stream} stream
 * @param {Streams.Message} message
 * @return {Q.Event}
 */
Streams.onMessageUnseen = new Q.Event();

/**
 * Returns Q.Event that occurs after a stream is constructed on the client side
 * @event onConstruct
 * @param {String} type type of the stream being constructed on the client side
 * @return {Q.Event}
 */
Streams.onConstruct = Q.Event.factory(priv._constructHandlers, [""]);

/**
 * Returns Q.Event that occurs when a stream is obtained via Streams.get()
 * and gets pulled from the server again (whether it changed or not).
 * If you just want to take some action whenever any field in the stream changes
 * (via Stream.update() method, which is called for most standard Streams/ messages)
 * then use the Streams.Stream.onFieldChanged event factory instead.
 * @event onRefresh
 * @param {String} type type of the stream being refreshed on the client side
 * @return {Q.Event}
 */
Streams.onRefresh = Q.Event.factory(priv._refreshHandlers, [""]);

/**
 * Returns Q.Event that occurs when a stream is first retained by the client
 * @event onRetain
 * @param {String} type type of the stream being retained on the client side
 * @return {Q.Event}
 */
 Streams.onRetain = Q.Event.factory(priv._retainHandlers, [""]);

 /**
 * Returns Q.Event that occurs when a stream is finally released on the client
 * @event onRelease
 * @param {String} type type of the stream being released on the client side
 * @return {Q.Event}
 */
Streams.onRelease = Q.Event.factory(priv._refreshHandlers, [""]);

/**
 * Returns Q.Event that occurs when an avatar has been returned, possibly
 * because it was refreshed. Any tools displaying an avatar should
 * add a handler to this event, and refresh their avatar displays.
 * @event onAvatar
 * @param {String} userId the id of the user whose avatar it is
 * @return {Q.Event}
 */
Streams.onAvatar = Q.Event.factory(priv._avatarHandlers, [""]);

/**
 * This event is fired when preloaded streams were constructed.
 * Wait for it whenever you want to give a chance for
 * preloaded streams to fill Q.Streams.get cache.
 * @event onPreloaded
 */
Streams.onPreloaded = new Q.Event();

/**
 * This event is fired when a dialog is presented to a newly invited user.
 * @event onInvitedDialog
 */
Streams.onInvitedDialog = new Q.Event();

/**
 * This event is fired when the invited user takes the first action after
 * entering their name. It is a good time to start playing any audio, etc.
 * @event onInvitedUserAction
 */
Streams.onInvitedUserAction = new Q.Event();

/**
 * Event occurs when the user enters their full name after following an invite,
 * completing their registration.
 * The default handler for this event, added under "Streams" key, triggers Q.Users.onComplete event.
 * Any plugin or app can override it by replacing the handler under the "Streams" key with
 * their own handler, which implements a flow after invite is complete.
 * That handler is responsible for triggering Q.Users.onComplete event
 * when the flow is completed.
 * @event onInviteComplete
 */
/**
 * Participant-role helpers.
 * @class Streams.Participant
 */
Streams.Participant = Streams.Participant || {};

/**
 * Which participant roles the logged-in user may grant on a stream.
 *
 * Use this to decide whether to show an "add roles" control at all: it comes
 * back empty both when the stream type declares no vocabulary and when the
 * viewer is entitled to grant none of it, so a caller never has to tell those
 * two apart to know there is nothing to offer.
 *
 * Results are cached per (publisherId, streamName) for the page, since the
 * answer only changes when someone's own roles change.
 *
 * @method rolesAvailable
 * @static
 * @param {String} publisherId
 * @param {String} streamName
 * @param {Function} callback Receives (err, array of {role, title, emoji})
 */
Streams.Participant.rolesAvailable = Q.getter(
function _Streams_Participant_rolesAvailable(publisherId, streamName, callback) {
	Q.req('Streams/participantRoles', ['data'], function (err, response) {
		var msg = Q.firstErrorMessage(err, response && response.errors);
		if (msg) {
			return Q.handle(callback, this, [msg, []]);
		}
		var data = Q.getObject('slots.data', response) || {};
		Q.handle(callback, this, [null, data.available || []]);
	}, {
		fields: { publisherId: publisherId, streamName: streamName }
	});
}, {
	cache: Q.Cache.document('Streams.Participant.rolesAvailable', 100)
});

/**
 * Occurs once a followed invite has been resolved, whether the user accepted or
 * declined, and whether that happened in a dialog or by auto-accept on the
 * server. First parameter is a Boolean: true if accepted. This is the seam for
 * whatever flow comes next, e.g. onboarding.
 * @event onInviteResolved
 */
Streams.onInviteResolved = new Q.Event();

Streams.onInviteComplete = new Q.Event(function () {
	Q.handle(Q.Users.onComplete);
}, 'Streams');

/**
 * Connects or reconnects sockets for all participating streams
 * @private
 * @static
 * @method _connectSockets
 * @param {Boolean} refresh
 */
function _connectSockets(refresh) {
	if (!Users.loggedInUser) {
		return false;
	}
	// Retain Streams/invited so invite messages reach this client even when
	// Users.Socket.emitToUser misses. The online-invite handler listens on
	// Streams.onMessage directly (not showNoticeIfSubscribed), so retention
	// does not suppress the consent dialog.
	var uid = Users.loggedInUser.id;
	Streams.retainWith('Streams').get(uid, 'Streams/participating');
	Streams.retainWith('Streams').get(uid, 'Streams/invited');
	if (refresh) {
		_debouncedRefresh();
	}
	Q.Streams.related(Users.loggedInUser.id, 'Streams/participating', null, true, {
		nodeUrlsOnly: true
	}, function (err) {
		var n = this.nodeUrls;
		if (!n) {
			return;
		}
		for (var i=0, l = n.length; i < l; ++i) {
			Q.Socket.connect('/Q', n[i], function (err, qs, ns, url) {
				if (err) {
					return;
				}
				priv._connectedNodes[url] = qs;
				// PeerMesh: attach WebRTC mesh if available
				if (typeof Q.PeerMesh !== 'undefined') {
					Q.PeerMesh.forNodeUrl(url).attach(qs, {
						interceptEphemeral: ['Streams/ephemeral'],
						accelerateDurable:  ['Streams/post']
					});
				}
			});
			priv._connectedNodes[n[i]] = true;
		}
	});
}

/**
 * Disconnects all Streams sockets which have been connected.
 * Note that this also affects other plugins that might be listening on the sockets
 * (maybe we should have another thing, I don't know, but for now it's ok).
 * @private
 * @static
 * @method _disconnectSockets
 */
function _disconnectSockets() {
	Q.Socket.disconnectAll();
}

/**
 * A convenience method to get the URL of the streams-related action
 * @static
 * @method actionUrl
 * @param {String} publisherId The id of the publisher
 * @param {String} streamName The name of the stream
 * @param {String} [what='stream'] Can be one of 'stream', 'message', 'relation', etc.
 * @return {String} The corresponding URL
 */
Streams.actionUrl = function(publisherId, streamName, what) {
	if (!what) {
		what = 'stream';
	}
	switch (what) {
		case 'stream':
		case 'message':
		case 'relation':
			return Q.action("Streams/"+what, {
				'publisherId': publisherId,
				'name': streamName,
				'Q.clientId': Q.clientId()
			});
		default:
			return null;
	}
};

Q.Video.upload.muse = '{{Streams}}/js/methods/Streams/video/upload/muse.js';
Q.Video.upload.vimeo = '{{Streams}}/js/methods/Streams/video/upload/vimeo.js';

Q.Text.addFor(
	['Q.Tool.define', 'Q.Template.set'],
	'Streams/', ["Streams/content"]
);
Q.Tool.define({
	"Users/avatar"		 : "{{Streams}}/js/tools/avatar.js", // override for Users/avatar tool
	"Streams/chat"		 : {
		js: "{{Streams}}/js/tools/chat.js",
		css: "{{Streams}}/css/tools/chat.css"
	},
	"Streams/mentions/chat": "{{Streams}}/js/tools/mentions/chat.js",
	"Streams/comments"	 : "{{Streams}}/js/tools/comments.js",
	"Streams/photoSelector": "{{Streams}}/js/tools/photoSelector.js",
	"Streams/userChooser"  : "{{Streams}}/js/tools/userChooser.js",
	"Streams/participants" : {
		js: "{{Streams}}/js/tools/participants.js",
		css: "{{Streams}}/css/tools/participants.css"
	},
	"Streams/basic"		: "{{Streams}}/js/tools/basic.js",
	"Streams/access"	   : {
		js: "{{Streams}}/js/tools/access.js",
		text: ["Streams/access"]
	},
	"Streams/subscription" : "{{Streams}}/js/tools/subscription.js",
	"Streams/interests"	: "{{Streams}}/js/tools/interests.js",
	"Streams/markdown": {
		js: "{{Streams}}/js/tools/markdown.js",
		css: "{{Streams}}/css/tools/markdown.css"
	},
	"Streams/lookup"	   : "{{Streams}}/js/tools/lookup.js",
	"Streams/relate"	   : "{{Streams}}/js/tools/relate.js",
	"Streams/related"	  : "{{Streams}}/js/tools/related.js",
	"Streams/related/menu"	  : "{{Streams}}/js/tools/related/menu.js",
	"Streams/inplace"	  : "{{Streams}}/js/tools/inplace.js",
	"Streams/html"		 : "{{Streams}}/js/tools/html.js",
	"Streams/preview"  	   : "{{Streams}}/js/tools/preview.js",
	"Streams/image/preview": "{{Streams}}/js/tools/image/preview.js",
	"Streams/image/chat": {
		js: "{{Streams}}/js/tools/image/chat.js",
		css: "{{Streams}}/css/tools/previews.css"
	},
	"Streams/tree": "{{Streams}}/js/tools/tree.js",
	"Streams/markdown/chat": "{{Streams}}/js/tools/markdown/chat.js",
	"Streams/file/preview" : "{{Streams}}/js/tools/file/preview.js",
	"Streams/category/preview" : "{{Streams}}/js/tools/category/preview.js",
	"Streams/category"	 : "{{Streams}}/js/tools/category.js",
	"Streams/form"		 : "{{Streams}}/js/tools/form.js",
	"Streams/import"	   : "{{Streams}}/js/tools/import.js",
	"Streams/activity"	 : "{{Streams}}/js/tools/activity.js",
	"Streams/fileManager"  : "{{Streams}}/js/tools/fileManager.js",
	"Streams/image/album": "{{Streams}}/js/tools/image/album.js",
	"Streams/gallery": {
		js: "{{Streams}}/js/tools/gallery.js",
		css: "{{Streams}}/css/tools/gallery.css"
	},
	"Streams/default/preview": "{{Streams}}/js/tools/default/preview.js",
	"Streams/question/preview": "{{Streams}}/js/tools/question/preview.js",
	"Streams/answer/preview": "{{Streams}}/js/tools/answer/preview.js",
	"Streams/question": "{{Streams}}/js/tools/question.js",
	"Streams/player": function () {
		// does nothing
	},
	"Streams/audio/preview" : "{{Streams}}/js/tools/audio/preview.js",
	"Streams/audio/chat" : {
		js: "{{Streams}}/js/tools/audio/chat.js",
		css: "{{Streams}}/css/tools/previews.css"
	},
	"Streams/video/preview" : {
		js :"{{Streams}}/js/tools/video/preview.js",
		css: "{{Streams}}/css/tools/previews.css"
	},
	"Streams/video/chat" : {
		js: "{{Streams}}/js/tools/video/chat.js",
		css: "{{Streams}}/css/tools/previews.css"
	},
	"Streams/question/chat" : "{{Streams}}/js/tools/question/chat.js",
	"Streams/pdf/preview" : {
		js: "{{Streams}}/js/tools/pdf/preview.js",
		css: "{{Streams}}/css/tools/previews.css"
	},
	"Streams/pdf/chat" : {
		js: "{{Streams}}/js/tools/pdf/chat.js",
		css: "{{Streams}}/css/tools/previews.css"
	},
	"Streams/image/album/preview": "{{Streams}}/js/tools/album/preview.js",
	"Streams/chat/preview": "{{Streams}}/js/tools/chat/preview.js",
	"Streams/topic/preview": {
		js: "{{Streams}}/js/tools/topic/preview.js",
		css: "{{Streams}}/css/tools/previewTopic.css"
	},
	"Streams/topic": {
		js: "{{Streams}}/js/tools/topic.js",
		css: "{{Streams}}/css/tools/topic.css"
	},
	"Streams/experience": "{{Streams}}/js/tools/experience.js",
	"Streams/groupPhoto" : {
		js: ["{{Streams}}/js/tools/groupPhoto.js"],
		css: "{{Streams}}/css/tools/groupPhoto.css",
		text: ["Streams/content", "Q/content"]
	},
	"Streams/task/preview": {
		js: "{{Streams}}/js/tools/task/preview.js",
		css: "{{Streams}}/css/tools/previewTask.css"
	},
	"Streams/metrics": {
		js: ["{{Streams}}/js/jquery.canvasjs.min.js", "{{Streams}}/js/tools/metrics.js"],
		css: "{{Streams}}/css/tools/metrics.css"
	},
	"Streams/video/animatedThumbnail": {
		js: "{{Streams}}/js/tools/video/animatedThumbnail.js",
		css: "{{Streams}}/css/tools/video/animatedThumbnail.css"
	},
	"Streams/image/coverflow": {
		js: "{{Streams}}/js/tools/image/coverflow.js"
	},
	"Streams/QRconnect": {
		js: "{{Streams}}/js/tools/QRconnect.js",
		css: "{{Streams}}/css/tools/QRconnect.css"
	},
});

Streams.Chat = {
	extensions: [
		'Streams/mentions/chat',
		'Streams/question/chat',
		'Streams/audio/chat',
		'Streams/video/chat',
		'Streams/pdf/chat',
		'Streams/image/chat'
	]
};

/**
 * Used to mark some streams as public, so that Streams.get()
 * will initiate public batch fetching of these streams.
 * This results in much faster fetching of streams across
 * multiple publishers in a batch, but doesn't support getting
 * related participants, messages, templates, mutable, etc.
 * @method arePublic
 * @static
 * @param {Object} publishersAndNames Should be a structure containing { publisherId: { name: true } } pairs
 */
Streams.arePublic = function _Streams_Stream_isPublic (
	publishersAndNames	
) {
	for (var publisherId in publishersAndNames) {
		for (var name in publishersAndNames[publisherId]) {
			priv._publicStreams[publisherId] = priv._publicStreams[publisherId] || {};
			priv._publicStreams[publisherId][name] = true;
		}
	}
};

//var _publicStreams = Streams.arePublic.collection = {};
priv._publicStreams = Streams.arePublic.collection = {};

Streams.retainedStreams = function (key) {
	if (key === undefined) {
		return priv._retainedStreams;
	}
	return priv._retainedByKey[key];
};

Streams.retainingKeys = function (publisherId, streamName) {
	if (publisherId === undefined) {
		return priv._retainedByStream;
	}
	var ps = Streams.key(publisherId, streamName);
	return priv._retainedByStream[ps];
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

var _Streams_batchFunction_options = {
	avatar: {
		preprocess: function (args) {
			var userIds = [], i;
			for (i=0; i<args.length; ++i) {
				userIds.push(args[i][0]);
			}
			return {userIds: userIds};
		},
		max: 100
	},
	batch: {
		max: 100
	}
};

/**
 * Create a new stream
 * @static
 * @method create
 * @param {Object} fields
 *  Should contain at least the publisherId and type of the stream.
 *  Fields are passed to the Streams/stream POST handler.
 *  See documentation for that handler for what fields can be passed,
 *  including things like "private": ["invite"], "notices": true or "accessProfileName": "public"
 *  The attributes field can be an object.
 * @param {Function} callback
 *	if there were errors, first parameter is the error message
 *  otherwise, first parameter is null and second parameter is a Streams.Stream object
 * @param {Object} [related] Optional information to add a relation from the newly created stream to another one. Can include:
 *   @param {String} [related.publisherId] the id of whoever is publishing the related stream
 *   @param {String} [related.streamName] the name of the related stream
 *   @param {Mixed} [related.type] the type of the relation
 *   @param {Mixed} [related.weight=1] the weight of the relation, if user has at least testWriteLevel('relations')
 * @param {Object} [options] Any extra options involved in creating the stream
 *   @param {Object} [options.fields] Used to override any other fields passed in the request
 *   @param {Object} [options.streamName] Overrides fields.name . You can set a specific stream name from Streams/possibleUserStreams config
 *   @param {String} [options.filename] Overrides the default filename for file uploads
 *   @param {HTMLElement} [options.form] If you want to upload a file or an icon, pass
 *	a form element here which includes input elements of type "file", named "file" or "icon".
 *	If they have files selected in them, they will be passed along with the rest of the
 *	fields. Setting this option will cause a call to Q.formPost which will load the result
 *	in an iframe. That resulting webpage must contain javascript to call the resultFunction.
 * @param {String} [options.resultFunction=null] The path to the function to handle inside the
 *	contentWindow of the resulting iframe, e.g. "Foo.result".
 *	Your document is supposed to define this function if it wants to return results to the
 *	callback's second parameter, otherwise it will be undefined
 */
Streams.create = new Q.Method({
    /**
    * Occurs when Streams.create encounters an error trying to create a stream on the server
    * @event create.onError
    */
    onError: new Q.Event()
});

/**
 * Operates with dialogs.
 * @class Streams.Dialogs
 */
Streams.Dialogs = Q.Method.define({
	subscription: new Q.Method(),
	access: new Q.Method(),
    invite: new Q.Method({
        options: {
            templateName: "Streams/templates/invite/dialog",
            photo: true
        }       
    })
}, '{{Streams}}/js/methods/Streams/Dialogs', function () {
	return [Users, Streams];
});

/**
 * Operates with tools.
 * @class Streams.Tool
 */
Streams.Tool = Q.Method.define({
	preload: new Q.Method(),
	preloadByStream: new Q.Method(),
	preloadRelated: new Q.Method()
}, '{{Streams}}/js/methods/Streams/Tool', function () {
	return [Users, Streams];
});

/**
 * Does querySelectorAll for elements corresponding to Streams/preview tools.
 * Use Q.each() with the result.
 * @method previews
 * @static
 * @param {String} streamName
 * @return NodeList
 */
Streams.Tool.previews = function (publisherId, streamName, callback) {
	return document.querySelectorAll(
		".Streams_preview_tool[data-publisherid='"
		+ publisherId.encodeHTML() + "'][data-streamname='" 
		+ streamName.encodeHTML() + "']"
	);
};

Streams.Tool.highlightPreviews = function (toolName, options) {
	return Q.Tool.onActivate(toolName).set(function () {
		var o = options || {};
		var tool = this;
		var state = tool.state;
		var addClassToPreviews = o.addClassToPreviews || 'Q_selected';
		Q.each(Streams.Tool.previews(state.publisherId, state.streamName), function () {
			if ((!o.filter || o.filter(this))
			&& !this.hasClass('Streams_internal_preview')) {
				this.addClass(addClassToPreviews);
			}
		});
		Q.Tool.onActivate('Streams/preview').set(function () {
			if ((!o.filter || o.filter(this))
			&& this.state.publisherId == state.publisherId
			&& this.state.streamName == state.streamName
			&& !this.element.hasClass('Streams_internal_preview')) {
				this.element.addClass(addClassToPreviews);
			}
		}, tool);
		if (!o.filter || o.filter(this)) {
			tool.Q.beforeRemove.setOnce(function () {
				var state = this.state;
				Q.each(Streams.Tool.previews(state.publisherId, state.streamName), function () {
					this.removeClass(addClassToPreviews);
				});
			}, tool);
		}
	});
};

/**
 * @class Streams
 */

priv.onCalledHandler = function _onCalledHandler(args, shared) {
	shared.retainUnderKey = priv._retain;
	priv._retain = undefined;
}

priv.onResultHandler = function _onResultHandler(subject, params, args, shared, original) {
	var key = shared.retainUnderKey;
	if (key == undefined || params[0] || !subject) {
		return; // either retainWith was not called or an error occurred during the request
	}
	if (Streams.isStream(subject)) {
		subject.retain(key);
	} else {
		if (Streams.isStream(subject.stream)) {
			subject.stream.retain(key);
		}
		Q.each(subject.streams, 'retain', [key]);
		Q.each(subject.relatedStreams, 'retain', [key]);
	}
}

/**
 * Gets a stream from the server. Works with batch getting functionality.
 * @static
 * @method get
 * @param {String} publisherId Publisher's user id
 * @param {String} streamName Name of the stream published by this publisher
 * @param {Function} callback
 *	If there were errors, first parameter is an array of errors.
 *  Otherwise, first parameter is null and second parameter is a Streams.Stream object.
 *  The third parameter can contain more retrieved objects, under keys like "messages" and "participants"
 * @param {object} [extra] Optional object which can include the following keys:
 *   @param {Number|Object} [extra.participants=0] Optionally fetch up to that many participants
 *   @param {Number|Object} [extra.messages=0] Optionally fetch up to that many latest messages
 *   @param {String} [extra.messageType] optional String specifying the type of messages to fetch
 *   @param {Array} [extra.withMessageTotals] an array of message types to get messageTotals for in the returned stream object
 *   @param {Array} [extra.withRelatedToTotals] an array of relation types to get relatedToTotals for in the returned stream object
 *   @param {Array} [extra.withRelatedFromTotals] an array of relation types to get relatedFromTotals for in the returned stream object
 *   @param {Boolean} [extra.cacheIfMissing] defaults to false. If true, caches the "missing stream" result.
 *   @param {Array} [extra.fields] the stream is obtained again from the server
 *	if any fields named in this array are == null
 *   @param {Mixed} [extra."$Module_$fieldname"] any other fields you would like can be added, to be passed to your hooks on the back end
 */
Streams.get = Q.getter(function _Streams_get(publisherId, streamName, callback, extra) {
	var args = arguments;
	var f;
	var url = Q.action('Streams/stream?') +
		Q.queryString({"publisherId": publisherId, "name": streamName});
	var slotNames = ['stream'];
	if (!publisherId) {
		throw new Q.Error("Streams.get: publisherId is empty");
	}
	if (!streamName) {
		throw new Q.Error("Streams.get: streamName is empty");
	}
	if (Q.getObject([publisherId, streamName], priv._publicStreams)) {
		extra = extra || {};
		extra.public = 1;
	}
	if (extra) {
		if (extra.participants) {
			url += '&'+$.param({"participants": extra.participants});
			slotNames.push('participants');
		}
		if (extra.messages) {
			url += '&'+$.param({messages: extra.messages});
			slotNames.push('messages');
		}
		if (f = extra.fields) {
			for (var i=0, l=f.length; i<l; ++i) {
				var cached = Q.Streams.get.cache.get([publisherId, streamName]);
				if (cached && cached.subject.fields[f[i]] == null) {
					// get the stream again, since a field may have changed
					Q.Streams.get.forget(publisherId, streamName, null, extra);
					break;
				}
			}
		}
	}
	var func = Q.Streams.batchFunction(Q.baseUrl({
		publisherId: publisherId,
		streamName: streamName
	}));
	func.call(this, 'stream', slotNames, publisherId, streamName,
		function Streams_get_response_handler (err, data) {
			var msg = Q.firstErrorMessage(err, data);
			if (!msg && (!data || !data.stream)) {
				msg = "Streams.get: data.stream is missing";
			}
			if (msg) {
				var forget = false;
				if (err && err[0] && err[0].classname === "Q_Exception_MissingRow") {
					if (!extra || !extra.cacheIfMissing) {
						forget = true;
					}
				} else {
					forget = true;
				}
				if (forget && Q.Streams.get.forget) {
					Q.Streams.get.forget.apply(this, args);
					setTimeout(function () {
						Q.Streams.get.forget.apply(this, args);
					}, 0);
				}
				Q.Streams.onError.handle.call(this, err, data);
				Q.Streams.get.onError.handle.call(this, err, data);
				return callback && callback.call(this, err, data);
			}
			if (Q.isEmpty(data.stream)) {
				var msg = "Stream " + publisherId + " " + streamName + " is not available";
				var err = msg;
				Q.Streams.onError.handle(err, [err, data, null]);
				return callback && callback.call(null, err, null, extra);
			}
			Q.Streams.Stream.construct(
				data.stream,
				{
					messages: data.messages,
					participants: data.participants
				},
				function Streams_get_construct_handler(err, stream, extra) {
					var msg;
					if (msg = Q.firstErrorMessage(err)) {
						Q.Streams.onError.handle(msg, [err, data, stream]);
					}
					var ret = callback && callback.call(stream, err, stream, extra);
					if (ret === false) {
						return false;
					}
					if (msg) return;

					// The onRefresh handlers occur after the other callbacks
					var f = stream.fields;
					var handler = Q.getObject([f.type], priv._refreshHandlers);
					Q.handle(handler, stream, []);
					handler = Q.getObject(
						[f.publisherId, f.name],
						priv._streamRefreshHandlers
					);
					Q.handle(handler, stream, []);
					Q.Streams.get.onStream.handle.call(stream);

					return ret;
				},
				true // so the callback will already have the cache set
			);
		}, extra);
}, {
	callbackIndex: 2,
	throttle: 'Streams.get',
	cache: {
		
	},
	prepare: function (subject, params, callback) {
		if (Streams.isStream(subject)) {
			return callback(subject, params);
		}
		if (params[0]) {
			return callback(subject, params);
		}
		Stream.construct(subject, {}, function () {
			params[1] = this;
			callback(this, params);
		});
	}
});
Streams.get.onCalled.set(priv.onCalledHandler, 'Streams');
Streams.get.onResult.set(priv.onResultHandler, 'Streams');
priv._retain = undefined;

/**
 * Occurs when Streams.get encounters an error loading a stream from the server
 * @event get.onError
 */
Streams.get.onError = new Q.Event();
/**
 * Occurs when Streams.get constructs a stream loaded from the server
 * @event get.onStream
 */
Streams.get.onStream = new Q.Event();

Streams.get.options = {
	isGetter: true,
	cache: Q.Cache[Streams.cache.where || 'document']("Streams.get", 100, {
		beforeEvict: {
			Streams: function (item) {
				var publisherId = Q.getObject('subject.fields.publisherId', item);
				var streamName = Q.getObject('subject.fields.name', item);
				if (publisherId && streamName) {
					var ps = Streams.key(publisherId, streamName);
					if (priv._retainedByStream[ps]) {
						return false; // don't evict retained streams from cache
					}
				}
			}
		}
	})
};

/**
 * Refreshes all the streams the logged-in user is participating in
 * If your app is using socket.io, then calling this manually is largely unnecessary.
 * @static
 * @method refresh
 * @param {Function} callback optional callback
 * @param {Object} [options] A hash of options, including:
 *   @param {Boolean} [options.messages] If set to true, then besides just reloading the stream, attempt to catch up on the latest messages
 *   @param {Number} [options.max] The maximum number of messages to wait and hope they will arrive via sockets. Any more and we just request them again.
 *   @param {Array} [options.duringEvents] Streams.refresh.options.duringEvents are the window events that can lead to an automatic refresh
 *   @param {Number} [options.minSeconds] Streams.refresh.options.minEvents is the minimum number of seconds to wait between automatic refreshes
 *   @param {Number} [options.timeout] The maximum amount of time to wait and hope the messages will arrive via sockets. After this we just request them again.
 *   @param {Number} [options.unlessSocket] Whether to avoid doing any requests when a socket is attached
 *   @param {Object} [options.changed=null] An Object of {fieldName: true} pairs naming fields to trigger change events for, even if their values stayed the same.
 *   @param {Boolean} [options.evenIfNotRetained] If the stream wasn't retained (for example because it was missing last time), then refresh anyway
 *   @param {Object} [options.extra] Any extra parameters to pass to the callback
 * @return {boolean} whether the refresh occurred
 */
Streams.refresh = function (callback, options) {
	if (!Q.isOnline()) {
		Q.handle(callback, this, [false]);
		return false;
	}
	var now = Date.now();
	if (now - Streams.refresh.lastTime < Streams.refresh.options.minSeconds * 1000) {
		Q.handle(callback, this, [false]);
		return false;
	}
	Streams.refresh.lastTime = now;
	var p = new Q.Pipe(Object.keys(priv._retainedByStream), callback);
	Streams.refresh.beforeRequest.handle(callback, Streams, options);
	Q.each(priv._retainedByStream, function (ps) {
		var parts = ps.split("\t");
		Stream.refresh(parts[0], parts[1], p.fill(ps), options);
	});
	priv._retain = undefined;
	return true;
};

Streams.refresh.options = {
	duringEvents: ['focus', 'pageshow'],
	minSeconds: 3
};
Streams.refresh.lastTime = 0;
Streams.refresh.beforeRequest = new Q.Event();

/**
 * When a stream is retained, it is refreshed when Streams.refresh() or
 * stream.refresh() are called. You can release it with stream.release().
 * Call this function in a chain before calling Streams.get, Streams.related, etc.
 * in order to set the key for retaining the streams those functions obtain.
 * @static
 * @method retainWith
 * @param {String|true} key 
 * @return {Object} returns Streams object for chaining with .get() or .related()
 */
Streams.retainWith = function (key) {
	priv._retain = Q.calculateKey(key, priv._retainedByKey);
	return Streams;
};


/**
 * Releases all retained streams under a given key. See Streams.retain()
 * It also closes sockets corresponding to all the released streams,
 * if they were the last streams to be retained on their respective nodes.
 * @static
 * @method release
 * @param {String|true} key
 */
Streams.release = function (key) {
	key = Q.calculateKey(key);
	if (priv._retainedByKey[key]) {
		for (var ps in priv._retainedByKey[key]) {
			if (Q.isEmpty(priv._retainedByStream[ps])) {
				continue;
			}
			var parts = ps.split("\t");
			var publisherId = parts[0];
			var streamName = parts[1];

			delete priv._retainedByStream[ps][key];
			if (Q.isEmpty(priv._retainedByStream[ps])) {
				Q.Streams.Stream.neglect(publisherId, streamName);
				var stream = priv._retainedStreams[ps];
				delete(priv._retainedByStream[ps]);
				delete(priv._retainedStreams[ps]);
				_disconnectStreamNode(publisherId, streamName, ps);
				Q.handle([
					Stream.onRelease.ifAny(publisherId, ""),
					Stream.onRelease.ifAny(publisherId, streamName),
					Streams.onRelease.ifAny(Q.getObject('fields.type', stream))
				], stream, [key]);
			}
		}
	}
	delete priv._retainedByKey[key];
};

Streams.invite = new Q.Method({
    options: {
		readLevel: 15, // readLevel "teaser" by default
        followup: "future",
        identifierTypes: ["email", "mobile"],
        youCanNowPasteDuration: 10000
    }
});

Streams.followup = new Q.Method({
    options: {
        show: "alert",
        email: {
            subject: 'Streams/followup/email/subject',
            body: 'Streams/followup/email/body',
            alert: 'Streams/followup/email/alert',
            title: Q.text.Streams.followup.email.title,
            confirm: 'Streams/followup/email/confirm'
        },
        mobile: {
            text: 'Streams/followup/mobile',
            alert: 'Streams/followup/mobile/alert',
            title: Q.text.Streams.followup.mobile.title,
            confirm: 'Streams/followup/mobile/confirm'
        }
    }
});

Streams.related = new Q.Method({
    options: {
        withParticipant: true
    },
    /**
     * Get lists of { timestamp, publisherId, streamName }
     * for displaying countdowns and calling functions like switchTo.
     * It assumes that the relation weights are timestamps.
     * @method related.ByTimestamps
     * @param {String} publisherId publisher of the category stream
     * @param {String} streamName name of the category stream
     * @param {String|Array|null} relationType the type of the relation, to filter by if any
     * @param {Object} options you can pass options to Streams.related here, such as "min" and "max"
     * @param {Function} callback Receives (err, results) where results is an array
     *  of objects with keys "timestamp", "publisherId", "streamName"
     */
    byTimestamps: function(publisherId, streamName, relationType, options, callback) {
        if (Q.typeOf(options) === 'function') {
            callback = options;
            options = {};
        }
        var o = Q.extend({}, Streams.related.byTimestamps.options, options, {
            relationsOnly: true
        });
        Q.Streams.related(publisherId, streamName, relationType, true, o,
        function (err) {
            var msg = Q.firstErrorMessage(err);
            if (msg) {
                Q.handle(callback, null, [msg]);
                return console.warn(msg);
            }
            var results = [];
            Q.each(this.relations, function () {
                results.push({
                    timestamp: this.weight,
                    publisherId: this.fromPublisherId,
                    streamName: this.fromStreamName
                });
            });
            Q.handle(callback, this, [null, results]);
        });
    },
    /**
    * Occurs when Streams.related encounters an error loading the response from the server
    * @event related.onError
    */
    onError: new Q.Event()
}, {
	isGetter: true,
	cache: Q.Cache[Streams.cache.where || 'document']("Streams.related", 100)
});

Streams.socketRequest = new Q.Method();

Streams.relate = new Q.Method();

Streams.unrelate = new Q.Method();

Streams.updateRelation = new Q.Method();

Streams.showNoticeIfSubscribed = new Q.Method();

/**
 * Class with functionality to operate with Metrics
 * @class Streams.Metrics
 * @constructor
 * @param {Object} params JSON object with necessary params
 * @param {number} params.period Seconds period to send data to server
 * @param {number} params.predefined Seconds period to send data to server
 * @param {boolean|Object} params.useFaces If true, used Users.Faces with debounce=30. If false - don't use Users.Faces.
 * If object - use this object as params for Users.Faces.
 */
Streams.Metrics = function (params) {
	var that = this;

	this.publisherId = Q.getObject("publisherId", params) || null;
	this.streamName = Q.getObject("streamName", params) || null;

	if (!this.publisherId) {
		console.warn("Streams.Metrics: publisherId undefined");
	}

	if (!this.streamName) {
		console.warn("Streams.Metrics: streamName undefined");
	}

	// set useFaces option
	this.useFaces = Q.getObject("useFaces", params);
	if (this.useFaces === true) {
		this.useFaces = {
			debounce: 30
		};
	}

	/**
	 * Seconds period to send data to server
	 */
	this.period = (Q.getObject("period", params) || 60) * 1000;

	// min period to compare with prev value to decide if this continue of watching or seeked to new position
	this.minPeriod = Q.getObject("minPeriod", params) || 2;

	/**
	 * Data saved before send to server
	 */
	this.predefined = Q.getObject("predefined", params) || [];

	/**
	 * Save time as metrics locally before save
	 * @method add
	 * @param {number} value
	 */
	this.add = function (value) {

		// check active
		if (Q.isDocumentHidden()) {
			return;
		}

		// check faces — only enforced when useFaces was actually requested;
		// that.face is never set at all otherwise (only the useFaces block
		// below ever assigns it), so this used to unconditionally block
		// every caller that didn't opt into face tracking — which is every
		// current caller (Q/video.js, Safecloud/video.js) — meaning
		// predefined never got populated and the periodic POST below never
		// had anything to send, regardless of how long playback ran.
		if (that.useFaces && !that.face) {
			return;
		}

		// iterate all periods and try to find the period which continue value is
		var sorted = false;
		Q.each(that.predefined, function (i, period) {
			if (sorted) {
				return;
			}

			var start = period[0];
			var end = period[1] || start;

			if (value >= start && value <= end) {
				sorted = true;
			}
			else if (value > end && value < end + that.minPeriod) {
				period[1] = value;
				sorted = true;
			}
			else if (value < start && value > start - that.minPeriod) {
				period[0] = value;
				sorted = true;
			}
		});

		// if suitable period not found, create new priod
		if (!sorted) {
			that.predefined.push([value]);
		}
	};


	/**
	 * Stop timer interval
	 * @method stop
	 */
	this.stop = function () {
		that.timerId && clearInterval(that.timerId);
		that.faces && that.faces.stop();
	};

	if (this.useFaces) {
		Q.ensure('Q.Users.Faces', function () {
			that.faces = new Q.Users.Faces(that.useFaces);
			that.faces.start(function () {
				that.faces.onEnter.add(function () {
					that.face = true;
				});
				that.faces.onLeave.add(function () {
					that.face = false;
				});
			});
		});
	}

	/**
	 * Start timer interval
	 */
	this.timerId = setInterval(function () {
		if (!that.publisherId || !that.streamName) {
			return;
		}

		if (Q.isEmpty(that.predefined)) {
			return;
		}

		Q.req("Streams/metrics", [], function (err, response) {
			var msg = Q.firstErrorMessage(err, response && response.errors);
			if (msg) {
				return console.warn(msg);
			}

			Q.handle(params.callback);
		}, {
			method: "post",
			fields: {
				publisherId: that.publisherId,
				streamName: that.streamName,
				metrics: that.predefined,
				minPeriod: that.minPeriod
			}
		});

		that.predefined = [];
	}, this.period);
};

/**
 * Returns the type name to display from a stream type.
 * If none is set, try to figure out a displayable title from a stream's type.
 * It expects all relevant text files to have already been loaded override anything in Q.text.Streams
 * @method displayType
 * @param {String} type
 * @param {Object} [options] Options to use with Q.Text.get, and also
 * @param {string} [options.plural=false] Whether to display plural, when available
 * @return {String} the displayType
 */
Streams.displayType = function _Streams_displayType(type, options) {
	var parts = type.split('/');
	var module = parts.shift();
	var ret = parts.pop();
	options = options || {};
	var field = 'displayType' + (options.plural ? 'Plural' : '');
	var result = Q.getObject(['types', type, field], Q.text.Streams);
	if (options.plural) {
		result = Q.getObject(['types', type, 'displayTypePlural'], Q.text.Streams) || result;
	}
	return result || ret.toCapitalized();
};

/**
 * Use this to check whether variable is a Q.Streams.Stream object
 * @static
 * @method isStream
 * @param {mixed} value
 * @return {boolean}
 */
Streams.isStream = function (value) {
	return Q.getObject('constructor.isConstructorOf', value) === 'Q.Streams.Stream';
};

/**
 * Use this to check whether variable is a Q.Streams.Message object
 * @static
 * @method isMessage
 * @param {mixed} value
 * @return {boolean}
 */
Streams.isMessage = function (value) {
	return Q.getObject('constructor.isConstructorOf', value) === 'Q.Streams.Message';
};

/**
 * Converts the publisherId and the first 24 characters of
 * an ID that is typically used as the final segment in a streamName
 * to a hex string starting with "0x" representing a uint256 type.
 * Both inputs are padded by 0's on the right in the hex string.
 * For example Streams::toHexString("abc", "def") returns
 * 0x6162630000000000646566000000000000000000000000000000000000000000
 * while Streams::toHexString("abc/123", "def") returns
 * 0x616263000000007b646566000000000000000000000000000000000000000000
 * @static
 * @method toHexString
 * @param {string} publisherId - Takes the first 8 ASCII characters
 * @param {string|integer} [streamId] - Takes the first 24 ASCII characters, or an unsigned integer up to PHP_INT_MAX
 *  If the $streamId contains a slash, then the first part is interpreted as an unsigned integer up to 255,
 *  and determines the 15th and 16th hexit in the string. This is typically used for "seriesId" under a publisher.
 * @param {boolean} [isNotNumeric] - Set to true to encode $streamId as an ASCII string, even if it is numeric
 * @return {string} A hex string starting with "0x..." followed by 16 hexits and then 24 hexits.
 */
Streams.toHexString = function (publisherId, streamId, isNotNumeric) {
	streamId = streamId || '';
	var parts = publisherId.split("/");
	var seriesId = null;
	var hexFirstPart = publisherId.substring(0, 8).asc2hex().padEnd(16, 0);
	if (parts.length > 1) {
		seriesId = parseInt(parts[1]);
		if (seriesId > 255 || seriesId < 0 || Math.floor(seriesId) !== seriesId) {
			throw new Q.Exception('seriesId must be in range integer 0-255');
		}
		hexFirstPart = hexFirstPart.substring(0, 14) + seriesId.toString(16).padStart(2, '0');
	}

	var pad, streamHex;
	if (isNotNumeric || isNaN(streamId)) {
		streamHex = streamId.substring(0, 24).asc2hex();
		pad = "padEnd";
	} else {
		streamHex = streamId.toString(16)
		pad = "padStart";
	}
	var hexSecondPart = streamHex[pad](48, 0);
	return "0x" + hexFirstPart + hexSecondPart;
};

Streams.setupRegisterForm = function _Streams_setupRegisterForm(identifier, json, priv, overlay) {
	var src = Q.getObject(["entry", 0, "thumbnailUrl"], json);
	var firstName = '', lastName = '';
	if (priv.registerInfo) {
		if (priv.registerInfo.firstName){
			firstName = priv.registerInfo.firstName;
		}
		if (priv.registerInfo.lastName){
			lastName = priv.registerInfo.lastName;
		}
		if (priv.registerInfo.pic) {
			src = priv.registerInfo.pic;
		}
	}
	var $formContent = $('<div class="Streams_login_fullname_block" />');
	if (Q.text.Streams.login.prompt) {
		$formContent.append(
			$('<label for="Streams_login_fullname" />').html(Q.text.Streams.login.prompt),
			'<br>'
		);
	}
	$formContent.append(
		$('<input id="Streams_login_fullname" name="fullName" type="text" class="text" />')
			.attr('autocomplete', 'name')
			.attr('maxlength', Q.getObject('Q.Users.login.options.maxlengths.fullName'))
			.attr('placeholder', Q.text.Streams.login.placeholders.fullName)
			.attr('tabindex', 1010)
			.on('input', function () {
				if (this.selectionEnd == this.value.length) {
					this.value = this.value.toCapitalized();
				}
			}).val(firstName+(lastName ? ' ' : '')+lastName)
	)
	var register_form = $('<form method="post" class="Users_register_form" />')
		.attr('action', Q.action("Streams/register"))
		.attr('data-form-type', 'register')
		.append($('<div class="Streams_login_explanation" />'));

	var $b = $('<button />', {
		"type": "submit",
		"class": "Q_button Q_main_button Streams_login_start "
	}).html(Q.text.Users.login.registerButton)
	.on(Q.Pointer.touchclick, function (e) {
		Users.submitClosestForm.apply(this, arguments);
	}).on(Q.Pointer.click, function (e) {
		e.preventDefault(); // prevent automatic submit on click
	});

	register_form.append($formContent)
		.append($('<input type="hidden" name="identifier" />').val(identifier))
		.append($('<input type="hidden" name="icon" />'))
		.append($('<input type="hidden" name="Q.method" />').val('post'))
		.append(
			$('<div class="Streams_login_get_started"></div>')
			.append($b)
		).submit(Q.throttle(function (e) {
			var $this = $(this);
			$this.removeData('cancelSubmit');
			$b.addClass('Q_working')[0].disabled = true;
			document.activeElement.blur();
			var $usersAgree = $('#Users_agree', register_form);
			if (!$usersAgree.length || $usersAgree.is(':checked')) {
				$this.submit();
				return false;
			}
			setTimeout(function () {
				Q.confirm(Q.text.Users.login.confirmTerms, function (result) {
					if (result) {
						$usersAgree.attr('checked', 'checked');
						$usersAgree[0].checked = true;
						$b.addClass('Q_working')[0].disabled = true;
						$this.submit();
					} else {
						$b.removeClass('Q_working')[0].disabled = false;
					}
				});
			}, 300);
			$this.data('cancelSubmit', true);
			return false;
		}, 1000, false, false))
		.on('keydown', function (e) {
			if ((e.keyCode || e.which) === 13) {
				$(this).submit();
				e.preventDefault();
			}
		});
	if (priv.activation) {
		register_form.append($('<input type="hidden" name="activation" />').val(priv.activation));
	}

	if (json.termsLabel) {
		$formContent.append(
			$('<div />').attr("id", "Users_register_terms")
				.append($('<input type="checkbox" name="agree" id="Users_agree" value="yes">'))
				.append($('<label for="Users_agree" />').html(json.termsLabel))
		);

		Q.Text.get('Users/content', function(err, text) {
			$("label[for=Users_agree] a", $formContent).on(Q.Pointer.click, function () {
				Q.Dialogs.push({
					emoji: '📜',
					title: text.authorize.TermsTitle,
					className: 'Users_authorize_terms',
					fullscreen: true,
					url: this.href
				});

				return false;
			});
		});
	}

	var authResponse;
	if (Users.apps.facebook && Users.apps.facebook[Q.info.app]) {
		Users.init.facebook(function(err) {
			if (err) {
				return;
			}

			authResponse = FB.getAuthResponse();
			if (!authResponse) {
				return;
			}

			for (var k in authResponse) {
				register_form.append(
					$('<input type="hidden" />')
						.attr('name', 'Q.Users.authPayload.facebook[' + k + ']')
						.attr('value', authResponse[k])
				);
			}
		});
	}

	var $form = $('#Streams_login_step1_form');
	if ($form.data('used') === 'facebook') {
		var platforms = $form.data('platforms');
		var appId = platforms.facebook || Q.info.app;
		var fbAppId = Q.getObject(['facebook', appId, 'appId'], Users.apps);
		if (!fbAppId) {
			console.warn("Users.defaultSetupRegisterForm: missing Users.apps.facebook."+appId+".appId");
		}
		Users.init.facebook(function() {
			var k;
			if ((authResponse = FB.getAuthResponse())) {
				authResponse.appId = appId;
				authResponse.fbAppId = fbAppId;
				for (k in authResponse) {
					register_form.append(
						$('<input type="hidden" />')
							.attr('name', 'Q.Users.authPayload.facebook[' + k + ']')
							.attr('value', authResponse[k])
					);
				}
			}
		}, {
			appId: appId
		});
		register_form.append($('<input type="hidden" name="app[platform]" value="facebook" />'));
	}
	return register_form;
};

/**
 * Constructs a stream from fields, which are typically returned from the server.
 * @class Streams.Stream
 * @constructor
 * @param {Object} fields
 */

var Stream = Streams.Stream = function (fields) {
	if (this.constructed) {
		return;
	}
	this.constructed = true;
	this.fields = Q.copy(fields, Streams.Stream.fieldNames);
	this.typename = 'Q.Streams.Stream';
	fields = Q.Models.fields(this.typename, fields);
	priv.prepareStream(this, fields);
	for (var k in Streams.Stream.properties) {
		if (k in fields) {
			var v = this[k] = fields[k];
			if (k === 'access' && v) {
				this.access = Q.copy(v);
			} else if (k === 'participant' && v) {
				var p = this.participant = new Q.Streams.Participant(v);
				Q.Streams.Participant.get.cache.set(
					[v.publisherId, v.streamName, v.userId], 0, p, [null, p]
				);
			}
			delete this.fields[k];
		}
	}
}

Stream.fieldNames = [
	'publisherId',
	'name',
	'type',
	'title',
	'content',
	'attributes',
	'icon',
	'messageCount',
	'invitedCount',
	'arrivedCount',
	'participatingCount',
	'leftCount',
	'arrivedRatio',
	'joinedRatio',
	'insertedTime',
	'updatedTime',
	'readLevel',
	'writeLevel',
	'adminLevel',
	'inheritAccess',
	'closedTime',
	'access',
	'messageTotals',
	'relatedToTotals',
	'relatedFromTotals',
	'isRequired',
	'participant'
];

Stream.properties = {
	access: true,
	participant: true,
	messageTotals: true,
	relatedToTotals: true,
	relatedFromTotals: true,
	isRequired: true
};

Stream.construct = new Q.Method();

Stream.join = new Q.Method({
    /**
    * Occurs when Stream.join encounters an error trying to join the stream
    * @event join.onError
    */
    onError: new Q.Event()
})

Stream.leave = new Q.Method({
    /**
    * Occurs when Stream.leave encounters an error leave a stream
    * @event leave.onError
    */
    onError: new Q.Event()
})

Stream.subscribe = new Q.Method({
    /**
    * Occurs when Stream.subscribe encounters an error trying to subscribe to a stream
    * @event subscribe.onError
    */
    onError: new Q.Event(),

	/**
    * Occurs when Stream.subscribe wants to ask for permission.
	* Can be used by plugins as a hook and return false to prevent
	* asking for push device notification, for instance.
    * @event subscribe.onPermission
    */
    onPermission: new Q.Event(),

    /**
    * Default options for Stream.subscribe function.
    * @param {bool} device Whether to subscribe device when user subscribed to some stream
    */
    options: {
		permissions: {
			device: true
		}
    }
});

Stream.unsubscribe = new Q.Method({
    /**
    * Occurs when Stream.unsubscribe encounters an error trying to unsubscribe from a stream
    * @event unsubscribe.onError
    */
    onError: new Q.Event()
})

Stream.close = new Q.Method({
    /**
    * Occurs when Stream.close encounters an error trying to close a stream
    * @event close.onError
    */
    onError: new Q.Event()
})

Stream.observe = new Q.Method();
Stream.neglect = new Q.Method();
Stream.ephemeral = new Q.Method();
Stream.update = new Q.Method();

Stream.get = function () {
	Streams.get.apply(this, arguments);
};
Stream.create = function () {
	Streams.create.apply(this, arguments);
};
Stream.define = function () {
	Streams.define.apply(this, arguments);
};
Stream.isRetained = function (publisherId, streamName) {
	var ps = Streams.key(publisherId, streamName);
	return !!_retainedByStream[ps];
};
Stream.isObserved = function (publisherId, streamName) {
	var ps = Streams.key(publisherId, streamName);
	return !!_observedByStream[ps];
};

// define methods for Streams.Stream to replace method stubs
Q.Method.define(
    Streams.Stream, 
    '{{Streams}}/js/methods/Streams/Stream', 
    function() {
        return [priv, Streams, Streams.Stream];
    }
);

/**
 * Returns the canonical url of the stream, if any
 * You can use strings in the config "url" parameter, that follow Handlebars usage,
 * and use double-curly-braces to enclose expressions like baseUrl, name, and attributes.foo.bar
 * See more at https://handlebarsjs.com/guide/expressions.html#basic-usage
 * @method url
 * @static
 * @param {String} publisherId
 * @param {String} streamName
 * @param {String} streamType
 * @param {Integer} [messageOrdinal] pass this to link to a message in the stream, e.g. to highlight it
 * @param {String} [baseUrl] you can override the default found in "Q"/"web"/"appRootUrl" config
 * @return {String|null|false}
 */
Stream.url = function(publisherId, streamName, streamType, messageOrdinal, baseUrl, fields) {
	if (streamType == null) {
		streamType = streamName.split('/').slice(0, -1).join('/');
	}
	var urls = Streams.urls;
	var url = urls && (urls[streamType] || urls['*']);
	url = url || "{{baseUrl}}/s/{{publisherId}}/{{name}}";
	if (!url) {
		return '';
	}
	var urlString = '';
	Q.Template.set(url, url);
	Q.Template.render(url, Q.extend({
		publisherId: publisherId,
		streamName: streamName.split('/'),
		name: streamName,
		nameNormalized: Q.normalize(streamName),
		baseUrl: baseUrl || Q.baseUrl()
	}, fields), function (err, html) {
		if (err) return;
		urlString = html;
	});
	var sep = urlString.indexOf('?') >= 0 ? '&' : '?';
	var qs = messageOrdinal ? sep+messageOrdinal : "";
	return Q.url(urlString + qs);
};

/**
 * Call this function to retain a particular stream, under a key.
 * You should release the stream with the same key later using .release(key),
 * unless the key is a tool, or boolean true, in which case the call to
 * release happens automatically when the tool or page is unloaded, respectively.
 * Retained streams are refreshed during Streams.refresh(),
 * and start getting real-time messages unless all calls to retain()
 * on them have dontObserve.
 * This method also opens a socket to the stream's node, if one isn't already open.
 * 
 * @static
 * @method retain
 * @param {String} publisherId the publisher of the stream(s)
 * @param {String|Array} streamName can be a string or array of strings
 * @param {String} key the key under which to retain
 * @param {Function} callback optional callback for when stream(s) are retained
 * @param {Object} [options] Various options you can override
 * @param {Boolean} [options.dontObserve] If true, doesn't call observe() to begin getting realtime notifications
 * @return {Object} returns Streams object for chaining with .get() or .related()
 */
Stream.retain = function _Stream_retain (publisherId, streamName, key, callback) {
	if (key === undefined) {
		return Streams;
	}
	if (Q.isArrayLike(streamName)) {
		var p = Q.pipe();
		var waitFor = [];
		Q.each(streamName, function (i, v) {
			Stream.retain(publisherId, v, key, p.fill(i));
			waitFor.push(i);
		});
		p.add(waitFor, function (params, subjects) {
			Q.handle(callback, Stream, [params, subjects]);
		}).run();
		return Streams;
	}
	var ps = Streams.key(publisherId, streamName);
	Streams.get(publisherId, streamName, function (err) {
		if (err) {
			priv._retainedStreams[ps] = null;
		} else {
			this.retain(key);
		}
		Q.handle(callback, this, [err, this]);
	});
	return Streams;
};

/**
 * Releases a stream from being retained. See Streams.Stream.retain()
 * This method also closes a socket to the stream's node,
 * if it was the last stream released on that node.
 *
 * @static
 * @method release
 * @param {String} publisherId
 * @param {String} streamName
 */
Stream.release = function _Stream_release (publisherId, streamName) {
	var ps = Streams.key(publisherId, streamName);
	if (priv._retainedByStream[ps]) {
		for (var key in priv._retainedByStream[ps]) {
			if (priv._retainedByKey[key]) {
				delete priv._retainedByKey[key][ps];
			}
			if (Q.isEmpty(priv._retainedByKey[key])) {
				delete priv._retainedByKey[key];
			}
			_disconnectStreamNode(publisherId, streamName, ps);
		}
	}
	delete priv._retainedByStream[ps];
	delete priv._retainedStreams[ps];
};

/**
 * Refreshes a stream, to show the latest content and possibly process the latest messages posted to the stream.
 * If your app server script is running, then calling this manually is largely unnecessary because messages arrive via push using socket.io .
 * @static
 * @method refresh
 * @param {string} publisherId publisher of a stream
 * @param {string} streamName name of a stream
 * @param {Function} callback This is called when the stream has been refreshed.
 *   If the first argument is not false or null, then "this" is the stream.
 *   The arguments are different depending on the options.
 *   If options.messages is true, then it receives (err, ordinals).
 * @param {Object} [options] A hash of options, including:
 *   @param {Boolean} [options.messages] If set to true, then besides just reloading the fields, attempt to catch up on the latest messages
 *   @param {Number} [options.max] The maximum number of messages to wait and hope they will arrive via sockets. Any more and we just request them again.
 *   @param {Number} [options.maxBeforeRefresh=10] The maximum number of messages to try loading, otherwise stream is simply refreshed
 *   @param {Number} [options.timeout] The maximum amount of time to wait and hope the messages will arrive via sockets. After this we just request them again.
 *   @param {Number} [options.unlessSocket] Whether to avoid doing any requests when a socket is attached
 *   @param {Object} [options.changed=null] An Object of {fieldName: true} pairs naming fields to trigger change events for, even if their values stayed the same.
 *   @param {Boolean} [options.evenIfNotRetained] If the stream wasn't retained (for example because it was missing last time), then refresh anyway
 *   @param {Object} [options.getOptions] Any extra options to pass to Q.Streams.get when called
 *   @param {Object} [options.extra] Any extra parameters to pass to the callback
 * @return {boolean} Returns false if refresh was canceled because stream was not retained
 */
Stream.refresh = function _Stream_refresh (publisherId, streamName, callback, options) {
	var notRetained = !priv._retainedByStream[Streams.key(publisherId, streamName)];
	var callbackCalled = false;

	if ((notRetained && !(options && options.evenIfNotRetained))) {
		Q.handle(callback, this, [false]);
		// Streams.get.cache.removeEach([publisherId, streamName]);
		return false;
	}
	var o = options || {};
	if (o.messages) {
		// This option only works if stream was retained and is still in cache,
		// and if number of messages to load is < maxBeforeRefresh.
		// In that case, we will and replay their being "posted" to
		// trigger the right events on tools which retained the stream,
		// rather than triggering the onRefresh event for the stream.
		var result = Message.wait(publisherId, streamName, -1,
		function (ordinals) {
			Q.Streams.get.force(publisherId, streamName, function (err) {
				if (!callbackCalled) {
					callbackCalled = true;
					Q.handle(callback, this, [err, ordinals]);
					if (!err) {
						var ps = Streams.key(publisherId, streamName);
						if (priv._retainedStreams[ps]) {
							// trigger onFieldChanged and onAttribute
							var changed = (o.changed) || {};
							Stream.update(priv._retainedStreams[ps], this.fields, changed || {});
							priv._retainedStreams[ps] = this;
						}
					}
				}
			}, o.getOptions || {});
		}, options);
		if (result === null || result instanceof Q.Pipe) {
			// We didn't even try to wait for messages,
			// The socket will deliver them.
			// (But we still need to fetch the stream from cache or server.)
			Q.Streams.get.force(publisherId, streamName, function (err) {
				// If stream was evicted from cache, this fetches it again
				// from the server, causing the onRefresh method to fire.
				if (!callbackCalled) {
					Q.handle(callback, this, [err, null]);
					callbackCalled = true;
				}
			});
		}
		return result;
	}

	// If we didn't send request to get the latest messages,
	// then force-get the stream, to trigger any handlers
	// set for the stream's onRefresh event.
	Streams.get.force(publisherId, streamName, function (err, stream, extra) {
		if (!err) {
			var ps = Streams.key(publisherId, streamName);
			if (priv._retainedStreams[ps]) {
				var changed = (o.changed) || {};
				Stream.update(priv._retainedStreams[ps], this.fields, changed || {});
				priv._retainedStreams[ps] = this;
			}
		}
		if (callback) {
			var params = [err, stream];
			if (o.extra) {
				params = params.concat(extra);
			}

			if (!callbackCalled) {
				Q.handle(callback, this, params);
				callbackCalled = true;
			}
		}
	});
	priv._retain = undefined;
	return true;
};

Stream.refresh.ms = 75;
var _debouncedRefresh = Q.debounce(Stream.refresh, Stream.refresh.ms);

var Sp = Stream.prototype;

Sp.toJSON = function () {
	var s = {};
	for (var k in this) {
		if (this[k] instanceof Q.Event
		|| typeof this[k] === 'function') {
			continue;
		}
		s[k] = this[k];
	}
	return s;
};

Sp.retainingKeys = function () {
	return Streams.retainingKeys(this.fields.publisherId, this.fields.streamName);
};

Sp.isRetained = function () {
	return !!Streams.retainingKeys(this.fields.publisherId, this.fields.streamName);
};

/**
 * When a stream is retained, it is refreshed when Streams.refresh() or
 * stream.refresh() are called. You can release it with stream.release().
 * Call this function in a chain before calling stream.related, etc.
 * in order to set the key for retaining the streams those functions obtain.
 *
 * @method retainWith
 * @param {String|true} key
 * @return {Object} returns Streams object for chaining with .get() or .related()
 */
Sp.retainWith = Streams.retainWith;

function _disconnectStreamNode(publisherId, streamName, ps) {
	var nodeUrl = Q.nodeUrl({
		publisherId: publisherId,
		streamName: streamName
	});
	var hadNode = !Q.isEmpty(priv._retainedNodes[nodeUrl]);
	if (hadNode) {
		delete priv._retainedNodes[nodeUrl][ps];
	}
	if (!hadNode || !Q.isEmpty(priv._retainedNodes[nodeUrl])
	|| !priv._connectedNodes[nodeUrl]) {
		return false;
	}
	// we can disconnect the node
	delete(priv._retainedNodes[nodeUrl]);
	var socket = Q.Socket.get(nodeUrl);
	socket && socket.disconnect();
	return true;
}

/**
 * Calculate the url of a stream's icon
 * @method iconUrl
 * @param {String|Number|false} [size=40] The last part after the slash, such as "original.jpg", "50.jpg", or "50".
 *  Setting it to false skips appending "/size".
 *  Setting it to "largestWidth"or "largestHeight" gets the size with largest explicit width or height, respectively,
 *  and in this method we use getAttribute("sizes") before falling back to the default Streams.icon.sizes
 * @return {String} the url
 */
Sp.iconUrl = function _Stream_prototype_iconUrl (size) {
	if (size === 'largestWidth' || size === 'largestHeight') {
		var sizes = this.getAttribute('sizes') || Q.image.sizes['Streams/image'];
		size = Q.largestSize(sizes, size === 'largestHeight');
	}
	return Streams.iconUrl(this.fields.icon, size);
};

/**
 * Calculate the url of a stream's file
 * @method fileUrl
 * @return {String|null} the url, or null if no url
 */
Sp.fileUrl = function() {
	var url = this.getAttribute("Q.file.url")
		|| this.getAttribute("file.url")
		|| this.getAttribute("Streams.videoUrl")
		|| this.getAttribute("url");

	if (!url) {
		return null;
	}
	return url.interpolate({ "baseUrl": Q.info.baseUrl });
};

/**
 * Calculate the url of a stream's video
 * @method videoUrl
 * @return {String|null} the url, or null if no url
 */
Sp.videoUrl = function() {
	var url = this.getAttribute("Q.Streams.videoUrl")
		|| this.getAttribute("Streams.videoUrl")
		|| this.getAttribute("videoUrl");

	if (!url) {
		return null;
	}
	return url.interpolate({ "baseUrl": Q.info.baseUrl });
};

/**
 * Get all stream fields
 *
 * @method getAll
 * @param {Boolean} usePending
 * @return {Object}
 */
Sp.getAll = function _Stream_prototype_getAll (usePending) {
	return Q.copy(usePending ? this.pendingFields : this.fields);
};

/**
 * Get the value of a field
 *
 * @method get
 * @param {String} fieldName the name of the field to get
 * @param {Boolean} usePending if true, and there is a value pending to be saved, get that instead
 * @return {Mixed}
 */
Sp.get = function _Stream_prototype_get (fieldName, usePending) {
	return (fieldName in this.pendingFields)
		? this.pendingFields[fieldName]
		: this.fields[fieldName];
};

/**
 * Set the value of a field, pending to be saved to the server with the stream
 * May cause some validators to run and throw a validation exception on the value.
 *
 * @method set
 * @param {String} fieldName
 * @param {Mixed} value
 * @throws {Q.Error}
 */
Sp.set = function _Stream_prototype_set (fieldName, value) {
	var t = this.fields.type;
	Q.handle(
		Q.getObject([t, fieldName], priv._beforeSetHandlers),
		this,
		[value]
	);
	Q.handle(
		Q.getObject([t, ''], priv._beforeSetHandlers),
		this,
		[value]
	);
	if (this.pendingFields === this.fields) {
		this.pendingFields = Q.copy(this.fields); // copy on write
	}
	if (typeof fieldName === 'string') {
		this.pendingFields[fieldName] = value;
	} else {
		for (var k in fieldName) {
			this.pendingFields[k] = fieldName[k];
		}
	}
};

/**
 * Get all stream attributes
 *
 * @method getAllAttributes
 * @param {Boolean} usePending
 * @return {Object}
 */
Sp.getAllAttributes = function _Stream_prototype_getAllAttributes (usePending) {
	return usePending ? this.pendingAttributes : this.attributes;
};

/**
 * Get the value of an attribute
 *
 * @method getAttribute
 * @param {String} attributeName the name of the attribute to get
 * @param {Boolean} usePending if true, and there is a value pending to be saved, get that instead
 * @return {Mixed}
 */
Sp.getAttribute = function _Stream_prototype_getAttribute (attributeName, usePending) {
	return (usePending && attributeName in this.pendingAttributes)
		? this.pendingAttributes[attributeName]
		: this.attributes[attributeName];
};

/**
 * Set the value of an attribute, pending to be saved to the server with the stream
 *
 * @method setAttribute
 * @param {String} attributeName
 * @param {Mixed} value
 * @return Streams_Stream
 */
Sp.setAttribute = function _Stream_prototype_setAttribute (attributeName, value) {
	var t = this.fields.type;
	Q.handle(
		Q.getObject([t, attributeName], priv._beforeSetAttributeHandlers),
		this,
		[value]
	);
	Q.handle(
		Q.getObject([t, ''], priv._beforeSetAttributeHandlers),
		this,
		[value]
	);
	if (this.pendingAttributes === this.attributes) {
		this.pendingAttributes = Q.copy(this.attributes); // copy on write
	}
	if (typeof attributeName === 'string') {
		this.pendingAttributes[attributeName] = value;
	} else {
		for (var k in attributeName) {
			this.pendingAttributes[k] = attributeName[k];
		}
	}
	this.pendingFields.attributes = JSON.stringify(this.pendingAttributes);

	return this;
};

/**
 * Remove an attribute from the stream, pending to be saved to the server
 *
 * @method clearAttribute
 * @param {String} attributeName
 */
Sp.clearAttribute = function _Stream_prototype_clearAttribute (attributeName) {
	if (this.pendingAttributes === this.attributes) {
		this.pendingAttributes = Q.copy(this.attributes); // copy on write
	}
	if (typeof attributeName === 'string') {
		delete this.pendingAttributes[attributeName];
	} else {
		for (var i=0; i<attributeName.length; ++i) {
			delete this.pendingAttributes[ attributeName[i] ];
		}
	}
	this.pendingFields.attributes = JSON.stringify(this.pendingAttributes);
};

/**
 * @method getAllPermissions
 * @param {Boolean} usePending
 * @return {Array}
 */
Sp.getAllPermissions = function _Stream_prototype_getAllPermissions(usePending) {
	try {
		var permissions = usePending && this.pendingFields.permissions
			? this.pendingFields.permissions
			: this.fields.permissions;
		return permissions ? JSON.parse(permissions) : [];
	} catch (e) {
		return [];
	}
};

/**
 * @method hasPermission
 * @param {String} permission
 * @param {Boolean} usePending
 * @return {Boolean}
 */
Sp.hasPermission = function _Stream_prototype_hasPermission(permission, usePending) {
	var permissions = this.getAllPermissions(usePending);
	return (permissions.indexOf(permission) >= 0);
};

/**
 * @method addPermission
 * @param {String} permission
 */
Sp.addPermission = function (permission) {
	var pf = this.pendingFields;
	if (!pf.permissions || pf.permissions === this.fields.permissions) {
		pf.permissions = Q.copy(this.fields.permissions) || []; // copy on write
	}
	var permissions = this.getAllPermissions(true);
	if (permissions.indexOf(permission) < 0) {
		permissions.push(permission);
	}
	pf.permissions = JSON.stringify(permissions);
};

/**
 * @method removePermission
 * @param {String} permission
 * @param {Boolean}
 */
Sp.removePermission = function (permission) {
	var pf = this.pendingFields;
	if (!pf.permissions || pf.permissions === this.fields.permissions) {
		pf.permissions = Q.copy(this.fields.permissions) || []; // copy on write
	}
	var permissions = this.getAllPermissions(true);
	var index = permissions.indexOf(permission);
	if (index >= 0) {
		permissions.splice(index, 1);
	}
	pf.permissions = JSON.stringify(permissions);
};
/**
 * Returns the canonical url of the stream, if any.
 * Unlike Streams.url(), this function can use the Streams.Stream object's fields.
 * You can use strings in the config "url" parameter, that follow Handlebars usage,
 * and use double-curly-braces to enclose expressions like baseUrl, name, and attributes.foo.bar
 * See more at https://handlebarsjs.com/guide/expressions.html#basic-usage
 * @method url
 * @param {Integer} [messageOrdinal] pass this to link to a message in the stream, e.g. to highlight it
 * @param {String} [baseUrl] you can override the default found in "Q"/"web"/"appRootUrl" config
 * @return {String|null|false}
 */
Sp.url = function (messageOrdinal, baseUrl) {
	return Streams.Stream.url(
		this.fields.publisherId, this.fields.name,
		this.fields.type, messageOrdinal, baseUrl,
		Q.extend({}, this, {attributes: this.getAllAttributes()})
	);
};

/**
 * Find out whether the stream is currently being retained
 * @method isRetained
 * @static
 * @return {Boolean}
 */
Sp.isRetained = function () {
	return Streams.Stream.isRetained(
		this.fields.publisherId, this.fields.name
	);
};

/**
 * Find out whether the stream is currently being observed
 * @method isObserved
 * @static
 * @return {Boolean}
 */
Sp.isObserved = function () {
	return Streams.Stream.isRetained(
		this.fields.publisherId, this.fields.name
	);
};

/**
 * Save a stream to the server
 *
 * @method save
 * @param {Object} [options] A hash of options for the subsequent refresh.
 *   See Q.Streams.Stream.refresh
 * @param {Q.Event} [options.onSave] When the result of the server request comes back.
 *   The first parameter is any error that may have occurred.
 *   Note: the steam may not be refreshed yet by that point.
 *   You can return false from the handler to prevent the refresh, for whatever reason.
 * @param {Q.Event} [options.onRefresh] When the stream has been saved and refrshed.
 */
Sp.save = function _Stream_prototype_save (options) {
	var stream = this;
	var slotName = "stream";
	var f = stream.fields;
	var pf = stream.pendingFields;
	pf.publisherId = f.publisherId;
	pf.name = f.name;
	pf["Q.clientId"] = Q.clientId();
	var baseUrl = Q.baseUrl({
		publisherId: pf.publisherId,
		streamName: pf.name
	});
	Q.req('Streams/stream', [slotName], function (err, data) {
		var msg = Q.firstErrorMessage(err, data);
		if (msg) {
			var args = [err, data];
			return Streams.onError.handle.call(this, msg, args);
		}
		var s = data.slots.stream || null;
		if (options && options.onSave) {
			if (false === Q.handle(options.onSave, stream, [err, data])) {
				return;
			}
		}
		// process the Streams/changed message and any other
		// messages that may have been posted in the meantime.
		var o = Q.extend({
			evenIfNotRetained: true,
			messages: true,
			unlessSocket: true
		}, options);
		var onRefresh = options && options.onRefresh;
		Stream.refresh(s.publisherId, s.name, onRefresh, o);
	}, { method: 'put', fields: pf, baseUrl: baseUrl });
};

/**
 * Closes a stream in the database, and marks it for removal unless it is required.
 *
 * @method remove
 * @param {Function} callback
 */
Sp.close = function _Stream_prototype_remove (callback) {
	return Stream.close(this.fields.publisherId, this.fields.name, callback);
};

/**
 * Reopens a stream in the database that was previously closed, but not yet removed.
 *
 * @static
 * @method reopen
 */
Sp.reopen = function _Stream_remove () {
	this.pendingFields.closedTime = false;
	this.save();
};

/**
 * Retain the stream in the client under a certain key.
 * You should release the stream with the same key later using .release(key),
 * unless the key is a tool, or boolean true, in which case the call to
 * release happens automatically when the tool or page is unloaded, respectively.
 * Retained streams are refreshed during Streams.refresh(),
 * and start getting real-time messages unless all calls to retain()
 * on them have dontObserve.
 *
 * @method retain
 * @param {String} key
 * @param {Object} [options] Various options you can override
 * @param {Boolean} [options.dontObserve] If true, doesn't call observe() to begin getting realtime notifications
 * @return {Q.Streams.Stream}
 */
Sp.retain = function _Stream_prototype_retain (key, options) {
	if (key === undefined) {
		return this;
	}
	options = options || {};
	var publisherId = this.fields.publisherId;
	var streamName = this.fields.name;
	var ps = Streams.key(publisherId, streamName);
	key = Q.calculateKey(key);
	var wasRetained = !!priv._retainedStreams[ps];
	var canonical = priv._retainedStreams[ps];
	if (!canonical) {
		canonical = this;
	} else if (canonical !== this) {
		var incCount = parseInt(this.fields.messageCount) || 0;
		var canCount = parseInt(canonical.fields.messageCount) || 0;
		if (incCount >= canCount) {
			Q.extend(canonical.fields, this.fields);
			priv.prepareStream(canonical);
		}
		Q.extend(this.fields, canonical.fields);
		priv.prepareStream(this);
		if (canonical.messageTotals) {
			this.messageTotals = Q.extend({}, canonical.messageTotals);
		}
	}
	var stream = priv._retainedStreams[ps] = canonical;
	var nodeUrl = Q.nodeUrl({
		publisherId: publisherId,
		streamName: streamName
	});
	if (!wasRetained) {
		var sp = stream.participant;
		var participating = (sp && sp.state === 'participating');
		if (participating) {
			// set the node to disconnect after last stream is released
			Q.setObject([nodeUrl, ps], true, priv._retainedNodes);	
		} else if (!options.dontObserve) {
			// If the socket already connected, this will just call the callback:
			Q.Socket.connect('/Q', nodeUrl, function (err) {
				if (err) {
					return;
				}
				if (!participating && !options.dontObserve) {
					stream.observe(function () {
						Q.setObject([nodeUrl, ps], true, priv._retainedNodes);
					});
				}
			});
		}
	}
	Q.setObject([ps, key], true, priv._retainedByStream);
	Q.setObject([key, ps], true, priv._retainedByKey);
	if (!wasRetained) {
		Q.handle([
			Stream.onRetain.ifAny(publisherId, ""),
			Stream.onRetain.ifAny(publisherId, streamName),
			Streams.onRetain.ifAny(Q.getObject('fields.type', this))
		], this, [key]);
	}
	return this;
};

/**
 * Release the stream in the client retained under a certain key.
 * When the stream is released under all the keys it was retained under,
 * it is no longer refreshed during Streams.refresh()
 * This method also closes a socket to the stream's node,
 * if it was the last stream released on that node.
 *
 * @method release
 * @return {Q.Streams.Stream}
 */
Sp.release = function _Stream_prototype_release () {
	Stream.release(this.fields.publisherId, this.fields.name);
	return this;
};

/**
 * Retrieves a Streams.Message object, by using Message.get
 *
 * @method getMessage
 * @param {Number|Object} ordinal see Streams.Message.get documentation
 * @param {Function} callback arguments = (err) and this = the Streams.Message
 */
Sp.getMessage = function _Stream_prototype_getMessage (ordinal, callback) {
	return Message.get(this.fields.publisherId, this.fields.name, ordinal, callback);
};

/**
 * Retrieves a Streams.Participant object, by using Participant.get
 *
 * @method getParticipant
 * @param {String} userId
 * @param {Function} callback arguments = (err) and this = the Streams.Participant
 */
Sp.getParticipant = function _Stream_prototype_getParticipant (userId, callback) {
	return Participant.get(this.fields.publisherId, this.fields.name, userId, callback);
};

/**
 * Returns Q.Event that occurs after the system learns of a new ephemeral payload came in on a stream.
 * @event onEphemeral
 * @static
 * @param {String} [publisherId] id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which the message is posted to
 * @param {String} [ephemeralType] type of the ephemeral, pass "" for all types
 */
Stream.onEphemeral = Q.Event.factory(priv._streamEphemeralHandlers, ["", "", ""]);

/**
 * Returns Q.Event that occurs after the system learns of a new message that was posted.
 * The platform makes sure the ordinals come in the right order, for each stream.
 * So you just have to handle the messages to update your tools, pages, etc.
 * By the time this event happens, the platform has already taken any default actions
 * for standard events such as "Streams/joined", etc. so the stream and all caches
 * are up-to-date, e.g. the participants include the newly joined participant, etc.
 * Handlers are called with the up-to-date stream as `this` when it is cached or retained,
 * otherwise `this` is the Streams namespace.
 * @event onMessage
 * @static
 * @param {String} [publisherId] id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which the message is posted to
 * @param {String} [messageType] type of the message, or its ordinal, pass "" for all types
 */
Stream.onMessage = Q.Event.factory(priv._streamMessageHandlers, ["", "", ""]);

/**
 * Returns Q.Event which occurs when fields of the stream officially changed
 * on the server, or was simulated by the client. Either way, you can use this
 * opportunity to update your tools and other visual representations of the stream.
 * Note that this event occurs before the stream object is finally updated, so
 * you can compare the old values of the fields to the new ones.
 * If you need to use the updated stream object, use setTimeout(callback, 0).
 * Finally, if the field which changed is an "extend" field for that stream type,
 * then its value will be null even if the real value is probably something else.
 * You will need to call stream.refresh(callback) to load the stream from the server
 * and in the callback you'll finally have the stream object you've been looking for.
 * @event onFieldChanged
 * @static
 * @param {String} [publisherId] id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which the message is posted to
 * @param {String} [fieldName]  name of the field to listen for, or "" for all fields
 */
Stream.onFieldChanged = Q.Event.factory(priv._streamFieldChangedHandlers, ["", "", ""]);

/**
 * Event factory for validation hooks that run when setting stream fields.
 * Have the hooks throw a Q.Error on validation errors.
 * @event beforeSet
 * @static
 * @param {String} streamType type of the stream
 * @param {String} [attributeName] name of the field being set
 */
Stream.beforeSet = Q.Event.factory(priv._beforeSetHandlers, ["", ""]);

/**
 * Event factory for validation hooks that run when setting stream attributes.
 * Have the hooks throw a Q.Error on validation errors.
 * @event beforeSet
 * @static
 * @param {String} streamType type of the stream
 * @param {String} [attributeName] name of the attribute being set
 */
Stream.beforeSetAttribute = Q.Event.factory(priv._beforeSetAttributeHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs when attributes of the stream officially updated
 * @event onAttribute
 * @static
 * @param {String} [publisherId] id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which the message is posted to, "" for all
 * @param {String} [attributeName] name of the attribute to listen for, or "" for all
 */
Stream.onAttribute = Q.Event.factory(priv._streamAttributeHandlers, ["", "", ""]);

/**
 * Alias for onAttribute for backward compatibility
 * @event onUpdated
 * @static
 * @param {String} publisherId id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which the message is posted to
 * @param {String} [attributeName] name of the attribute to listen for
 */
Stream.onUpdated = Q.Event.factory(priv._streamAttributeHandlers, ["", "", ""]);

/**
 * Returns Q.Event which occurs when a stream has been closed
 * (and perhaps has been marked for removal)
 * @event onClosed
 * @static
 * @param {String} publisherId id of publisher which is publishing this stream
 * @param {String} [streamName] name of this stream
 */
Stream.onClosed = Q.Event.factory(priv._streamClosedHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs when another stream has been related to this stream.
 * You may want to retain this stream on the client.
 * @event onRelatedTo
 * @static
 * @param {String} publisherId id of publisher which is publishing this stream
 * @param {String} [streamName] name of this stream
 */
Stream.onRelatedTo = Q.Event.factory(priv._streamRelatedToHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs when this stream was related to a category stream.
 * You may want to retain that category stream on the client.
 * @event onRelatedFrom
 * @static
 * @param {String} publisherId id of publisher which is publishing this stream
 * @param {String} [streamName] name of this stream
 */
Stream.onRelatedFrom = Q.Event.factory(priv._streamRelatedFromHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs when another stream has been unrelated to this stream
 * You may want to release this stream on the client.
 * @event onUnrelatedTo
 * @static
 * @param {String} publisherId id of publisher which is publishing this stream
 * @param {String} [streamName] name of this stream
 */
Stream.onUnrelatedTo = Q.Event.factory(priv._streamUnrelatedToHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs when this stream was unrelated to a category stream
 * You may want to release that category stream on the client.
 * @event onUnrelatedFrom
 * @static
 * @param {String} publisherId id of publisher which is publishing this stream
 * @param {String} [streamName] name of this stream
 */
Stream.onUnrelatedFrom = Q.Event.factory(priv._streamUnrelatedFromHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs when another stream has been related to this stream
 * @event onUpdatedRelateTo
 * @static
 * @param {String} publisherId id of publisher which is publishing this stream
 * @param {String} [streamName] name of this stream
 */
Stream.onUpdatedRelateTo = Q.Event.factory(priv._streamUpdatedRelateToHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs when this stream was related to a category stream
 * @event onUpdatedRelateFrom
 * @static
 * @param {String} publisherId id of publisher which is publishing this stream
 * @param {String} [streamName] name of this stream
 */
Stream.onUpdatedRelateFrom = Q.Event.factory(priv._streamUpdatedRelateFromHandlers, ["", ""]);

/**
 * Returns Q.Event which occurs after a stream is constructed on the client side
 * Generic callbacks can be assigend by setting type or mtype or both to ""
 * @event onConstruct
 * @param {String} publisherId id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which is being constructed on the client side
 */
Stream.onConstruct = Q.Event.factory(priv._streamConstructHandlers, ["", ""]);

/**
 * Returns Q.Event that you can use update any of your stream representations.
 * If you are already handling the Streams.Stream.onFieldChanged
 * and Streams.Stream.onAttribute events, however, then you don't need to
 * also add a handler to this event, because they are called during the refresh anyway.
 * @event onRefresh
 * @param {String} publisherId id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which is being refreshed
 * @return {Q.Event}
 */
Stream.onRefresh = Q.Event.factory(priv._streamRefreshHandlers, ["", ""]);

/**
 * Returns Q.Event that occurs when a stream is first retained by the client
 * @event onRetain
 * @param {String} publisherId id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which is being retained
 * @return {Q.Event}
 */
 Stream.onRetain = Q.Event.factory(priv._streamRetainHandlers, ["", ""]);

 /**
 * Returns Q.Event that occurs when a stream is finally released by the client
 * @event onRelease
 * @param {String} publisherId id of publisher which is publishing the stream
 * @param {String} [streamName] name of stream which is being retained
 * @return {Q.Event}
 */
Stream.onRelease = Q.Event.factory(priv._streamReleaseHandlers, ["", ""]);

/**
 * Returns Q.Event that occurs after the system learns of a new message that was posted.
 * The platform makes sure the ordinals come in the right order, for each stream.
 * So you just have to handle the messages to update your tools, pages, etc.
 * By the time this event happens, the platform has already taken any default actions
 * for standard events such as "Streams/joined", etc. so the stream and all caches
 * are up-to-date, e.g. the participants include the newly joined participant, etc.
 * Handlers are called with the up-to-date stream as `this` when it is cached or retained,
 * otherwise `this` is the Streams namespace.
 * @event onMessage
 * @param {String} [messageType] type of the message, or its ordinal, pass "" for all types
 */
Sp.onMessage = function _Stream_prototype_onMessage (messageType) {
	return Stream.onMessage(this.fields.publisherId, this.fields.name, messageType);
};

/**
 * Returns Q.Event that occurs after the system learns of a new ephemeral payload came in on a stream.
 * @event onEphemeral
 * @param {String} [ephemeralType] type of the ephemeral, pass "" for all types
 */
Sp.onEphemeral = function _Stream_prototype_onEphemeral (ephemeralType) {
	return Stream.onEphemeral(this.fields.publisherId, this.fields.name, ephemeralType);
};

/**
 * Returns Q.Event which occurs when attributes of the stream officially updated
 * @event onAttribute
 * @param {String} [attributeName] name of the attribute to listen for, or "" for all
 */
Sp.onAttribute = function _Stream_prototype_onAttribute (attribute) {
	return Stream.onAttribute(this.fields.publisherId, this.fields.name, attribute);
};

/**
 * Alias for onAttribute for backward compatibility
 * @event onUpdated
 */
Sp.onUpdated = Sp.onAttribute;

/**
 * Event factory for listening for changed stream fields based on name.
 *
 * @event onFieldChanged
 * @param {String} field can be "" to get triggered for on all fields
 */
Sp.onFieldChanged = function _Stream_prototype_onFieldChanged (field) {
	return Stream.onFieldChanged(this.fields.publisherId, this.fields.name, field);
};

/**
 * Event factory for listening for changed stream fields based on name.
 *
 * @event onClosed
 */
Sp.onClosed = function _Stream_prototype_onClosed () {
	return Stream.onClosed(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for validation hooks that run when setting stream fields.
 * Have the hooks throw a Q.Error on validation errors.
 *
 * @event beforeSet
 */
Sp.beforeSet = function _Stream_prototype_onSet () {
	return Stream.beforeSet(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for validation hooks that run when setting stream attributes
 * Have the hooks throw a Q.Error on validation errors.
 *
 * @event beforeSetAttribute
 */
Sp.beforeSetAttribute = function _Stream_prototype_onSetAttribute () {
	return Stream.beforeSetAttribute(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for listening to this stream being related to other streams
 *
 * @event onRelatedFrom
 */
Sp.onRelatedFrom = function _Stream_prototype_onRelatedFrom () {
	return Stream.onRelatedFrom(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for listening to streams being related to this stream
 *
 * @event onRelatedTo
 */
Sp.onRelatedTo = function _Stream_prototype_onRelatedTo () {
	return Stream.onRelatedTo(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for listening to this stream becoming un-related to other streams
 *
 * @event onUnrelatedFrom
 */
Sp.onUnrelatedFrom = function _Stream_prototype_onUnrelatedFrom () {
	return Stream.onUnrelatedFrom(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for listening to other streams becoming un-related to this stream
 *
 * @event onUnrelatedTo
 */
Sp.onUnrelatedTo = function  _Stream_prototype_onUnrelatedTo () {
	return Stream.onUnrelatedTo(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for listening to changes in relations from this stream to others
 *
 * @event onUnrelatedFrom
 */
Sp.onUpdatedRelateFrom = function  _Stream_prototype_onUpdatedRelateFrom () {
	return Stream.onUpdatedRelateFrom(this.fields.publisherId, this.fields.name);
};

/**
 * Event factory for listening to changes in relations of other streams to this stream
 *
 * @event onUnrelatedTo
 */
Sp.onUpdatedRelateTo = function _Stream_prototype_onUpdatedRelateTo () {
	return Stream.onUpdatedRelateTo(this.fields.publisherId, this.fields.name);
};

/**
 * Post a message to this stream.
 *
 * @method post
 * @param {Object} [data] A Streams.Message object or a hash of fields to post. This stream's publisherId and streamName are added to it.
 *   @param {String} [data.publisherId]
 *   @param {String} [data.streamName]
 * @param {Function} callback Receives (err, message) as parameters
 */
Sp.post = function  _Stream_prototype_post (data, callback) {
	var message = Q.extend({
		publisherId: this.fields.publisherId,
		streamName: this.fields.name
	}, data);
	return Message.post(message, callback);
};

/**
 * Join a stream as a participant, so you get realtime messages through socket events.
 *
 * @method join
 * @param {Function} callback receives (err, participant) as parameters
 */
Sp.join = function _Stream_prototype_join (callback) {
	return Stream.join(this.fields.publisherId, this.fields.name, callback);
};

/**
 * Leave a stream that you previously joined, so that you don't get realtime messages anymore.
 *
 * @method leave
 * @param {Function} callback Receives (err, participant) as parameters
 */
Sp.leave = function _Stream_prototype_leave (callback) {
	return Stream.leave(this.fields.publisherId, this.fields.name, callback);
};

/**
 * Subscribe to a stream, so you get realtime messages and offline notifications.
 *
 * @method subscribe
 * @param {Function} callback receives (err, participant) as parameters
 */
Sp.subscribe = function _Stream_prototype_subscribe (callback) {
	return Stream.subscribe(this.fields.publisherId, this.fields.name, callback);
};

/**
 * Unsubscribe from a stream that you previously subscribed to
 *
 * @method unsubscribe
 * @param {Function} callback Receives (err, participant) as parameters
 */
Sp.unsubscribe = function _Stream_prototype_unsubscribe (callback) {
	return Stream.unsubscribe(this.fields.publisherId, this.fields.name, callback);
};

/**
 * Start observing a stream as an anonymous observer,
 * so you get realtime messages through socket events
 * but you don't join as a participant.
 *
 * @method observe
 * @param {Function} callback receives (err, participant) as parameters
 */
Sp.observe = function _Stream_prototype_observe (callback) {
	return Stream.observe(this.fields.publisherId, this.fields.name, callback);
};

/**
 * Stop observing a stream which you previously started observing,
 * so that you don't get realtime messages anymore.
 *
 * @method neglect
 * @param {Function} callback Receives (err, participant) as parameters
 */
Sp.neglect = function _Stream_prototype_neglect (callback) {
	return Stream.neglect(this.fields.publisherId, this.fields.name, callback);
};

/**
 * Send some ephemeral payload which is not saved as a message in the stream's history,
 * shouldn't change the state on the server at all, nor generate offline notifications,
 * but is broadcast to everyone curently connected by a socket and participating
 * or observing the stream.
 * Users with testWriteLevel("contribute") can do this.
 * This can be used for "typing..." indicators, cursor movements and more.
 *
 * @method ephemeral
 * @param {Object} payload the payload to send, should have at least "type" specified
 * @param {Boolean} [dontNotifyObservers] whether to skip notifying observers who aren't registered users
 * @param {Function} [callback] receives (err, result) as parameters
 */
Sp.ephemeral = function _Stream_ephemeral (payload, dontNotifyObservers, callback) {
	return Stream.ephemeral(this.fields.publisherId, this.fields.name, payload, dontNotifyObservers, callback);
};

/**
 * Test whether the user has enough access rights when it comes to reading from the stream
 *
 * @method testReadLevel
 * @param {String} level One of the values in Streams.READ_LEVEL
 * @return {Boolean} Returns true if the user has at least this level of access
 */
Sp.testReadLevel = function _Stream_prototype_testReadLevel (level) {
	if (typeof level === 'string') {
		level = Streams.READ_LEVEL[level];
	}
	if (level === undefined) {
		throw new Q.Error("Streams.Stream.prototype.testReadLevel: level is undefined");
	}
	return this.access.readLevel >= level;
};

/**
 * Test whether the user has enough access rights when it comes to writing to the stream
 *
 * @method testWriteLevel
 * @param {String} level One of the values in Streams.WRITE_LEVEL
 * @return {Boolean} Returns true if the user has at least this level of access
 */
Sp.testWriteLevel = function _Stream_prototype_testWriteLevel (level) {
	if (typeof level === 'string') {
		level = Streams.WRITE_LEVEL[level];
	}
	if (level === undefined) {
		throw new Q.Error("Streams.Stream.prototype.testWriteLevel: level is undefined");
	}
	return this.access.writeLevel >= level;
};

/**
 * Test whether the user has enough access rights when it comes to administering the stream
 *
 * @method testAdminLevel
 * @param {String} level One of the values in Streams.ADMIN_LEVEL
 * @return {Boolean} Returns true if the user has at least this level of access
 */
Sp.testAdminLevel = function _Stream_prototype_testAdminLevel (level) {
	if (typeof level === 'string') {
		level = Streams.ADMIN_LEVEL[level];
	}
	if (level === undefined) {
		throw new Q.Error("Streams.Stream.prototype.testAdminLevel: level is undefined");
	}
	return this.access.adminLevel >= level;
};

/**
 * Test whether the user has a given permission
 *
 * @method testPermission
 * @param {String} permission The name of a permission
 * @return {Boolean} Returns true if the user has this permission
 */
Sp.testPermission = function _Stream_prototype_testPermission (permission) {
	if (permission === undefined) {
		throw new Q.Error("Streams.prototype.testWriteLevel: level is undefined");
	}
	return this.access.permissions.indexOf(permission) >= 0;
};

/**
 * A convenience method to get the URL of the streams-related action
 *
 * @method actionUrl
 * @param {String} [what='stream'] Can be one of 'stream', 'message', 'relation', etc.
 * @return {String} The corresponding URL
 */
Sp.actionUrl = function _Stream_prototype_actionUrl (what) {
	return Streams.actionUrl(this.fields.publisherId, this.fields.name, what);
};

/**
 * Return whether a stream is private, i.e. not to be shown
 * @return {Boolean}
 */
Sp.isPrivate = function() {
	var priv = this.getAttribute('Streams/private');
	if (priv == undefined) {
		var attr = this.getAttribute('Streams');
		priv = attr && attr.private;
	}
	if (priv === undefined) {
		priv = this.getAttribute('private');
	}
	return priv;
};

/**
 * Return whether invite is allowed, or restricted by the stream's attributes
 * @return {Boolean}
 */
Sp.inviteIsAllowed = function() {
	var priv = this.getAttribute('Streams/private');
	if (priv === undefined) {
		priv = this.getAttribute('private');
	}
	if (priv == undefined) {
		var attr = this.getAttribute('Streams');
		priv = attr && attr.private;
	}
	return !priv || (priv instanceof Array && priv.indexOf('invite') >= 0);
};

/**
 * Invite other users to this stream. Must be logged in first.
 *
 * @method invite
 * @param {Object} [options] More options that are passed to the API, which can include:
 *   @param {String} [options.identifier] An email address or mobile number to invite. Might not belong to an existing user yet.
 *   @param {boolean} [options.token=false] Pass true here to generate an invite
 *	which you can then send to anyone however you like. When they show up with the token
 *	and presents it via "Q.Streams.token" querystring parameter, the Streams plugin
 *	will accept this invite either right away, or as soon as they log in.
 *	They will then be added to the list of Streams_Invited for this stream, thus
 *	keeping track of who accepted whose invite.
 *   @param {String} [options.appUrl] Can be used to override the URL to which the invited user will be redirected and receive "Q.Streams.token" in the querystring.
 *   @param {String} [options.userId] user id or an array of user ids to invite
 *   @param {string} [options.platform] platform for which xids are passed
 *   @param {String} [options.xid] xid or arary of xids to invite
 *   @param {String} [options.label] label or an array of labels to invite, or tab-delimited string
 *   @param {String|Array|true} [options.addLabel] label or an array of labels for adding publisher's contacts, or pass true to show a selector dialog
 *   @param {String|Array|true} [options.addMyLabel] label or an array of labels for adding logged-in user's contacts, or pass true to show a selector dialog
 *   @param {String} [options.readLevel] the read level to grant those who are invited
 *   @param {String} [options.writeLevel] the write level to grant those who are invited
 *   @param {String} [options.adminLevel] the admin level to grant those who are invited
 *   @param {String} [options.callback] Also can be used to provide callbacks.
 *   @param {Boolean} [options.followup="future"] Whether to set up a followup email or sms for the user to send. Set to true to always send followup, or false to never send it. Set to "future" to send followups only when the invited user hasn't registered yet.
 *   @param {String} [options.uri] If you need to hit a custom "Module/action" endpoint
 *   @param {String} [options.appUrl] Can be used to override the URL to which the invited user will be redirected and receive "Q.Streams.token" in the querystring.
 * @param {Function} callback Called with (err, result)
 * @return {Q.Request} represents the request that was made if an identifier was provided
 */
Sp.invite = function (options, callback) {
	if (!this.inviteIsAllowed()) {
		throw new Q.Error("Stream.prototype.invite: not allowed");
	}
	Streams.invite(this.fields.publisherId, this.fields.name, options, callback);
};

/**
 * Waits for the latest messages to be posted to a given stream.
 * If your app is using socket.io, then calling this manually is largely unnecessary.
 *
 * @method refresh
 * @param {Function} callback This is called when the stream has been refreshed, or if Streams has determined it won't send a refresh request, it will get null as the first parameter.
 * @param {Object} [options] A hash of options, including:
 *   @param {Boolean} [options.messages] If set to true, then besides just reloading the fields, attempt to catch up on the latest messages
 *   @param {Number} [options.max] The maximum number of messages to wait and hope they will arrive via sockets. Any more and we just request them again.
 *   @param {Number} [options.timeout] The maximum amount of time to wait and hope the messages will arrive via sockets. After this we just request them again.
 *   @param {Number} [options.unlessSocket] Whether to avoid doing any requests when a socket is attached
 *   @param {Array} [options.changed] An array of {fieldName: true} pairs naming fields to trigger change events for, even if their values stayed the same
 *   @param {Boolean} [options.evenIfNotRetained] If the stream wasn't retained (for example because it was missing last time), then refresh anyway
 *   @param {Object} [options.extra] Any extra parameters to pass to the callback
 * @return {boolean} whether the refresh occurred
 */
Sp.refresh = function _Stream_prototype_refresh (callback, options) {
	return Stream.refresh(this.fields.publisherId, this.fields.name, callback, options);
};

/**
 * Returns all the streams this stream is related to
 *
 * @method relatedFrom
 * @param {String} relationType the type of the relation
 * @param {Object} [options] optional object that can include:
 *   @param {Number} [options.limit] the maximum number of results to return
 *   @param {Number} [options.offset] the page offset that goes with the limit
 *   @param {Boolean} [options.ascending=false] whether to sort by ascending weight, otherwise sorts by descrending weight.
 * @param {Function} callback callback to call with the results
 *  First parameter is the error, the second one is an object of Streams.RelatedFrom objects you can iterate over with Q.each
 */
Sp.relatedFrom = function _Stream_prototype_relatedFrom (relationType, options, callback) {
	return Streams.related(this.fields.publisherId, this.fields.name, relationType, false, options, callback);
};

/**
 * Returns all the streams related to this stream
 *
 * @method relatedTo
 * @param {String} relationType the type of the relation
 * @param {Object} [options] optional object that can include:
 *   @param {Number} [options.limit] the maximum number of results to return
 *   @param {Number} [options.offset] the page offset that goes with the limit
 *   @param {Boolean} [options.ascending=false] whether to sort by ascending weight, otherwise sorts by descrending weight.
 *   @param {String} [options.prefix] optional prefix to filter the streams by
 * @param {Function} callback callback to call with the results
 *  First parameter is the error, the second one is an object of
 *  Streams.RelatedTo objects you can iterate over with Q.each
 */
Sp.relatedTo = function _Stream_prototype_relatedTo (relationType, options, callback) {
	return Streams.related(this.fields.publisherId, this.fields.name, relationType, true, options, callback);
};

/**
 * Relates this stream to another stream
 *
 * @method relateTo
 * @param {String} type the type of the relation
 * @param {String} toPublisherId d of publisher of the stream
 * @param {String} toStreamName name of stream to which this stream is being related
 * @param {Function} [callback] callback to call with the results
 *  First parameter is the error, the second one is an object of Streams.RelatedTo objects you can iterate over with Q.each
 */
Sp.relateTo = function _Stream_prototype_relateTo (type, toPublisherId, toStreamName, callback) {
	return Streams.relate(toPublisherId, toStreamName, type, this.fields.publisherId, this.fields.name, callback);
};

/**
 * Relates another stream to this stream
 *
 * @method relate
 * @param {String} type the type of the relation
 * @param {String} fromPublisherId id of publisher of the stream
 * @param {String} fromStreamName name of stream which is being related to this stream
 * @param {Function} [callback] callback to call with the results
 *  First parameter is the error, the second one is an object of Streams.RelatedTo objects you can iterate over with Q.each
 */
Sp.relate = Sp.relateFrom = function _Stream_prototype_relate (type, fromPublisherId, fromStreamName, callback) {
	return Streams.relate(this.fields.publisherId, this.fields.name, type, fromPublisherId, fromStreamName, callback);
};

/**
 * Removes a relation from this stream to another stream
 *
 * @method unrelateTo
 * @param {String} toPublisherId id of publisher which is publishing the stream
 * @param {String} toStreamName name of stream which the being unrelated
 * @param {String} relationType the type of the relation, such as "parent" or "photo"
 * @param {Function} [callback] callback to call with the results
 *  First parameter is the error, the second one is an object of Streams.RelatedTo objects you can iterate over with Q.each
 */
Sp.unrelateTo = function _Stream_prototype_unrelateTo (toPublisherId, toStreamName, relationType, callback) {
	return Streams.unrelate(this.fields.publisherId, this.fields.name, relationType, toPublisherId, toStreamName, callback);
};

/**
 * Removes a relation from another stream to this stream
 *
 * @method unrelateFrom
 * @param {String} fromPublisherId id of publisher which is publishing the stream
 * @param {String} fromStreamName name of stream which is being unrelated
 * @param {String} relationType the type of the relation, such as "parent" or "photo"
 * @param {Function} [callback] callback to call with the results
 *  First parameter is the error, the second one is an object of Streams.RelatedTo objects you can iterate over with Q.each
 */
Sp.unrelate = Sp.unrelateFrom = function _Stream_prototype_unrelateFrom (fromPublisherId, fromStreamName, relationType, callback) {
	return Streams.unrelate(fromPublisherId, fromStreamName, relationType, this.fields.publisherId, this.fields.name, callback);
};

/**
 * @class Streams
 */

/**
 * Constructs a message from fields, which are typically returned from the server.
 * @class Streams.Message
 * @constructor
 * @param {Object} fields
 */
var Message = Streams.Message = function Streams_Message(fields) {
	Q.extend(this, fields);
	this.typename = 'Q.Streams.Message';
};

Message.latest = {}; // for helping not create old messages

/**
 * Constructs a Streams.Message from fields.
 * If the Streams.Message.define() function was not called,
 * uses a default constructor for the message, which simply copies the fields.
 * @static
 * @method construct
 * @param {Object} fields Provide any message fields here. Requires at least the "type" of the stream.
 * @param {Boolean} [updateCache=true] Whether to update the Message.get cache after constructing the Message
 * @return {Q.Stream}
 */
Message.construct = function Streams_Message_construct(fields, updateCache) {
	updateCache = updateCache !== false;
	if (Q.isEmpty(fields)) {
		return false;
	}
	var orig = null;
	if (fields && fields.fields) {
		orig = fields;
		fields = fields.fields;
	}
	var type = Q.normalize(fields.type);
	var messageFunc = Message.defined[type];
	if (!messageFunc) {
		messageFunc = Message.defined[type] = function MessageConstructor(fields) {
			messageFunc.constructors.apply(this, arguments);
			// Default constructor. Copy any additional fields.
			if (!fields) return;
			for (var k in fields) {
				this[k] = Q.copy(fields[k]);
			}
		};
	}
	if (!messageFunc.messageConstructor) {
		messageFunc.messageConstructor = function Streams_Message(fields) {
			// run any constructors
			messageFunc.messageConstructor.constructors.apply(this, arguments);
		};
		Q.mixin(messageFunc, Streams.Message);
		Q.mixin(messageFunc.messageConstructor, messageFunc);
	}
	var msg = new messageFunc.messageConstructor(fields);
	if (updateCache && !isNaN(parseInt(msg.ordinal))) {
		Message.get.cache.set(
			[msg.publisherId, msg.streamName, parseInt(msg.ordinal)],
			0, msg, [null, msg]
		);
	}
	_updateMessageCache(msg);
	if (orig) {
		Q.extend(msg, orig);
	}
	return msg;
};

Message.defined = {};

/**
 * Call this function to set a constructor for a message type
 * @static
 * @method define
 * @param {String} type The type of the message, e.g. "Streams/chat/message"
 * @param {String|Function} ctor Your message's constructor, or path to a javascript file which will define it
 * @param {Object} methods An optional hash of methods
 */
Message.define = function (type, ctor, methods) {
	if (typeof type === 'object') {
		for (var t in type) {
			Q.Tool.define(t, type[t]);
		}
		return;
	};
	type = Q.normalize(type);
	if (typeof ctor !== 'function') {
		throw new Q.Error("Q.Streams.Message.define requires ctor to be a function");
	}
	Q.mixin(CustomMessageConstructor, Message);
	Q.extend(CustomMessageConstructor.prototype, methods);
	return Message.defined[type] = CustomMessageConstructor;
};

Stream.define = Streams.define;

var Mp = Message.prototype;

/**
 * Get all the instructions from a message.
 *
 * @method getAllInstructions
 * @return {Object}
 */
Mp.getAllInstructions = function _Message_prototype_getAllInstructions () {
	try {
		return JSON.parse(this.instructions);
	} catch (e) {
		return {};
	}
};

/**
 * Get the value of an instruction in the message
 *
 * @method getInstruction
 * @param {String} instructionName
 */
Mp.getInstruction = function _Message_prototype_getInstruction (instructionName) {
	var instr = this.getAllInstructions();
	return instr[instructionName];
};

/**
 * Mark the message as seen, updating the messageTotals
 *
 * @method seen
 * @param {Number|Boolean} [messageTotal] Pass the total messages seen of this type.
 *  Or, passing true sets the latest messageTotal if any was cached, or if not cached does nothing.
 * @return {Number|false}
 */
Mp.seen = function _Message_seen (messageTotal) {
	if (messageTotal == null) {
		messageTotal = true;
	}
	return MTotal.seen(this.publisherId, this.streamName, this.messageType, messageTotal);
};

/**
 * Gets the latest ordinal as long as there is a cache for that stream or that stream's messages.
 * Otherwise it returns 0.
 *
 * @static
 * @method latestOrdinal
 * @param {String} publisherId
 * @param {String} streamName
 * @param {Boolean} [checkMessageCache=false] whether to check the Streams.Message cache in addition to the Streams.Stream cache
 * @return {Integer}
 */
Message.latestOrdinal = function _Message_latestOrdinal (publisherId, streamName, checkMessageCache) {
	var latest = 0;
	if (checkMessageCache) {
		Message.get.cache.each([publisherId, streamName], function (k, v) {
			if (!v.params[0] && v.subject.ordinal > 0) {
				latest = Math.max(latest, v.subject.ordinal);
			}
		});

		return parseInt(latest) || 0;
	}
	Streams.get.cache.each([publisherId, streamName], function (k, v) {
		if (!v.params[0] && v.subject.fields.messageCount > 0) {
			latest = Math.max(latest, v.subject.fields.messageCount);
			return false;
		}
	});
	return parseInt(latest) || 0;
};

/**
 * This affects how the Streams plugin handles the posting of this message
 * on the front end. If true for a particular message type, the stream is
 * refreshed (if it was cached before) after all the message handlers have run.
 * You can, of course, implement more complex functionality in message handlers.
 * @method shouldRefreshStream
 * @param {type} The type of the message
 * @param {Boolean} should Whether the stream should be refreshed. Defaults to false.
 */
Message.shouldRefreshStream = function (type, should) {
	priv._messageShouldRefreshStream[type] = should;
};

Message.get = new Q.Method({
    onError: new Q.Event()
}, {
	isGetter: true,
	cache: Q.Cache[Streams.cache.where || 'document']("Streams.Message.get", 100)
});

Message.post = new Q.Method({
    onError: new Q.Event()
});

/**
 * Wait until a particular message is posted.
 * Used by Streams plugin to make sure messages arrive in order.
 * Call this with ordinal = -1 to load the latest messages.
 *
 * @static
 * @method wait
 * @param {String} publisherId
 * @param {String} streamName
 * @param {Number} ordinal The ordinal of the message to wait for, or -1 to load latest messages
 * @param {Function} callback Called whenever all the previous messages have been processed.
 *   The first parameter is [arrayOfOrdinals] that were processed,
 *   where latest < ordinals <= ordinal.
 * @param {Object} [options] A hash of options which can include:
 *   @param {Number} [options.max=5] The maximum number of messages to wait and hope they will arrive via sockets. Any more and we just request them again.
 *   @param {Number} [options.maxBeforeRefresh=10] The maximum number of messages to try loading, otherwise stream is simply refreshed
 *   @param {Number} [options.timeout=1000] The maximum amount of time to wait and hope the messages will arrive via sockets. After this we just request them again.
 *   @param {Number} [options.unlessSocket=true] Whether to avoid doing any requests when a socket is attached and user is a participant in the stream
 *   @param {Boolean} [options.evenIfNotRetained] Set this to true to wait for messages posted to the stream, in the event that it wasn't cached or retained.
 *   @param {Boolean} [options.checkMessageCache] If true, use Message.latest (processed ordinals) for ordering; otherwise use stream.fields.messageCount (known watermark).
 * @return {Boolean|null|Q.Pipe}
 *   Returns false if the cached stream already got this message.
 *   Returns true if we decided to send a request for the messages.
 *   Returns new Q.Promise if we decided to wait for messages to arrive via socket.
 *   Returns null if no attempt was made because ordinal=-1 and stream wasn't cached.
 *   In this last case, the callback is not called.
 */
Message.wait = function _Streams_Message_wait (publisherId, streamName, ordinal, callback, options) {
	var o = Q.extend({}, Message.wait.options, options);
	var alreadyCalled = false, handlerKey;
	var ps = Streams.key(publisherId, streamName);
	var processed = Message.latest[ps] || 0;
	var known = Message.latestOrdinal(publisherId, streamName, false);
	// Processed ordinals for Streams/post ordering; messageCount watermark for refresh catch-up.
	var latest = o.checkMessageCache ? processed : known;
	var wasRetained = priv._retainedStreams[ps];
	if (!latest || (!wasRetained && !o.evenIfNotRetained)) {
		// There is no cache for this stream, so we won't wait for previous messages.
		return null;
	}
	if (ordinal >= 0 && ordinal <= latest && latest > 0) {
		// The previous ordinal was already processed (or known to the client for refresh).
		Q.handle(callback, this, [[]]);
		return false;
	}
	var waiting = {};
	var nodeUrl = Q.nodeUrl({
		publisherId: publisherId,
		streamName: streamName
	});
	var socket = Q.Socket.get('Q', nodeUrl);
	if (ordinal - o.maxBeforeRefresh > latest) {

	} else if (!socket || ordinal - o.max > latest) {
		return _tryLoading();
	}
	// If we are here, then socket is available
	if (ordinal < 0) {
		// Requested to wait for the latest messages
		var participatingOrObserving;
		if (o.unlessSocket) {
			var ps = Streams.key(publisherId, streamName);
			if (priv._observedByStream[ps]) {
				participatingOrObserving = true;
			} else {
				Q.Streams.get.cache.each([publisherId, streamName], function (key, info) {
					var p = Q.getObject("subject.participant", info);
					if (p && p.state === 'participating'
					&& info.subject.readLevel >= 40) {
						participatingOrObserving = p;
						return false;
					}
				});
			}
		}
		if (!participatingOrObserving) {
			return _tryLoading();
		}
	}
	// Wait for messages to arrive via the socket,
	// and if they don't all arrive, try loading them via an http request.
	var t = setTimeout(_tryLoading, o.timeout);
	var ordinals = [];
	var p = new Q.Pipe();
	Q.each(latest+1, ordinal, 1, function (ord) {
		ordinals.push(ord);
		var event = Q.Streams.Stream.onMessage(publisherId, streamName, ord);
		handlerKey = event.addOnce(function () {
			p.fill(ord)();
		});
		waiting[ord] = [event, handlerKey];
	});
	if (latest < ordinal) {
		p.add(ordinals, 1, function () {
			if (!alreadyCalled) {
				Q.handle(callback, this, [ordinals]);
			}
			clearTimeout(t);
			alreadyCalled = true;
			return true;
		}).run();
	}
	return p;

	function _tryLoading() {
		// forget waiting, we'll request them again

		// We could have requested just the remaining ones, like this:
		// var filled = Q.Object(pipe.subjects),
		//	 remaining = Q.diff(ordinals, filled);
		// but we are going to request the entire range.

		if (ordinal < 0) {
			Q.Streams.Message.get.forget(publisherId, streamName, {min: latest+1, max: ordinal});
		}

		// NOTE: We no longer do this commented-out thing:
		// Check if stream is cached and if not then retrieve it for next time.
		// The batching mechanism will ensure it's constructed before any returned messages are processed.
		// if (!Streams.get.cache.get([publisherId, streamName])) {
		// 	Streams.get(publisherId, streamName);
		// }

		return Q.Streams.Message.get(publisherId, streamName, {min: latest+1, max: ordinal},
		function (err, messages, extras) {
			if (err) {
				return Q.handle(callback, this, [null, err]);
			}
			if (o.checkMessageCache ? processed : known) {
				// Don't simulate if there is no watermark (processed or messageCount),
				// e.g. cache was lost or evicted — just load stream state via onRefresh.
				priv._simulatePosting(messages, extras);
			}
			ordinal = parseInt(ordinal);

			// if any new messages were encountered, updateMessageCache removed all the cached
			// results where max < 0, so future calls to Streams.Message.get with max < 0 will
			// make a request to the server

			// Do we have this message now?
			if (ordinal < 0 || Q.Streams.Message.get.cache.get([publisherId, streamName, ordinal])) {
				// remove any event handlers still waiting for the event to be posted
				Q.each(waiting, function (i, w) {
					w[0].remove(w[1]);
				});
				if (!alreadyCalled) {
					Q.handle(callback, this, [Object.keys(messages)]);
				}
				alreadyCalled = true;
			}
		});
	}
};
Message.wait.options = {
	max: 5, // maximum number of messages we'll actually wait for, if there's a socket
	timeout: 1000, // maximum number of milliseconds we'll actually wait for, if there's a socket
	unlessSocket: true // don't tryLoading if socket && (participant || observing)
};

// define methods for Streams.Message to replace method stubs
Q.Method.define(
	 Streams.Message, 
	 '{{Streams}}/js/methods/Streams/Message', 
	 function() {
		  return [priv, Streams, Streams.Stream, Streams.Message];
	 }
);

/**
 * Methods related to working with messageTotals of different message types in a stream
 * @class Streams.Message.Total
 */
var MTotal = Streams.Message.Total = {
	 get: new Q.Method({
		  onError: new Q.Event()
	 }, {
		isGetter: true,
		cache: Q.Cache[Streams.cache.where || 'document']("Streams.Message.Total.get", 100)
	}),
	
	/**
	 * Returns the latest total number of messages (of a certain type) posted to the stream
	 * @method latest
	 * @static
	 * @param {String} publisherId
	 * @param {String|Array} streamName
	 * @param {String} messageType
	 * @return {Integer|null}
	 */
	latest: function (publisherId, streamName, messageType) {
		var item = MTotal.get.cache.get([publisherId, streamName, messageType]);
		var value = item && item.params[1];
		if (value == null) {
			return null;
		}
		return Q.isInteger(value) ? value : (value[messageType] || null);
	},
	/**
	 * Returns the latest number of unseen messages (of a certain type) posted to the stream
	 * @method unseen
	 * @static
	 * @param {String} publisherId id of the user publishing the straem
	 * @param {String} streamName the name of the stream
	 * @param {String} messageType the type of the messages
	 * @return {Integer|null}
	 *	Returns the number of unseen messages if there is a latest messageTotal, otherwise null.
	 */
	unseen: function _Total_unseen (publisherId, streamName, messageType) {
		var latest = MTotal.latest(publisherId, streamName, messageType);
		var seen = MTotal.seen(publisherId, streamName, messageType);
		return latest && (latest > seen) && (latest - seen);
	},
	/**
	 * Use this function to get or store the total number of messages
	 * of a particular type seen on a particular stream.
	 * @param {String} publisherId id of the user publishing the stream
	 * @param {String} streamName the name of the stream
	 * @param {String} messageType the type of messages
	 * @param {Number|Boolean} [messageTotal] Pass the total messages seen of this type.
	 *  Or, pass true to set the latest messageTotal (if any was cached), otherwise do nothing.
	 * @param {Function} [callback] This is only in the case where messageTotal is passed
	 * @return {Number|false} Returns the total number of messages seen of this type.
	 *  If messageTotal === true, however, returns false if nothing was actually done.
	 */
	seen: function _Total_seen (publisherId, streamName, messageType, messageTotal, callback) {
		var tsc = MTotal.seen.cache;
		if (messageTotal === true) {
			var cached = MTotal.get.cache.get([publisherId, streamName, messageType]);
			if (!cached) {
				return false;
			}
			messageTotal = cached.params[1];
		}
		if (messageTotal !== undefined) {
			Q.setObject([publisherId, streamName, messageType], messageTotal, _seen);
			tsc.set([publisherId, streamName, messageType], 0, messageTotal);
			// TODO: use websockets to do Streams.seen, then call callback
			Q.handle(callback, MTotal, [null, messageTotal]);
			priv._seenHandlers[publisherId] &&
			priv._seenHandlers[publisherId][streamName] &&
			priv._seenHandlers[publisherId][streamName][messageType] &&
			Q.handle(priv._seenHandlers[publisherId][streamName][messageType], MTotal, [t]);
			return messageTotal;
		}
		var t = Q.getObject([publisherId, streamName, messageType], _seen);
		if (t === undefined) {
			var c = tsc.get([publisherId, streamName, messageType]);
			if (!c) {
				return 0;
			}
			t = c.subject;
			Q.setObject([publisherId, streamName, messageType], t, _seen);
		}
		return t;
	},

	/**
	 * Sets up an element to show the total number of unseen messages (of a certain type)
	 * from a stream, and update the display in real time.
	 * @method setUpElement
	 * @static
	 * @param {Element} element The element to set up
	 * @param {String} publisherId The id of the publisher
	 * @param {String} streamName The stream name
	 * @param {String} messageType The type of the message
	 * @param {String|Q.Tool|true} key Key for attaching the events
	 * @param {Object} [options]
	 * @param {String} [options.unseenClass='Streams_unseen_nonzero']
	 *  Added if there is at least one unseen message
	 */
	setUpElement: function _Total_setUpElement(
		element, publisherId, streamName, messageType, key, options
	) {
		if (!element) {
			return;
		}
		var p = publisherId;
		var n = streamName;
		var m = messageType;
		MTotal.get(p, n, m, _unseen);
		Stream.onMessage(p, n, m).add(_unseen, key);
		MTotal.onSeen(p, n, m).set(_unseen, key);
		function _unseen() {
			var c = MTotal.unseen(p, n, m);
			var unseenClass = (options && options.unseenClass) || 'Streams_unseen_nonzero';
			element.innerHTML = c;
			element.setClassIf(c, unseenClass);
			Q.handle(MTotal.onUnseenClass(p, n, m), MTotal, [c, unseenClass, element]);
		}
	},

	/**
	 * Occurs when MTotal.seen is called to update the number of seen messages.
	 * The first parameter passed is the new messageTotal.
	 * @event onSeen
	 * @param {String} publisherId
	 * @param {String} streamName
	 * @param {String} messageType
	 * @return {Q.Event}
	 */
	onSeen: Q.Event.factory(priv._seenHandlers, ["", "", ""]),

	/**
	 * Occurs when setUpElement adds or removes unseenClass on an element,
	 * including the first update after setUpElement is called.
	 * @event onUnseenClass
	 * @param {String} publisherId
	 * @param {String} streamName
	 * @param {String} messageType
	 * @return {Q.Event}
	 */
	onUnseenClass: Q.Event.factory(priv._unseenClassHandlers, ["", "", ""])
};
var _seen = {};
/**
 * Occurs when MTotal.get encounters an error loading a messageTotal from the server
 * @event get.onError
 */

MTotal.seen.cache = Q.Cache['local']("Streams.Message.Total.seen", 100);

Q.Method.define(
	 Streams.Message.Total, 
	 '{{Streams}}/js/methods/Streams/Message/Total', 
	 function() {
		  return [priv, Streams, Streams.Stream, Streams.Message.Total];
	 }
);

/**
 * Constructs a participant from fields, which are typically returned from the server.
 * @class Streams.Participant
 * @constructor
 * @param {Object} fields
 */
var Participant = Streams.Participant = function Streams_Participant(fields) {
	Q.extend(this, fields);
	this.typename = 'Q.Streams.Participant';
};

Participant.get = new Q.Method({
	/**
 	 * Occurs when Participant.get encounters an error loading a participant from the server
 	 * @event get.onError
 	 */
	onError: new Q.Event()
}, {
	isGetter: true,
	cache: Q.Cache[Streams.cache.where || 'document']("Streams.Participant.get", 100)
});

Q.Method.define(
	Participant,
	'{{Streams}}/js/methods/Streams/Participant',
	function() {
		return [priv, Streams, Stream, Participant];
	}
);

var Pp = Participant.prototype;

/**
 * Get all extra attributes
 *
 * @method getAllExtras
 * @return {Object}
 */
Pp.getAllExtras = function _Participant_prototype_getAllExtras () {
	try {
		return JSON.parse(this.extra);
	} catch (e) {
		return {};
	}
};

/**
 * Get the value of an extra
 *
 * @method getExtra
 * @param {String} extraName the name of the extra to get
 * @return {Mixed}
 */
Pp.getExtra = function _Participant_prototype_getExtra (extraName) {
	var extras = this.getAllExtras();
	return extras[extraName];
};

/**
 * Test whether participant has one or more roles in stream
 * 
 * @param {String|Array} roles You can pass a role name, or array of role names
 * @return {Boolean} whether the user has all the roles
 */
Pp.testRoles = function _Participant_prototype_testRoles (roles) {
	var extras = this.getAllExtras();
	if (Q.isEmpty(extras.role) || Q.isEmpty(roles)) {
		return false;
	}
	if (typeof extras.role === 'string') {
		extras.role = [extras.role];
	}
	if (typeof roles === 'string') {
		roles = [roles];
	}

	// convert to array if object
	if (!Array.isArray(extras.role)) {
		extras.role = Object.values(extras.role);
	}

	return !Q.isEmpty(extras.role.filter(value => roles.includes(value)));
};

/**
 * Constructs an avatar from fields, which are typically returned from the server.
 * @class Streams.Avatar
 * @constructor
 * @param {Array|Object} fields
 */
var Avatar = Streams.Avatar = function (fields) {
	this.typename = 'Q.Streams.Avatar';
	fields = Q.Models.fields(this.typename, fields);
	Q.extend(this, fields);
};

/**
 * Avatar batch getter.
 *
 * @static
 * @method get
 * @param {String|Object} userId The id of the user whose avatar we are requesting.
 *  Alternatively, this can also be an object with keys "prefix", "limit", "offset"
 * @param {function} callback
 *	if there were errors, first parameter is an array of errors
 *  otherwise, first parameter is null and second parameter is a Streams.Avatar object
 */
Avatar.get = function _Avatar_get (userId, callback) {
	var cached = Q.Streams.Avatar.get.cache.get([userId]);
	var cachedAvatar = cached && cached.subject;
	var func = Streams.batchFunction(Q.baseUrl({userId: userId}), 'avatar');
	func.call(this, userId, function (err, data) {
		var msg = Q.firstErrorMessage(err, data);
		if (msg) {
			var args = [err, data];
			Streams.onError.handle.call(this, msg, args);
			Avatar.get.onError.handle.call(this, msg, args);
			return callback && callback.call(this, msg, args);
		}
		var avatar = data.avatar ? new Avatar(data.avatar) : null;
		callback && callback.call(avatar, null, avatar);
		if (avatar !== cachedAvatar) {
			Q.handle(Q.getObject([userId], priv._avatarHandlers), avatar, [null, avatar]);
		}
	});
};
/**
 * Occurs when Avatar.get encounters an error loading an avatar from the server
 * @event avatar.onError
 */
Avatar.get.onError = new Q.Event();

/**
 * Get avatars by prefix
 *
 * @static
 * @method byPrefix
 * @param prefix {string}
 *  For example something the user started typing in an autocomplete field
 * @param {Function} callback
 *	If there were errors, first parameter is an array of errors
 *  otherwise, first parameter is null and second parameter is a hash of {userId: Streams.Avatar} pairs
 * @param {Object} [options]
 *   @param {Number} [options.limit] for paging
 *   @param {Number} [options.offset] for paging
 *   @param {Boolean} [options.public=false] If true, also gets publicly accessible names.
 *   @param {String} [options.platform] You can pass the name of platform, such as "web3", to skip users who don't have an xid on this platform
 *   @param {Boolean} [options.communities=false] If true, also gets avatars of communities
 *   @param {Object} [options.details] Ask for extra information about each person,
 *    such as {interests: true}. It is passed to the callback as a third parameter,
 *    {userId: details}. See Streams_Avatar::details() on the server.
 */
Avatar.byPrefix = function _Avatar_byPrefix (prefix, callback, options) {
	var userId = Q.plugins.Users.loggedInUser ? Users.loggedInUser.id : "";
	// Query avatar as userId would see it, by requesting it from the right server.
	// If userId is empty, then we query avatars on one of the public servers.
	var fields = Q.take(options, ['limit', 'offset', 'public', 'platform', 'communities', 'details']);
	Q.extend(fields, {prefix: prefix});
	var slots = fields.details ? ['avatars', 'details'] : ['avatars'];
	Q.req('Streams/avatar', slots, function (err, data) {
		var msg = Q.firstErrorMessage(err, data);
		if (msg) {
			var args = [err, data];
			Streams.onError.handle.call(this, msg, args);
			Avatar.byPrefix.onError.handle.call(this, msg, args);
			return callback && callback.call(this, msg, args);
		}
		var avatars = {};
		Q.each(data.slots.avatars, function (userId, avatar) {
			avatars[userId] = avatar = new Avatar(avatar);
			Avatar.get.cache.set([userId], 0, avatar, [null, avatar]);
		});
		callback && callback.call(this, null, avatars, data.slots.details || {});
	}, { fields: fields });
};
/**
 * Occurs when Avatar.byPrefix encounters an error loading avatar from the server
 * @event byPrefix.onError
 */
Avatar.byPrefix.onError = new Q.Event();

var Ap = Avatar.prototype;

/**
 * Get the display name from a Streams.Avatar
 *
 * @method displayName
 * @param {Object} [options] A bunch of options which can include:
 *   @param {Boolean} [options.short] Show one part of the name only
 *   @param {boolean} [options.show] The parts of the name to show. Can have "f", "fu", "l", "lu", "flu" and "u" separated by spaces. The "fu" and "lu" represent firstname or lastname with fallback to username, while "flu" is "firstname lastname" with a fallback to username.
 *   @param {Boolean} [options.html] If true, encloses the first name, last name, username in span tags. If an array, then it will be used as the attributes of the html.
 *   @param {Boolean} [options.escape] If true, does HTML escaping of the retrieved fields
 * @param {String} [fallback='Someone'] What to return if there is no info to get displayName from.
 * @return {String}
 */
Ap.displayName = function _Avatar_prototype_displayName (options, fallback) {
	var fn = this.firstName;
	var ln = this.lastName;
	var u = this.username === fn || this.username === ln ? "" : this.username;

	var fn2, ln2, u2, f2;
	fallback = fallback || 'Someone';
	if (options && (options.escape || options.html)) {
		fn = fn && fn.encodeHTML();
		ln = ln && ln.encodeHTML();
		u = u && u.encodeHTML();
		fallback = fallback.encodeHTML();
	}
	if (options && options.html) {
		fn2 = '<span class="Streams_firstName">'+fn+'</span>';
		ln2 = '<span class="Streams_lastName">'+ln+'</span>';
		u2 = '<span class="Streams_username">'+u+'</span>';
		f2 = '<span class="Streams_username">'+fallback+'</span>';
	} else {
		fn2 = fn;
		ln2 = ln;
		u2 = u;
		f2 = fallback;
	}
	if (options && options.show) {
		var show = options.show.split(' ').map(function (x) {
			return x.trim();
		});
		var parts = [];
		for (var i=0, l=show.length; i<l; ++i) {
			var s = show[i];
			switch (s) {
				case 'f': parts.push(fn2); break;
				case 'l': parts.push(ln2); break;
				case 'u': parts.push(u2); break;
				case 'fu': parts.push(fn2 ? fn2 : u2); break;
				case 'lu': parts.push(ln2 ? ln2 : u2); break;
				case 'flu':
				default:
					parts.push(fn2 || ln2 ? [fn2, ln2].join(' ') : u2);
					break;
			}
		}
		return parts.join(' ').trim() || f2;
	}
	if (options && options.short) {
		return fn ? fn2 : (u ? u2 : (ln ? ln2 : f2));
	} else if (fn && ln) {
		return fn2 + ' ' + ln2;
	} else if (fn && !ln) {
		return u ? fn2 + ' (' + u2 + ')' : fn2;
	} else if (!fn && ln) {
		return u ? '(' + u2 + ') ' + ln2 : ln2;
	} else {
		return u ? u2 : f2;
	}
};

/**
 * Get the url of the user icon from a Streams.Avatar
 * @method
 * @param {String|Number|Boolean} [basename=40] The last part after the slash, such as "50.png" or "50". Pass true to get the largest size. Setting it to false skips appending "/basename"
 * @return {String} the url
 */
Ap.iconUrl = function _Avatar_prototype_iconUrl (basename) {
	var icon = this.icon;
	if (this.publisherId) {
		icon = icon.interpolate({
			userId: this.publisherId.splitId()
		});
	}
	return Users.iconUrl(icon, basename);
};

/**
 * Methods related to "Streams/interest" streams.
 * @class Streams.Interests
 * @constructor
 * @param {Object} fields
 * @param {Function} [callback]
 * @param {Object} [options] Can be used to override any options for the call to Q.req
 *   as well as provide the following options:
 * @param {Object} [options.subscribe=false] Set this to true to also subscribe to the interest
 * @param {Object} [options.publisherId=Q.Users.communityId] Can be used to override the community id
 */
var Interests = Streams.Interests = {
	/**
	 * Add an interest to the logged-in user
	 * @method add
	 * @static
	 * @param {String} title The title of the interest
	 * @param {Function} callback
	 * @param {Object} [options] Pass options for Q.req call, also supports the following:
	 * @param {Boolean} [options.subscribe] Whether to subscribe
	 * @param {String} [options.publisherId] Defaults to the current community id
	 */
	add: function (title, callback, options) {
		if (!Users.loggedInUser) {
			return false;
		}
		var fields = {
			title: title
		};
		if (options) {
			if (options.subscribe) {
				fields.subscribe = 1;
			}
			if (options.publisherId) {
				fields.publisherId = options.publisherId;
			}
		}
		Q.req('Streams/interest', ['publisherId', 'streamName'],
			function (err, response) {
				Q.handle(callback, this, arguments);
				var s = response && response.slots;
				if (s) {
					priv._refreshUnlessSocket(s.publisherId, s.streamName);
				}
			}, Q.extend({
				method: 'post',
				fields: fields
			}, options));
	},
	/**
	 * Remove an interest from the logged-in user in the main community
	 * @method remove
	 * @static
	 * @param {String} title The title of the interest
	 * @param {Function} callback
	 * @param {Object} [options]
	 * @param {String} [options.publisherId] Defaults to the current community id
	 */
	remove: function (title, callback, options) {
		if (!Users.loggedInUser) {
			return false;
		}
		var fields = {
			title: title
		};
		if (options) {
			if (options.publisherId) {
				fields.publisherId = options.publisherId;
			}
		}
		Q.req('Streams/interest', ['publisherId', 'streamName'],
			function (err, response) {
				Q.handle(callback, this, arguments);
				var s = response && response.slots;
				if (s) {
					priv._refreshUnlessSocket(s.publisherId, s.streamName);
				}
			}, {
				method: 'delete',
				fields: fields
			});
	},
	/**
	 * Load interests for a user
	 * @method forUsr
	 * @static
	 * @param {String} userId
	 * @param {String} communityId
	 * @param {Function} callback
	 */
	forUser: function (userId, communityId, callback) {
		var fields = {};
		if (userId) {
			fields.userId = userId;
		}
		if (communityId) {
			fields.communityId = communityId;
		}
		Q.req('Streams/interest', 'interests', function (err, response) {
			var msg;
			var r = response && response.errors;
			if (msg = Q.firstErrorMessage(err, r)) {
				return callback && callback(msg);
			}
			var results = {};
			var relatedTo = response.slots.interests;
			relatedTo = Q.isEmpty(relatedTo) ? {} : relatedTo;
			for (var w in relatedTo) {
				var info = relatedTo[w];
				var title = info[2];
				var normalized = Q.normalize(title);
				results[normalized] = title;
			}
			callback && callback.call(this, null, results);
		}, { fields: fields });
	},
	/**
	 * Load my own interests
	 * @method forMe
	 * @static
	 * @param {String} communityId
	 * @param {Function} callback
	 */
	forMe: function (communityId, callback) {
		if (!Q.isEmpty(Interests.my)) {
			return callback && callback(null, Interests.my);
		}
		var userId = Users.loggedInUserId();
		Interests.forUser(userId, communityId, function (err, results) {
			if (err) {
				return callback(err);
			}
			Interests.my = results;
			callback(null, results);
		});
	},
	/**
	 * Load official interests from a community
	 * @method load
	 * @static
	 * @param {String} communityId
	 * @param {boolean} skipStreams
	 * @param {Function} callback
	 */
	load: function (communityId, skipStreams, callback) {
		if (!callback && typeof skipStreams === "function") {
			callback = skipStreams;
			skipStreams = false;
		}
		var src = Q.action('Streams/interests', {
			communityId: communityId,
			skipStreams: skipStreams
		});
		Q.addScript(src, callback, {
			querystringMatters: true
		});
	},
	/**
	 * Get the url of a category icon
	 * @method categoryIconUrl
	 * @static
	 * @param {String} communityId
	 * @param {String} category
	 * @param {String} [style='white'] Can be "white" or "colorful"
	 * @return {String}
	 */
	categoryIconUrl: function (communityId, category, style) {
		style = style || 'white';
		var info = Interests.info[communityId];
		var cn = Q.normalize(category);
		if (info && info[category] && info[category][style]) {
			return Q.url(info[category][style]);
		}
		return Q.url(
			'{{Streams}}/img/icons/interests/categories/'
			+ style + '/' + cn + '.png'
		);
	},
	/**
	 * Find the name of the category whose "drilldown" info is
	 * equal to the normalized string passed here ("category_interest")
	 * @method drilldownCategory
	 * @static
	 * @param {String} communityId
	 * @param {String} normalized
	 * @return {String|null} the name of the category, if anuy
	 */
	drilldownCategory: function (communityId, normalized) {
		var n = Q.normalize(normalized);
		var infos = Q.Streams.Interests.info[communityId];
		for (var category in infos) {
			var info = infos[category];
			if (!info.drilldown) {
				continue;
			}
			if (Q.normalize(info.drilldown) === n) {
				return category;
			}
		}
		return null;
	},
	all: {},
	info: {},
	my: null
};

Q.Tool.onMissingConstructor.set(function (constructors, normalized, result) {
	if (normalized.endsWith('_preview')) {
		result.toolName = 'Streams/default/preview';
	}
}, 'Streams');

Q.beforeInit.add(function _Streams_beforeInit() {

	var where = Streams.cache.where || 'document';

	Avatar.get = Q.getter(Avatar.get, {
		cache: Q.Cache[where]("Streams.Avatar.get", 1000),
		throttle: 'Streams.Avatar.get',
		prepare: function (subject, params, callback) {
			if (params[0]) {
				return callback(this, params);
			}
			params[1] = subject && new Avatar(subject);
			callback(params[1], params);
		}
	});

	Avatar.byPrefix = Q.getter(Avatar.byPrefix, {
		cache: Q.Cache[where]("Streams.Avatar.byPrefix", 100),
		throttle: 'Streams.Avatar.byPrefix'
	});

}, 'Streams');

Q.onInit.add(function _Streams_onInit() {
	var Users = Q.plugins.Users;
	
	Q.Text.get('Streams/content', function (err, text) {
		if (!text) {
			return;
		}
		Q.extend(Q.text.Streams, 10, text);
	});
	
	if (Streams.options.overrideUserRegistrationForm) {
		Users.login.options.setupRegisterForm = Streams.setupRegisterForm;	
	}

	Users.onLogin.set(function (user) {
		// After registration, _onComplete fires Users.onLogin with the user
		// argument -- but when onboarding runs in between, startOnboarding
		// stores _onComplete as its callback, and the onboarding tool fires
		// onComplete with no arguments, so user arrives undefined here.
		// Fall back to the already-set loggedInUser, which is assigned
		// before _onComplete runs (line 250: Users.loggedInUser = new User(user)).
		if (!user) {
			user = Users.loggedInUser;
		}
		if (!user) { return; }
		var params = Q.getObject("Q.plugins.Streams.invited.dialog");
		if (!params) {
			return; // server auto-accepted, or nothing is pending
		}
		_prepareInvitedParams(params, function () {
			_showInvitedDialog(params, function (err, accepted) {
				Q.handle(Streams.onInviteResolved, Streams, [!!accepted, params]);
			});
		}, true);
	}, "Streams.invited");

	Users.onLogin.set(function (user) {
		if (user) { // the user changed
			Interests.my = {};
			_clearCaches();
		};
		_connectSockets.apply(this, arguments);
		_notificationsToNotice();
	}, "Streams");
	Users.onLogout.set(function () {
		Interests.my = {}; // clear the interests
		_clearCaches();
		if (Streams.invited) {
			Streams.invited.dialog = null;  // clear invited dialog info
		}
		Q.Socket.destroyAll();
	}, "Streams");
	if (Users.loggedInUser) {
		_connectSockets(true); // refresh streams
		_notificationsToNotice();
	}

	// handle resign/resume application in Cordova
	if (Q.info.isCordova) {
		Q.addEventListener(document, ['resign', 'pause'], _disconnectSockets);
		Q.addEventListener(document, 'resume', function () {
			_connectSockets(true);
		});
	}

	//add private|public toggle to dialog for changing email/mobile
	Q.Users.setIdentifier.options.onActivate = function (options) {
		var userId = Q.Users.loggedInUserId();
		if (!userId) {
			return;
		}
		$('<button class="Q_button Users_setIdentifier_privacy_btn"/>')
			.on(Q.Pointer.fastclick, function () {
				var m = {
					email: 'emailAddress',
					mobile: 'mobileNumber',
					web3: 'xid/web3'
				};
				var suffix = m[options.identifierType];
				if (!suffix) {
					throw new Q.Error("Users.setIdentifier: Wrong identifierType");
				}
				Q.Dialogs.pop();
				Q.Streams.Dialogs.access(
					Q.Users.loggedInUserId(), 
					'Streams/user/'+suffix
				);
			}).html(Q.text.Users.identifier.types[options.identifierType]
				+ ' ' + Q.text.Streams.identifier.privacySettings
			).appendTo($('#Users_setIdentifier_step1', this));
	}

	/**
	 * Online registered-user invites arrive as Streams/invited messages, not via
	 * an invite link. Fetch the same dialog payload Streams_after_Q_objects would
	 * set, then open the consent dialog (_showInvitedDialog) in place.
	 */
	var _onlineInviteTokensShown = {};
	function _showOnlineInviteDialog(message) {
		var token = message.getInstruction('token');
		if (!token || _onlineInviteTokensShown[token]) {
			return;
		}
		_onlineInviteTokensShown[token] = true;
		Q.req('Streams/invite', ['dialog'], function (err, response) {
			var msg = Q.firstErrorMessage(err, response && response.errors);
			if (msg) {
				_onlineInviteTokensShown[token] = false;
				return console.warn('Streams.invite.dialog:', msg);
			}
			var params = Q.getObject(['slots', 'dialog'], response);
			if (!params) {
				// Already resolved, or server declined to show a dialog
				return;
			}
			Q.setObject('Q.plugins.Streams.invited.dialog', params);
			_prepareInvitedParams(params, function () {
				_showInvitedDialog(params, function (err, accepted) {
					Q.handle(Streams.onInviteResolved, Streams, [!!accepted, params]);
				});
			});
		}, { fields: { token: token } });
	}

	/**
	 * Listen for invite messages (always) and optionally show other notices
	 */
	function _notificationsToNotice () {
		var userId = Q.Users.loggedInUserId();
		if (!userId) {
			return;
		}
		var notificationsAsNotice = Q.getObject("Q.plugins.Streams.notifications.notices");

		Q.Streams.onMessage('', '')
		.set(function (message) {
			var messageType = message.type;

			// skip myself messages
			if (message.byUserId === userId) {
				return;
			}

			// Online invite: open the consent dialog directly (same as following
			// the invite link). Independent of notices config / stream retention.
			if (messageType === "Streams/invited") {
				_showOnlineInviteDialog(message);
				return;
			}

			if (!notificationsAsNotice) {
				return;
			}

			var messageUrl = message.getInstruction('inviteUrl') || message.getInstruction('url');
			var noticeOptions = notificationsAsNotice[messageType];
			var pluginName = messageType.split('/')[0];

			// if this message type absent in config
			if (!noticeOptions) {
				return;
			}

			// skip messages older than 24 hours
			var expired = parseInt(Q.getObject(
				'Q.plugins.Streams.notifications.notices.expired'
			), 10) || 86400;
			var timeDiff = Math.abs(new Date(message.sentTime).getTime() - new Date().getTime())/1000;
			if (timeDiff >= expired) {
				return;
			}

			Q.Text.get(pluginName + '/content', function (err, content) {
				var text = Q.getObject(["notifications", messageType], content);
				if (!text || typeof text !== 'string') {
					return console.warn('Streams.notifications.notices: no text for ' + messageType);
				}

				Streams.showNoticeIfSubscribed({
					publisherId: message.publisherId,
					streamName: message.streamName,
					messageType: message.type,
					evenIfNotSubscribed: noticeOptions.evenIfNotSubscribed,
					callback: function () {
						var stream = this;

						Streams.Avatar.get(message.byUserId, function (err, avatar) {
							var source = (noticeOptions.showSubject !== false ? text : '');
							if (!source) {
								return;
							}
							try {
								var template = Q.Template.compile(source, 'handlebars');
								var html = template({
									app: Q.info.app,
									info: Q.info,
									stream: stream,
									avatar: avatar,
									message: message
								});
								var noticeUrl = messageUrl || stream.url();
								Q.Notices.add(Q.extend({}, noticeOptions, {
									content: html,
									// Q.handle(url) alone would use its AJAX-based
									// SPA transition (Q.loadUrl), which re-requests
									// scripts already on the page under a newer
									// cache-bust query string -- Q.addScript's own
									// dedup check strips the querystring and should
									// skip those, but in practice, navigating from
									// here (outside any Q/columns column) to a
									// stream-type page the current page didn't
									// come from gets that transition stuck partway
									// (confirmed live: Q.Page.beingProcessed never
									// resets, so the click silently does nothing).
									// A real page load sidesteps that path entirely.
									handler: function () {
										Q.handle(noticeUrl, {loadUsingAjax: false});
									}
								}));
							} catch (e) {
								console.warn(e);
							}
						});
					}
				});
			});
		}, 'Streams.notifications.notice');
	}

	// handle updates
	function _updateDisplayName(fields, k) {
		Avatar.get.force(Users.loggedInUser.id, function () {
			var liu = Q.Users.loggedInUser;
			liu.username = this.username;
			liu.displayName = this.displayName();
			liu.icon = this.icon;
		});
	}
	if (Users.loggedInUser) {
		var key = 'Streams.updateDisplayName';
		Q.Streams.Stream.onFieldChanged(
			Users.loggedInUser.id, "Streams/user/firstName", "content"
		).or(Q.Streams.Stream.onFieldChanged(
			Users.loggedInUser.id, "Streams/user/lastName", "content"), key, key
		).or(Q.Streams.Stream.onFieldChanged(
			Users.loggedInUser.id, "Streams/user/username", "content"), key, key
		).debounce(50, false, key).set(_updateDisplayName, 'Streams');
	}

	// handle going online after being offline
	Q.onOnline.set(function () {
		_connectSockets(true);
	}, 'Streams');

	/**
	 * Fill in everything the invited templates need, and render the
	 * explanation into params.explanation. Both entry points (page load, and
	 * after login when the server hands the payload back) need this, and it's
	 * idempotent so calling it twice on the same params object is free.
	 * @param {Object} params Q.plugins.Streams.invited.dialog
	 * @param {Function} [callback] Receives (params)
	 */
	function _prepareInvitedParams(params, callback, force) {
		if (params._prepared && !force) {
			return Q.handle(callback, Streams, [params]);
		}
		var explanationTemplateName = params.explanationTemplateName
			|| 'Streams/templates/invited/explanation';
		Stream.construct(params.stream, function () {
			var accept = params.acceptButton || params.button
				|| Q.getObject('Q.text.Streams.invite.complete.accept')
				|| Q.getObject('Q.text.Users.login.registerButton');
			Q.extend(params, {
				stream: this,
				communityId: params.communityId || Q.Users.communityId,
				communityName: params.communityName || Q.Users.communityName,
				acceptButton: accept,
				button: accept, // for any app template still using {{button}}
				declineButton: params.declineButton
					|| Q.getObject('Q.text.Streams.invite.complete.decline'),
				prompt: (params.prompt !== undefined)
					? params.prompt
					: Q.getObject('Q.text.Streams.invite.complete.prompt')
			});
			// Don't mutate the Stream: it's the cached, retained instance and
			// icon sizes get appended per-use elsewhere on the page.
			var url = this.fields.icon;
			params.streamIcon = /\.\w{3,4}$/.test(url)
				? url.substring(0, url.lastIndexOf('/'))
				: url;
			Q.Template.render(explanationTemplateName, params, function (err, html) {
				params.explanation = html;
				params._prepared = true;
				Q.handle(callback, Streams, [params]);
			});
		}, true);
	}

	/**
	 * Show the "you were invited" dialog. Submitting the form accepts the
	 * invite, via the Q.Streams.acceptInvite hidden field the template carries.
	 *
	 * Someone with no name yet is brand new and is forced through — registering
	 * is the consent. Someone who already has a name has an account, so they can
	 * close it instead, which leaves the invite pending exactly as declining
	 * would (nothing persists a decline).
	 *
	 * @param {Object} params Prepared by _prepareInvitedParams
	 * @param {Function} [callback] Receives (err, accepted). Fires once, from
	 *   either the accept path or onClose, so callers can resume a login flow.
	 */
	function _showInvitedDialog(params, callback) {
		var templateName = params.templateName || 'Streams/templates/invited/complete';
		Q.Template.render(templateName, params, function (err, html) {
			if (err) {
				return Q.handle(callback, Streams, [err, null]);
			}
			var dialog = $(html);
			var interval;
			var accepted = false;
			Q.Dialogs.push({
				emoji: params.emoji || '💌',
				title: params.title || Q.text.Streams.invite.dialog.YouWereInvited,
				dialog: dialog,
				className: 'Streams_completeInvited_dialog',
				mask: true,
				noClose: !!params.nameIsMissing,
				closeOnEsc: !params.nameIsMissing,
				beforeClose: function () {
					if (interval) {
						clearInterval(interval);
					}
				},
				onClose: function () {
					if (!accepted) {
						// left pending — same outcome as declining
						Q.handle(callback, Streams, [null, false]);
					}
				},
				onActivate: {'Streams.completeInvited': function _Streams_completeInvited() {
					Streams.onInvitedDialog.handle.call(Streams, [dialog]);

					// closing is how you decline; a template may offer a button
					// for it, which must be type="button" so it doesn't submit
					dialog.find('.Streams_invited_decline')
						.on(Q.Pointer.fastclick, function () {
							// declining is durable, not just a dialog close:
							// Streams_before_Q_objects_handle_inviteResponse
							// sees the special field at Q/objects time
							Q.req('Streams/basic', ['data'], function () {
								accepted = false;
								dialog.data('Q/dialog').close();
							}, {
								method: 'post',
								quietly: true,
								fields: {
									// send the token like the accept form does:
									// the session copy isn't readable yet on the
									// request that carries the click
									token: params.token,
									// and the one-time consent value, without
									// which the server ignores this
									'Q.Streams.inviteConsent': params.consent,
									'Q.Streams.declineInvite': 1,
									'Q.method': 'get'
								}
							});
							return false;
						});

					if (params.nameIsMissing) {
						var l = Q.text.Users.login;
						dialog.find('#Streams_login_fullname')
							.attr('maxlength', l.maxlengths.fullName)
							.attr('placeholder', l.placeholders.fullName)
							.plugin('Q/placeholders');
						if (!Q.info.isTouchscreen) {
							var $input = dialog.find('#Streams_login_fullname');
							$input.plugin('Q/clickfocus');
							interval = setInterval(function () {
								if ($input.val() || $input[0] === document.activeElement) {
									return clearInterval(interval);
								}
								$input.plugin('Q/clickfocus');
							}, 100);
						}
					}

					var $complete_form = dialog.find('form')
						.plugin('Q/validator')
						.submit(function (e) {
							e.preventDefault();
							var baseUrl = Q.baseUrl({
								publisherId: Q.plugins.Users.loggedInUser.id,
								streamName: "Streams/user/firstName"
							});
							var url = $(this).attr('action') + '?' + $(this).serialize();
							Q.req(url, ['data'], function _Streams_basic(err, data) {
								var msg = Q.firstErrorMessage(err, data);
								if (data && data.errors) {
									$complete_form.plugin('validator', 'invalidate',
										Q.ajaxErrors(data.errors, ['fullName'])
									);
									dialog.find('#Streams_login_fullname')
										.plugin('Q/clickfocus');
									return;
								} else if (msg) {
									return alert(msg);
								}
								$complete_form.plugin('Q/validator', 'reset');
								accepted = true;
								dialog.data('Q/dialog').close();
								_inviteComplete();
								// onInviteResolved is fired by whoever passed the
								// callback -- firing it here too made it run twice
								// on accept, so onboarding was pushed twice.
								Q.handle(callback, Streams, [null, true]);
							}, {method: "post", quietly: true, baseUrl: baseUrl});
						}).on('submit keydown', Q.debounce(function (e) {
							if (e.type === 'keydown'
								&& (e.keyCode || e.which) !== 13) {
								return;
							}
							var val = dialog.find('#Streams_login_fullname').val();
							Streams.onInvitedUserAction.handle.call(
								Streams, [val, dialog]
							);
						}, 0));
				}}
			});
		});
	}

	/**
	 * Refresh the name streams and announce that the invite flow finished.
	 * Guarded so onboarding isn't kicked off twice in one page lifetime; on a
	 * fresh page load firing again is fine, since onboarding steps skip
	 * whatever is already done.
	 */
	function _inviteComplete() {
		var o = {
			evenIfNotRetained: true,
			unlessSocket: true
		};
		var p = new Q.Pipe(['first', 'last'], function (params) {
			if (Streams.onInviteComplete.occurred) {
				return;
			}
			Q.handle(Streams.onInviteComplete, Streams, [
				params.first[0], params.last[0]
			]);
		});
		Stream.refresh(Users.loggedInUser.id,
			'Streams/user/firstName', p.fill('first'), o
		);
		Stream.refresh(Users.loggedInUser.id,
			'Streams/user/lastName', p.fill('last'), o
		);
	}

	/**
	 * Page-load entry point. Only fires when the server put a payload in
	 * script data, which it does for an invite followed in this session that
	 * still needs explicit consent.
	 */
	function _Streams_onInvited() {
		var params = Q.getObject("Q.plugins.Streams.invited.dialog");
		if (!params || _Streams_onInvited.showed) {
			return;
		}
		_Streams_onInvited.showed = true;
		var delay = params.delay || 2000;
		var mask = Q.Masks.show('Streams.onInvited', {
			fadeIn: 0
		});
		var t;
		var flowed = false;
		$(mask.element).on('click', function () {
			t && clearTimeout(t);
			_showWelcomeFlow();
		});
		Q.onReady.addOnce(function () {
			// don't use "load" event because it might not fire on the page
			// if some image is broken for example
			t = setTimeout(_showWelcomeFlow, delay);
		});
		function _showWelcomeFlow() {
			if (flowed) {
				return;
			}
			flowed = true;
			Q.Masks.hide('Streams.onInvited');
			_prepareInvitedParams(params, function () {
				if (Q.Users.loggedInUserId()) {
					// already logged in, so nothing will call setLoggedInUser
					// and this is the only chance to ask
					// commented-out for now, because invite may already have been accepted
					_showInvitedDialog(params, function (err, accepted) {
						Q.handle(Streams.onInviteResolved, Streams, [!!accepted, params]);
					});
				} else {
					// after they log in or register, the server decides whether
					// consent is still needed and sets the script data again.
					// The Users.onLogin handler registered in Q.onInit picks
					// that up -- nothing did, before.
					Q.Users.login({
						noClose: !!params.nameIsMissing,
						explanation: params.explanation,
						wasInvited: true
					});
				}
			});
		}
	}

	// set up invite complete dialog
	Q.Page.onLoad('').add(_Streams_onInvited, "Streams.invited");

	Q.Socket.onEvent('Streams/debug').set(function _Streams_debug_handler (msg) {
		console.log('DEBUG:', msg);
	}, 'Streams');

	// if stream was edited or removed - invalidate cache
	Q.Socket.onEvent('Streams/remove').set(function _Streams_remove_handler (stream) {
		Streams.get.cache.each([msg.publisherId, msg.streamName],
			function (k, v) {
				this.remove(k);
				priv.updateAvatarCache(v.subject);
			});
	}, 'Streams');

	Q.Socket.onEvent('Streams/join').set(function _Streams_join_handler (p) {
		// 'join' event contains new participant.
		console.log('Q.Socket.onEvent("Streams/join")', p);
		Participant.get.cache.set(
			[p.publisherId, p.streamName, p.userId],
			0, p, [null, p]
		);
	}, 'Streams');

	Q.Socket.onEvent('Streams/leave').set(function (p) {
		// 'leave' event contains removed participant.
		console.log('Q.Socket.onEvent("Streams/leave")', p);
		Participant.get.cache.set(
			[p.publisherId, p.streamName, p.userId],
			0, p, [null, p]
		);
	});
	
	Q.Socket.onEvent('Streams/ephemeral').set(function (ephemeral, extras) {
		var event = Q.getObject([extras.streamType, ephemeral.type], priv._ephemeralHandlers);
		var params = [ephemeral, extras];
		Q.handle(event, Streams, params);
		Q.each([extras.publisherId, ''], function (i, publisherId) {
			Q.each([extras.streamName, ''], function (ordinal, streamName) {
				Q.handle(
					Q.getObject([publisherId, streamName, ordinal], priv._streamEphemeralHandlers),
					Streams,
					params
				);
				Q.handle(
					Q.getObject([publisherId, streamName, ephemeral.type], priv._streamEphemeralHandlers),
					Streams,
					params
				);
				Q.handle(
					Q.getObject([publisherId, streamName, ''], priv._streamEphemeralHandlers),
					Streams,
					params
				);
			});
		});
	});

	Q.Socket.onEvent('Streams/post')
	.set(function _Streams_post_handler (msg, extras) {
		if (!msg) {
			throw new Q.Error("Q.Socket.onEvent('Streams/post') msg is empty");
		}

		var ptn = Streams.key(msg.publisherId, msg.streamName);
		// Skip only if this ordinal was already processed through _message(),
		// not merely because stream.messageCount was updated in cache
		// (e.g. by Message.get before _simulatePosting replays the message).
		if ((Message.latest[ptn] || 0) >= parseInt(msg.ordinal)) {
			return;
		}
		// Wait until the previous message has been processed, then process this one.
		// Will return immediately if the previous ordinal is already in Message.latest.
		var ret = Message.wait(msg.publisherId, msg.streamName, msg.ordinal-1, _message, {
			checkMessageCache: true
		});
		if (ret == null) {
			// No retained stream or nothing processed yet — process directly.
			_message();
		}
		function _message() {
			if ((Message.latest[ptn] || 0) >= parseInt(msg.ordinal)) {
				return; // it was already processed
			}

			// TODO: if a message was simulated with this ordinal, and this message
			// was expected (e.g. it returns the same id that the simulated message had)
			// then you can skip processing this message.
			
			// Otherwise, we have a new message posted - update cache
			console.log('Q.Socket.onEvent("Streams/post")', msg);
			var message = (msg instanceof Message)
				? msg
				: Message.construct(msg, true);

			// update fields.messageCount of cached stream across caches
			Streams.get.cache.each([msg.publisherId, msg.streamName], function (k, cached) {
				if (!cached) {
					return;
				}

				Q.setObject("subject.fields.messageCount", parseInt(msg.ordinal), cached);
				Streams.get.cache.set([msg.publisherId, msg.streamName], cached.cbpos, cached.subject, cached.params);
			});

			var usingCached = Q.getter.usingCached;

			// update the Streams.Message.Total.get.cache first
			_updateMessageTotalsCache(msg);
			// now update the message cache
			_updateMessageCache(msg);

			var latest = MTotal.latest(msg.publisherId, msg.streamName, msg.type);
			var params = [message, extras, latest];

			// Handlers for below events might call message.seen() to update latest messageTotals.
			// Otherwise, if no one updated them, synchronously, fire an event.
			var unseen = MTotal.unseen(msg.publisherId, msg.streamName, msg.type);
			if (unseen) {
				setTimeout(function () {
					params.push(unseen);
					Q.handle(Streams.onMessageUnseen, Streams, params);
				}, 0);
			}

			var instructions = msg.instructions && JSON.parse(msg.instructions);
			var updatedParticipants = true;
			var prevState;
			switch (msg.type) {
				case 'Streams/joined':
					prevState = message.getInstruction('prevState');
					_updateParticipantCache(msg, 'participating', prevState, usingCached);
					break;
				case 'Streams/left':
					prevState = message.getInstruction('prevState');
					_updateParticipantCache(msg, 'left', prevState, usingCached);
					break;
				case 'Streams/changed':
					if (Q.isEmpty(instructions.changes)) {
						break;
					}
					var doRefresh = false;
					for (var f in instructions.changes) {
						if (instructions.changes[f] == null) {
							// One of the extended fields has changed, but we don't
							// know the new value.
							doRefresh = true;
							break;
						}
					}
					if (doRefresh) {
						// Refresh the stream, this will trigger Stream.update on success
						Stream.refresh(msg.publisherId, msg.streamName, null, {
							evenIfNotRetained: true
						});
					} else {
						_update(msg.publisherId, msg.streamName, instructions.changes, null);
					}
					break;
				case 'Streams/progress':
					_update(msg.publisherId, msg.streamName, instructions, null);
					break;
				case 'Streams/relatedFrom':
					_updateRelatedCache(msg, instructions);
					_updateRelatedTotalsCache(msg, instructions, 'From', 1);
					_relationHandlers(priv._streamRelatedFromHandlers, msg, instructions);
					break;
				case 'Streams/relatedTo':
					_updateRelatedCache(msg, instructions);
					_updateRelatedTotalsCache(msg, instructions, 'To', 1);
					_relationHandlers(priv._streamRelatedToHandlers, msg, instructions);
					break;
				case 'Streams/unrelatedFrom':
					_updateRelatedCache(msg, instructions);
					_updateRelatedTotalsCache(msg, instructions, 'From', -1);
					_relationHandlers(priv._streamUnrelatedFromHandlers, msg, instructions);
					break;
				case 'Streams/unrelatedTo':
					_updateRelatedCache(msg, instructions);
					_updateRelatedTotalsCache(msg, instructions, 'To', -1);
					_relationHandlers(priv._streamUnrelatedToHandlers, msg, instructions);
					break;
				case 'Streams/updatedRelateFrom':
					_updateRelatedCache(msg, instructions);
					_relationHandlers(priv._streamUpdatedRelateFromHandlers, msg, instructions);
					break;
				case 'Streams/updatedRelateTo':
					_updateRelatedCache(msg, instructions);
					_relationHandlers(priv._streamUpdatedRelateToHandlers, msg, instructions);
					break;
				case 'Streams/closed':
					_update(msg.publisherId, msg.streamName, instructions, null);
					var Qh = Q.handle;
					var Qgo = Q.getObject;
					Qh(Qgo([msg.publisherId, msg.streamName], priv._streamClosedHandlers), [instructions]);
					Qh(Qgo([msg.publisherId, ''], priv._streamClosedHandlers), [instructions]);
					Qh(Qgo(['', msg.streamName], priv._streamClosedHandlers), [instructions]);
					Qh(Qgo(['', ''], priv._streamClosedHandlers), [instructions]);
					break;
				default:
					break;
			}

			var streamType = Q.getObject("streamType", extras);
			if (streamType) {
				_handlers(streamType, msg, params);
				_markMessageProcessed();
			} else {
				Q.Streams.get(msg.publisherId, msg.streamName, function (err) {
					if (err) {
						return;
					}

					_handlers(this.fields.type, msg, params);
					_markMessageProcessed();
				});
			}

			function _markMessageProcessed() {
				Message.latest[ptn] = parseInt(msg.ordinal);
			}

			if (usingCached && priv._messageShouldRefreshStream[msg.type]) {
				_debouncedRefresh(
					msg.publisherId,
					msg.streamName,
					null,
					{evenIfNotRetained: true}
				);
			}

			function _relationHandlers(handlers, msg, instructions) {
				Q.each([msg.publisherId, ''], function (i, publisherId) {
					Q.each([msg.streamName, ''], function (j, streamName) {
						if (handlers[publisherId] && handlers[publisherId][streamName]) {
							Q.handle(
								handlers[publisherId][streamName],
								Streams,
								[msg, instructions]
							);
						}
					});
				});
			}

			function _update(publisherId, streamName, fields, onlyChangedFields) {
				var ps = Streams.key(publisherId, streamName);
				var retained = priv._retainedStreams[ps];
				var cached = Q.Streams.get.cache.get([publisherId, streamName]);
				var stream = retained || (cached && cached.subject);
				if (stream) {
					Stream.update(stream, fields, onlyChangedFields);
					return;
				}
				Q.Streams.get(publisherId, streamName, function (err) {
					var fem = Q.firstErrorMessage(err);
					if (fem) {
						throw new Q.Exception("Streams.update: " + fem);
					}
					stream = priv._retainedStreams[ps] || this;
					Stream.update(stream, fields, onlyChangedFields);
				});
			}
		}
	}, 'Streams');

	function _messageTypePrefixes(type) {
		var parts = type.split('/');
		var prefixes = [];
		for (var i = parts.length; i > 0; --i) {
			prefixes.push(parts.slice(0, i).join('/') + '/');
		}
		return prefixes;
	}
	
	function _handlers(streamType, msg, params) {
		var prefixes = _messageTypePrefixes(msg.type);
		var ps = Streams.key(msg.publisherId, msg.streamName);
		var cached = Q.Streams.get.cache.get([msg.publisherId, msg.streamName]);
		var stream = priv._retainedStreams[ps] || (cached && cached.subject);
		var ctx = stream || Streams;
		Q.handle(Q.getObject(['', ''], priv._messageHandlers), ctx, params);
		Q.handle(Q.getObject([streamType, msg.type], priv._messageHandlers), ctx, params);
		Q.handle(Q.getObject(['', msg.type], priv._messageHandlers), ctx, params);
		Q.handle(Q.getObject([streamType, ''], priv._messageHandlers), ctx, params);
		Q.each(prefixes, function (i, prefix) {
			Q.handle(Q.getObject([streamType, prefix], priv._messageHandlers), ctx, params);
			Q.handle(Q.getObject(['', prefix], priv._messageHandlers), ctx, params);
		});
		Q.each([msg.publisherId, ''], function (i, publisherId) {
			Q.each([msg.streamName, ''], function (ordinal, streamName) {
				Q.handle(
					Q.getObject([publisherId, streamName, ordinal], priv._streamMessageHandlers),
					ctx,
					params
				);
				Q.handle(
					Q.getObject([publisherId, streamName, msg.type], priv._streamMessageHandlers),
					ctx,
					params
				);
				Q.handle(
					Q.getObject([publisherId, streamName, ''], priv._streamMessageHandlers),
					ctx,
					params
				);
				Q.each(prefixes, function (i, prefix) {
					Q.handle(
						Q.getObject([publisherId, streamName, prefix], priv._streamMessageHandlers),
						ctx,
						params
					);
				});
			});
		});
	}

	_preloaded();
	Q.request.options.onResponse.add(_preloaded, 'Streams.preloaded');

	Q.addEventListener(window, Streams.refresh.options.duringEvents, Streams.refresh);
	_scheduleUpdate();

	Q.Text.get('Streams/content', function (err, text) {
		var msg = Q.firstErrorMessage(err);
		if (msg) {
			return console.warn(msg);
		}

		Q.Template.set('Streams/followup/mobile/alert', Q.getObject(["followup", "mobile", "alert"], text));
		Q.Template.set('Streams/followup/mobile/confirm', Q.getObject(["followup", "mobile", "confirm"], text));
		Q.Template.set('Streams/followup/mobile', Q.getObject(["followup", "mobile", "check"], text));
		Q.Template.set('Streams/followup/email/alert', Q.getObject(["followup", "email", "alert"], text));
		Q.Template.set('Streams/followup/email/confirm', Q.getObject(["followup", "email", "confirm"], text));
		Q.Template.set('Streams/followup/email/subject', Q.getObject(["followup", "email", "subject"], text));
		Q.Template.set('Streams/followup/email/body', Q.getObject(["followup", "email", "body"], text));
	});
}, 'Streams');

function _qEmit(event, data) {
	var qs = Q.Socket.get('/Q', '');
	if (qs) { qs.socket.emit(event, data); }
}

/**
 * Browser-side transcript session.
 * @class Q.Streams.Transcript
 */
Streams.Transcript = {
    sendInterval: 10_000,
    latestFinalAt: null,
    finalTranscript: '',
    buffer: [],

	/**
	 * Fires for every final utterance, just before it is sent, with the
	 * mutable context object and the raw chunk. Plugins add properties to
	 * the context here — Media attaches slideIndex and the PDF page delta.
	 * @event onContext
	 */
	onContext: new Q.Event(),

	_active: false,

	/**
	 * Begin a session: announce it to the server and start forwarding final
	 * results. Call inside a user gesture on iOS Safari (recognition start
	 * is gesture-bound; this only wires the result handler and the socket).
	 * @method start
	 * @param {Object} options { publisherId, streamName, role, lang, modes }
	 */
	start: function (options) {
		if (this._active) {
            if(options.restart) {
                this.stop();
            } else {
                return; 
            }
        }
        this.buffer = [];
		this._active = true;
		var o = options || {};

		var payload = {
			lang:         o.lang || 'en-US',
			sampleRate:   o.sampleRate || 16000,
			publisherId:  o.publisherId,
			streamName:   o.streamName,
			role:         o.role || 'participant',
			modes:        o.modes || {},
			sessionToken: o.sessionToken || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
		};
		// Forward optional session fields when the caller supplies them (the
		// control page passes mode/isOwnLivestream/tool* that Session.create reads).
		['mode', 'isOwnLivestream', 'toolStreamName', 'toolPublisherId'].forEach(function (k) {
			if (o[k] !== undefined) { payload[k] = o[k]; }
		});
		_qEmit('Streams/transcript/session/start', payload);

		var self = this;
		Q.Speech.Recognition.onResult.set(function (e) {
            self.procesTranscript(e);
			//self.send(chunk);
        }, 'Streams.Transcript');
    },

    updateBuffer: function (item, maxLength = 20) {
        this.buffer.push(item);

        /* if (this.buffer.length > maxLength) {
            this.buffer.splice(0, this.buffer.length - maxLength);
        } */
    },

    procesTranscript: function (event) {
        var self = this;
        let interimTranscript = '';
        let finalTranscript = null;
        let confidence = null;

        if (self.latestFinalAt == null) {
            self.latestFinalAt = Date.now();
        }

        for (var i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
                if (event.results[i][0].transcript.trim() != '') finalTranscript = event.results[i][0].transcript;
            } else {
                if (event.results[i][0].transcript.trim() != '') interimTranscript = event.results[i][0].transcript;
            }
            confidence = event.results[i][0].confidence;
            
        }

        let isFinal = finalTranscript != null;
        let prevFinalAt = self.latestFinalAt;
        if (isFinal) self.latestFinalAt = Date.now();
        let chunkToSend = finalTranscript || interimTranscript;
        if (!chunkToSend || chunkToSend.trim() == '') return;

        let lastBufferChunk = self.buffer[self.buffer.length - 1];
        let chunkData = {
            isFinal: isFinal,
            transcript: finalTranscript || interimTranscript,
            confidence: confidence,
            latestFinalAt: prevFinalAt,
            timestamp: Date.now(),
            eventTime: event.timeStamp
        };

        //self.updateBuffer(chunkData);

        self.send(chunkData);
    },

	/**
	 * Build the context for one final utterance, let plugins enrich it, and
	 * send it. Returns the context that was sent.
	 * @method send
	 * @param {Object} chunk { transcript, isFinal, confidence }
	 * @return {Object}
	 */
	send: function (chunk) {
        var self = this;
        self.lastSentAt = Date.now();
		var context = {
			transcript: chunk.transcript,
			isFinal:    chunk.isFinal,
			confidence: chunk.confidence,
			latestFinalAt: chunk.latestFinalAt,
			speaker:    Q.Users.loggedInUserId()
		};
		this.onContext.handle(context, chunk);
		_qEmit('Streams/utterance', context);
		return context;
    },
    downloadJson: function (data, filename = "data.json") {
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: "application/json" });

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = filename;
        a.click();

        URL.revokeObjectURL(url);
    },


	/**
	 * Toggle modes on the live session (composition / navigation / transcription).
	 * @method setModes
	 */
	setModes: function (modes) {
		if (!this._active) { return; }
		_qEmit('Streams/transcript/session/modes', modes || {});
	},

	/**
	 * End the session and stop forwarding results.
	 * @method stop
	 */
	stop: function () {
		if (!this._active) { return; }
		this._active = false;
        //this.downloadJson(this.buffer);
		_qEmit('Streams/transcript/session/stop');
		Q.Speech.Recognition.onResult.remove('Streams.Transcript');
	}
};

Q.Tool.beforeRemove("").set(function (tool) {
	Streams.release(this);
}, 'Streams');

Q.Page.beforeUnload("").set(function () {
	Streams.release(true);
}, 'Stream');

function _preloaded(elem) {
	// Every time we get an HTTP response to a request,
	// check if any streams have been marked public
	if (Streams._public) {
		Streams.arePublic(Streams._public);
	}
	Streams._public = null;
	// now process any preloaded streams and avatars data we find
	var pns = Object.keys(Stream._preloaded || {});
	var p = Stream._preloaded;
	if (pns.length == 0) {
		return Q.handle(Streams.onPreloaded, Streams, [p]);
	}
	var pipe = new Q.Pipe(pns, 1, function () {
		Q.handle(Streams.onPreloaded, Streams, [p]);
	});
	Q.each(Stream._preloaded, function (pn, fields) {
		Stream.construct(fields, {}, pipe.fill(pn), true);
	});
	Stream._preloaded = null;
	Q.each(Avatar._preloaded, function (i, fields) {
		var avatar = new Avatar(fields);
		Avatar.get.cache.set([fields.publisherId], 0, avatar, [null, avatar]);
	});
	Avatar._preloaded = null;
}

function _updateMessageCache(msg) {
	if ((Streams.cache.where === 'local'
	|| Streams.cache.where === 'session')
	&& Q.Frames && !Q.Frames.isMain()) {
		return false; // do nothing, this isn't the main frame
	}
	Streams.get.cache.each([msg.publisherId, msg.streamName],
		function (k, v) {
			var stream = (v && !v.params[0]) ? v.subject : null;
			if (!stream) {
				return;
			}
			var args = JSON.parse(k), extra = args[2];
			if (extra && extra.messages) {
				this.remove(k);
			}
		}
	);
	Message.get.cache.each([msg.publisherId, msg.streamName],
		function (k, v) {
			var args = JSON.parse(k), ordinal = args[2];
			if (ordinal && ordinal.max && ordinal.max < 0) {
				this.remove(k);
			}
		}
	);
}

function _updateRelatedTotalsCache(msg, instructions, which, change) {
	if (Streams.cache.where === 'local' && Q.Frames && !Q.Frames.isMain()) {
		return false; // do nothing, this isn't the main frame
	}
	Streams.get.cache.each([msg.publisherId, msg.streamName],
		function (k, v) {
			var stream = (v && !v.params[0]) ? v.subject : null;
			if (!stream) {
				return;
			}
			var f = 'related' + which + 'Totals';
			if (stream[f] && stream[f][instructions.type]) {
				stream[f][instructions.type] += change;
			}
		}
	);
}

function _updateMessageTotalsCache(msg) {
	if (Streams.cache.where === 'local' && Q.Frames && !Q.Frames.isMain()) {
		return false; // do nothing, this isn't the main frame
	}
	Streams.get.cache.each([msg.publisherId, msg.streamName],
		function (k, v) {
			var stream = (v && !v.params[0]) ? v.subject : null;
			if (!stream) {
				return;
			}
			if (stream.messageTotals && stream.messageTotals[msg.type]) {
				++stream.messageTotals[msg.type];
			}
		}
	);
	MTotal.get.cache.each([msg.publisherId, msg.streamName, msg.type],
		function (k, v) {
			var args = JSON.parse(k);
			var result = v.params[1];
			if (Q.isInteger(result)) {
				++v.params[1];
			} else if (Q.isPlainObject[result] && (type in result)) {
				++result[type];
			}
		}, {
			throwIfNoIndex: false
		}
	);
}

function _updateParticipantCache(msg, newState, prevState, usingCached) {
	Participant.get.cache.removeEach([msg.publisherId, msg.streamName]);
	if (!usingCached) {
		return;
	}
	var sawStreams = [];
	Streams.get.cache.each([msg.publisherId, msg.streamName],
		function (k, v) {
			var stream = (v && !v.params[0]) ? v.subject : null;
			if (!stream) {
				return;
			}
			var args = JSON.parse(k);
			var extra = args[2];
			if (extra && extra.participants) {
				this.remove(k);
			}
			if (sawStreams.indexOf(stream) >= 0) {
				return;
			}
			sawStreams.push(stream);
			if (prevState) {
				--stream.fields[prevState+'Count'];
			}
			++stream.fields[newState+'Count'];
		});
}

function _updateRelatedCache(msg, instructions) {
	Streams.related.cache.removeEach([msg.publisherId, msg.streamName]);
	if (instructions.toPublisherId) {
		Streams.related.cache.removeEach(
			[instructions.toPublisherId, instructions.toStreamName]
		);
		Streams.Stream.refresh(
			instructions.toPublisherId, instructions.toStreamName,
			null, { messages: true, unlessSocket: true, evenIfNotRetained: true }
		);
	} else if (instructions.fromPublisherId) {
		Streams.related.cache.removeEach(
			[instructions.fromPublisherId, instructions.fromStreamName]
		);
		Streams.Stream.refresh(
			instructions.fromPublisherId, instructions.fromStreamName,
			null, { messages: true, unlessSocket: true, evenIfNotRetained: true }
		);
	}
}

function _clearCaches() {
	// Clear caches so permissions can be recalculated as various objects are fetched
	Streams.get.cache && Streams.get.cache.clear();
	Streams.related.cache && Streams.related.cache.clear();
	Message.get.cache && Message.get.cache.clear();
	Participant.get.cache && Participant.get.cache.clear();
	Avatar.get.cache && Avatar.get.cache.clear();
	MTotal.seen.cache && MTotal.seen.cache.clear();
	priv._retainedByKey = {};
	priv._retainedByStream = {};
	priv._retainedStreams = {};
	priv._retainedNodes = {};
	priv._connectedNodes = {};
}

function _scheduleUpdate() {
	var ms = 1000;
	if (_scheduleUpdate.timeout) {
		clearTimeout(_scheduleUpdate.timeout);
	}
	_scheduleUpdate.timeout = setTimeout(function () {
		var now = Date.now();
		if (_scheduleUpdate.lastTime !== undefined
			&& now - _scheduleUpdate.lastTime - ms > _scheduleUpdate.delay) {
			// The timer was delayed for too long. Something might have changed.
			// Streams.refresh.options.minSeconds should prevent the update
			// from happening too frequently
			if (Streams.refresh.options.preventAutomatic) {
				return;
			} else {
				_debouncedRefresh();
			}
		}
		_scheduleUpdate.lastTime = now;
		setTimeout(_scheduleUpdate, ms);
	}, ms);
}



_scheduleUpdate.delay = 5000;

Q.Streams.cache = Q.Streams.cache || {};

// define methods for Streams to replace method stubs
Q.Method.define(
	Streams, 
	'{{Streams}}/js/methods/Streams', 
	function() {
		return [priv, Streams, Stream];
	}
);
    
})(Q, Q.jQuery);
