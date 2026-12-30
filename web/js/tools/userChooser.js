(function (Q, $) {

/**
 * Streams Tools
 * @module Streams-tools
 * @main
 */

/**
 * Interface for selecting an app user
 * @class Streams userChooser
 * @constructor
 * @param {Object} [options] this object contains function parameters
 *   @param {Q.Event} [options.onChoose] is triggered with (userId, avatar)
 *       parameters when a user is chosen
 *   @param {Boolean} [options.interests=true] Show each person's interests next to
 *       their name, highlighting the ones you share
 *   @param {Object} [options.details] Extra options for what the server adds to
 *       results. With the Places plugin, {flags: false} hides country flags, and
 *       {flags: true} asks for them if Places/userChooser/allowFlags is set.
 *   @param {Object} [options.showResultsAnyway] Show the results even if the tool itself is hidden,
 *       this is useful if some external code is driving this tool
 *   @param {Object} [options.initialList] information for showing a list when focus is placed in textbox
 *   @param {Boolean} [options.initialList.hide] set to true to not use the initialList
 *   @param {String} [options.initialList.key=""] the key under which to store this list, by default it's ""
 *   @param {Number} [options.initialList.limit=10] how many recent users show when the focus is placed in the textbox
 *   @param {String} [options.placeholder] Any placeholder text
 *   @param {Number} [options.delay=500] how long to delay before sending a request
 *    to allow more characters to be entered
 *   @param {bool} [options.communitiesOnly=false] If true, search communities instead of regular users
 *   @param {Boolean} [options.public=true] Set to false to only search private names, not publicly accessible ones
 *   @param {string} [options.platform] You can pass the name of platform, such as "web3", to skip users who don't have an xid on this platform
 *   @param {Object} [options.exclude] hash of {userId: true},
 *    where userId are the ids of the users to exclude from the results.
 *    Defaults to id of logged-in user, if logged in.
 *   @param {Object} [options.resultsHeight="auto"] Height of results layer. Sometimes need to set height to make this
 *   layer scrollable, because results go beyond screen.
 *   @param {string} [options.position=bottom] Vertical position of results related to input. Can be 'top', 'bottom'
 */
Q.Tool.define("Streams/userChooser", function(o) {
    Q.Streams.cache.userChooser = Q.Streams.cache.userChooser || {};

	var tool = this;
	var state = this.state;

	tool.onChoose = o.onChoose;
	tool.delay = o.delay;
	tool.exclude = o.exclude;
	tool.lastChooseTime = 0;

	var $te = $(this.element);
	this.$input = $('input', $te);
	if (!this.$input.length) {
		this.$input = $('<input />', {
			"class": "text Streams_userChooser_input",
			placeholder: state.placeholder,
			autocomplete: 'off'
		}).appendTo($te);
	}
	var offset = this.$input && this.$input.offset();
	if (!offset) {
		return; // some error
	}
	tool.focusedResults = false;
	tool.$results = $('<div style="text-align: left;" class="Streams_userChooser_results" />').css({
		display: 'none',
		position: 'absolute',
		left: offset.left + 'px',
		top: offset.top + tool.$input.outerHeight() + 'px',
		width: tool.$input.outerWidth(),
		'z-index': Q.zIndexTopmost() + 1,
		height: state.resultsHeight,
		'tab-index': 9000
	}).on(Q.Pointer.start.eventName + ' focusin', function () {
		tool.focusedResults = true;
		tool.start();
	}).appendTo('body');

	tool.Q.onStateChanged('resultsHeight').set(function () {
		tool.$results.css("height", state.resultsHeight);
	}, tool);
	
	var lastQuery = null;
	
	tool.start();

	var _byPrefix = Q.debounce(function (onResponse, options) {
		tool.$input.css({
			'background-image': 'url(' +Q.url('/{{Q}}/img/throbbers/loading.gif') + ')',
			'background-repeat': 'no-repeat'
		});
		_withRecent(options, onResponse);
	}, 500);

	function _recentKey () {
		return Q.Streams.userChooser.lsKey + "\t" + state.initialList.key;
	}

	function _recentUserIds () {
		var userIds = [];
		try {
			userIds = JSON.parse(localStorage.getItem(_recentKey())) || [];
		} catch (e) {}
		return userIds.filter(function (userId, i) {
			return userIds.indexOf(userId) === i;
		}).slice(0, (state.initialList && state.initialList.limit) || 0);
	}

	// same rules as the server: one word starts any name, two words start two
	function _matches (avatar, query) {
		var words = query.split(/\s+/);
		var names = ['firstName', 'lastName', 'username'].map(function (field) {
			return String(avatar[field] || '').toLowerCase();
		});
		var starts = function (i, word) {
			return names[i].indexOf(word) === 0;
		};
		if (words.length < 2) {
			return starts(0, words[0]) || starts(1, words[0]) || starts(2, words[0]);
		}
		return (starts(0, words[0]) && (starts(1, words[1]) || starts(2, words[1])))
			|| (starts(2, words[0]) && starts(1, words[1]));
	}

	// Before anything is typed, recently chosen people come first, newest first.
	// Once they type, the server's ranking is kept.
	function _withRecent (options, onResponse) {
		var query = tool.$input.val().toLowerCase();
		var userIds = _recentUserIds();
		Q.Streams.Avatar.get.all(userIds, function (params, subjects) {
			// also ask for details about the people chosen recently
			var withRecent = userIds.length ? Q.extend({}, options, {
				details: Q.extend({}, options.details, {userIds: userIds})
			}) : options;
			Q.Streams.Avatar.byPrefix(query, function (err, avatars, details) {
				if (tool.$input.val().toLowerCase() !== query) {
					return; // they kept typing
				}
				if (!tool.state.showResultsAnyway && !$te.is(':visible')) {
					return false;
				}
				if (err) {
					return onResponse(err);
				}
				var ordered = {};
				userIds.forEach(function (userId) {
					var avatar = avatars[userId] || subjects[userId];
					if (avatar && (!query || avatars[userId]
					|| (!state.platform && _matches(avatar, query)))) {
						ordered[userId] = avatar;
					}
				});
				if (query) {
					// keep the server's order, adding recent people it didn't return
					var ranked = Q.extend({}, avatars);
					for (var userId in ordered) {
						if (!ranked[userId]) {
							ranked[userId] = ordered[userId];
						}
					}
					return onResponse(null, ranked, details);
				}
				onResponse(null, Q.extend(ordered, avatars), details);
			}, withRecent);
		});
	}

	var doQuery = function (event) {

		if (tool.suppressQuery) {
			return;
		}

		var query = tool.$input.val();

		var options = {'public': true};
		var details = Q.extend({}, state.details);
		details.interests = (state.interests !== false);
		options.details = details;
		if (state.communitiesOnly) {
			options.communities = true;
		}
		if (state.platform) {
			options.platform = state.platform;
		}

		if ([38, 40, 13].indexOf(event.keyCode) < 1
		&& !query && Date.now() - tool.lastChooseTime > 1000) {
			_withRecent(options, onResponse);
			lastQuery = query;
		}

		var cur = $('.Q_selected', tool.$results);

		switch (event.keyCode) {
			case 38: // up arrow
				if (event.type !== 'keydown') {
					return;
				}
				var prev = cur.prev();
				if (!prev.length) {
					prev = tool.$results.children().last();
				}
				tool.$results.children().removeClass('Q_selected');
				prev.addClass('Q_selected');
				if (prev[0]) {
					prev[0].scrollIntoView({
						behavior: 'instant',
						block: 'nearest'
					})
				}
				return false;
			case 40: // down arrow
				if (event.type !== 'keydown') {
					return;
				}
				var next = cur.next();
				if (!next.length) {
					next = tool.$results.children().first();
				}
				if (next[0]) {
					next[0].scrollIntoView({
						behavior: 'instant',
						block: 'nearest'
					});
				}
				tool.$results.children().removeClass('Q_selected');
				next.addClass('Q_selected');
				return false;
			case 13: // enter
				if (event.type !== 'keydown') {
					return;
				}
				if (cur) {
					onChoose(cur);
				}
				return false;
			default:
				if (query === lastQuery) {
					return;
				}
				lastQuery = query;
				if (event.type === 'keydown') {
					return;
				}
				var hide = (!state.initialList || state.initialList.hide || !state.initialList.limit);
				if (!query && hide) {
					tool.$results.remove();
					return;
				}
				_byPrefix(onResponse, options);
		}

		function onChoose (cur) {
			var userId = cur.data('userId');
			var avatar = cur.data('avatar');
			tool.state.chosen = {
				userId: userId,
				avatar: avatar
			}
			tool.$input.blur().val('');
			var userIds = _recentUserIds().filter(function (id) {
				return id !== userId;
			});
			userIds.unshift(userId);
			try {
				localStorage.setItem(_recentKey(), JSON.stringify(
					userIds.slice(0, state.initialList.limit)
				));
			} catch (e) {}
			tool.lastChooseTime = Date.now();
			Q.handle(tool.onChoose, this, [userId, avatar]);
			tool.end();
		}

		function onResponse (err, avatars, details) {
			tool.$input.css('background-image', 'none');
			if (err) {
				return; // silently return
			}
			if (Q.isEmpty(avatars)) {
				return tool.$results.remove();
			}
			tool.start();
			tool.$results.empty();
			var show = 0;
			for (var k in avatars) {
				if (k in tool.exclude && tool.exclude[k]) {
					continue;
				}

				if ((state.communitiesOnly && !Q.Users.isCommunityId(k))
				|| (!state.communitiesOnly && Q.Users.isCommunityId(k))) {
					continue;
				}

				var result = $('<a class="Q_selectable" style="display: block;" />').append(
					$('<img style="vertical-align: middle; width: 40px; height: 40px;" />')
					.attr('src', Q.plugins.Users.iconUrl(avatars[k].icon, 40))
				).append(
					$('<span />').html(avatars[k].displayName())
				).on(Q.Pointer.enter, function () {
					$('*', tool.$results).removeClass('Q_selected');
					$(this).addClass('Q_selected');
				}).on(Q.Pointer.leave, function () {
					$('*', tool.$results).removeClass('Q_selected');
					$(this).addClass('Q_selected');
				}).on(Q.Pointer.fastclick, function () {
					onChoose($(this));
				}).data('userId', k)
				.data('avatar', avatars[k])
				.on(Q.Pointer.start.eventName + ' focusin', function () {
					tool.focusedResults = true;
				}).appendTo(tool.$results);
				_addDetails(result, details && details[k]);
				if (!show) {
					result.addClass('Q_selected');
				}
				++show;
			}
			if (show) {
				tool.$results.css({
					left: tool.$input.offset().left + 'px',
					width: tool.$input.outerWidth()
				}).addClass('Q_floatAboveDocument')
				.appendTo('body').show();

				var position = tool.$input.offset().top + tool.$input.outerHeight();
				var height = 300 - tool.$input.outerHeight();
				if (state.position === 'top') {
					tool.$results.css({
						'max-height': height,
						'overflow-y': 'auto',
						'overflow-x': 'hidden',
					});
					tool.$results.css({
						top: tool.$input.offset().top - tool.$results.outerHeight() + 'px',
					});
				} else {
					setTimeout(function () {
						tool.$results.css({
							top: tool.$input.offset().top + tool.$input.outerHeight() + 'px',
						});
					});
				}
			} else {
				tool.$results.remove();
			}
		}
	};

	// a flag after the name, then the pills, on one line
	function _addDetails ($result, details) {
		if (!details) {
			return;
		}
		$result.addClass('Streams_userChooser_detailed');
		if (details.flag) {
			$('<span class="Streams_userChooser_flag" />')
				.text(details.flag)
				.attr('title', details.country || '')
				.appendTo($result);
		}
		if (!Q.isEmpty(details.pills)) {
			var $pills = $('<span class="Streams_userChooser_pills" />').appendTo($result);
			Q.each(details.pills, function (i, pill) {
				$('<span class="Streams_userChooser_pill" />')
					.addClass(pill.mutual ? 'Streams_userChooser_mutual' : '')
					.text(pill.title)
					.attr('title', pill.category ? pill.category + ': ' + pill.title : pill.title)
					.appendTo($pills);
			});
		}
	}

	$(window).on('blur', tool.end.bind(this));

	tool.$input.on('blur', function (event) {
		setTimeout(function () {
			if (!tool.focusedResults) {
				tool.$results.remove();
			} else {
				function _handlePointerEnd() {
					setTimeout(function () {
						tool.$results.remove();
					}, 0);
					$(document).off(Q.Pointer.end, _handlePointerEnd);
				}
				$(document).on(Q.Pointer.end, tool, _handlePointerEnd);
			}
			tool.focusedResults = false;
		}, 10);
	}).on('focus change keyup keydown', doQuery)

},

{
	onChoose: new Q.Event(),
	chosen: {
		userId: null,
		avatar: null
	},
	showResultsAnyway: true,
	delay: 500,
	placeholder: Q.text.Streams.userChooser.Placeholder,
	communitiesOnly: false,
	interests: true,
	details: {},
	resultsHeight: "auto",
	exclude: {},
	initialList: {
		key: "",
		limit: 10
	}
},

{
	start: function () {
		var tool = this;
		clearInterval(this.interval);
		this.interval = setInterval(function () {
			if (tool.$input.is(':visible')) {
				tool.$results.removeClass('Streams_userChooser_hidden');
				// keep repositioning results if needed
				tool.$results.css({
					top: tool.$input.offset().top + tool.$input.outerHeight() + 'px',
				});
			} else {
				tool.$results.addClass('Streams_userChooser_hidden');
			}
		}, 100);
	},
	end: function () {
		var tool = this;
		tool.focusedResults = false;
		tool.suppressQuery = true;
		setTimeout(function () {
			tool.suppressQuery = false;
		}, 300);
		if (this.$input) {
			this.$input.blur().trigger('Q_refresh');	
		}
		if (this.$results) {
			this.$results.remove();	
		}
		clearInterval(this.interval);
	},
	Q: {
		beforeRemove: function () {
			this.end();
			$(window).off('blur', this.end.bind(this));
		}
	}
}

);

Q.Streams.userChooser = {
	lsKey: 'Streams.userChooser.initialList'
};

})(Q, Q.jQuery);