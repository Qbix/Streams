(function (Q, $) {

/**
 * @module Streams-tools
 */

/**
 * Displays participants of a given stream in a horizontal list.
 * Each item in the list is presented with an avatar and also can have a contextual associated with it.
 * @class Streams participants
 * @constructor
 * @param {Objec t} options Provide options for this tool
 *   @param {String} options.publisherId The id of the publisher
 *   @param {String} options.streamName The name of the stream
 *   @param {Object} [options.invite] Pass an object here to pass as fields to 
 *     Streams/participants/invite template, otherwise the invite button doesn't appear.
 *     This object can also contain options to be passed to Streams.invite()
 *   @param {Boolean} [options.showSummary] Whether to show a summary
 *   @param {Array} [options.ordering] Array of user id's to order avatars in participants list.
 *   Only users mentioned in this array will ordered. Other users order none change.
 *   @param {Boolean} [options.showBlanks] Whether to show blank avatars in place of remaining spots
 *   @param {Number} [options.max]
 *    The number, if any, to show in the denominator of the summary
 *   @param {Function} [options.touchlabel] function (userId, participant) that returns
 *     plain text to show as a touchlabel in the "See All" dialog, or nothing
 *   @param {Number} [options.maxShow=10]
 *    The maximum number of participants to fetch for display
 *   @param {Function} [options.filter]
 *    Takes (userId, element) and can modify them.
 *    If this function returns false, the element is not appended.
 *   @param {Function} [options.hideIfNoParticipants=false] If true hide tool element when no participants and show when somebody joins
 *   @param {Q.Event} [options.onRefresh] An event that occurs when the tool is refreshed
 */
Q.Tool.define("Streams/participants",

function _Streams_participants(options) {
	
	var tool = this;
	var state = tool.state;
	var $toolElement = $(tool.element);
	tool.$elements = {};

	if (!state.publisherId) {
		throw new Q.Error("Streams/participants: missing publisherId option");
	}
	if (!state.streamName) {
		throw new Q.Error("Streams/participants: missing streamName option");
	}

	tool.element.addClass('Q_badge_parent_clip'); // clip even if badges inside
	
	tool.element.addClass('Streams_participants_loading');
	if (state.hideIfNoParticipants) {
		tool.element.addClass('Streams_hideIfNoParticipants');
	}
	
	tool.Q.onStateChanged('count').set(function (name) {
		var c = state.count || 0;

		if (tool.element.toolWasRendered) {
			tool.element.toolWasRendered.count = c;
		}

		tool.$count.text(c >= 100 ? '99+' : c.toString());
		if (state.showSummary) {
			tool.$summary.show().plugin('Q/textfill', 'refresh');
		} else {
			tool.$summary.hide();
		}

		if (c <= 0) {
			tool.cssDisplay = $toolElement.css("display");
			tool.element.addClass('Streams_noParticipants');
		} else {
			tool.element.removeClass('Streams_noParticipants');
		}
		tool._updateOverflow();
	}, tool);

	tool.Q.onStateChanged('ordering').set(this.orderAvatars.bind(this));

	tool.element.forEachTool('Users/avatar', function () {
		tool.$elements[this.state.userId] = $(this.element);
	});

	// refresh tool in stream refresh
	Q.Streams.Stream.onRefresh(state.publisherId, state.streamName).set(tool.refresh.bind(tool), tool);

	tool.refresh();
},

{
	publisherId: null,
	streamName: null,
	invite: {
		userChooser: true,
		followup: true,
		appUrl: function () {
			return location.href;
		}
	},
	ordering: [],
	hideIfNoParticipants: false,
	maxShow: 10,
	maxLoad: 100,
	maxOffset: 10000, // cap for the dialog's infinite scroll; backend also enforces its own cap
	noAdditionalScrolling: false, // true suppresses the horizontal scroll+fade (wrap/clip instead)
	max: null,
	filter: function () { },
	avatar: {
		"short": true,
		icon: (window.devicePixelRatio > 1 ? '80' : '40'),
		reflectChanges: false
	},
	showSummary: true,
	showControls: false,
	legacyExpandButton: false, // true keeps the old in-place expand button; by default tapping "See All" or the count opens a dialog of all participants
	showBlanks: false,
	onRefresh: new Q.Event(),
	onInvited: new Q.Event(function (err, data) {
		var msg = Q.firstErrorMessage(err, data);
		if (msg) {
			if (msg.includes("not logged")) {
				Q.Users.login();
			}
		}
	}),
	templates: {
		invite: {
			name: 'Streams/participants/invite',
			fields: { 
				src: Q.Streams.iconUrl('labels/Streams/invited', 40, 'png'), 
				alt: 'Invite',
				title: 'Invite'
			}
		}
	}
},

{
	Q: {
		beforeRemove: function () {

		},
		onRetain: function (options) {
			// for now just refresh it and add the event handlers
			this.refresh();
		}
	},
	/**
	 * Refresh the participants tool
	 * @method refresh
	 * @param {Function} callback pass a callback to be called after the refresh is done
	 */
	refresh: function (callback) {
		var tool = this;
		var state = tool.state;
		var $te = $(tool.element);

		tool.$count = $('.Streams_participants_count', $te);
		tool.$max = $('.Streams_participants_max', $te);
		tool.$summary = $('.Streams_participants_summary', $te);
		tool.$controls = $('.Streams_participants_controls', $te);
		tool.$pei = $('.Streams_participants_expand_img', $te);
		tool.$pet = $('.Streams_participants_expand_text', $te);
		tool.$pc = $('.Streams_participants_container', $te);
		tool.$avatars = $('.Streams_participants_avatars', $te);
		tool.$blanks = $('.Streams_participants_blanks', $te);
		
		if (tool.element.toolWasRendered) {
			$te.removeClass('Streams_participants_loading');
			state.count = tool.element.toolWasRendered.count;
			_continue(tool, callback);
			return false;
		}
		
		if (!tool.$count.length) {
			tool.$count = $("<span class='Streams_participants_count'></span>");
		}
		if (!tool.$max.length) {
			tool.$max = $("<span class='Streams_participants_max'></span>");
		}
		if (!tool.$pet.length) {
			tool.$pet = $("<span class='Streams_participants_expand_text'>See All</span>");
		}
		if (!tool.$pei.length) {
			tool.$pei = $('<img class="Streams_participants_expand_img" />').attr({
				src: Q.url('{{Q}}/img/expand.png'),
				alt: "expand"
			}).addClass('Q_no_lazyload');
		}
		if (!tool.$pc.length) {
			tool.$pc = $("<div class='Streams_participants_container' />")
			.appendTo($te);
		}
		if (!tool.$controls.length) {
			tool.$controls = $("<div class='Streams_participants_controls' />")
			.append(
				$("<div class='Streams_participants_expand' />")
				.append(tool.$pei, tool.$pet)
			).appendTo($te);
		}
		if (!tool.$summary.length) {
			tool.$summary = $("<div class='Streams_participants_summary' />")
			.append($('<span />').append(tool.$count, tool.$max))
			.appendTo($te);
		}
		if (!tool.$avatars.length) {
			if (state.invite) {
				tool.$inviteButton = $("<button class='Streams_participants_invite_button Q_button ' />")
				.append($(
					'<img class="Streams_invite_icon Q_pulsateShadow Q_lazy_load Q_lazy_loaded"" alt="Invite" />'
				).attr('src', Q.url('{{Streams}}/img/icons/labels/Streams/invited/40.png')))
				.append($('<span />').html(tool.text.invite.Participants))
				.appendTo(tool.$pc);
			}
			tool.$avatars = $("<span class='Streams_participants_avatars' />")
			.appendTo(tool.$pc);
		}
		if (!tool.$blanks.length) {
			tool.$blanks = $("<span class='Streams_participants_blanks' />")
			.appendTo(tool.$pc);
		}

		tool._bindExpandTriggers && tool._bindExpandTriggers();
		tool._initScrollFade && tool._initScrollFade();

		$te.addClass('Streams_participants_loading');
		Q.Streams.get(state.publisherId, state.streamName, function (err, stream, extra) {
			$te.removeClass('Streams_participants_loading');
			var fem = Q.firstErrorMessage(err);
			if (fem) {
				return console.warn("Streams/participants: " + fem);
			}
			if (!$te.closest('body').length) {
				return;
			}
			tool.stream = this;
			Q.Streams.Stream.onRefresh(state.publisherId, state.streamName)
			.set(tool.refresh.bind(tool), tool);
			var i = 0, c = 0;
			Q.Tool.clear(tool.$avatars[0]);
			Q.Tool.clear(tool.$blanks[0]);
			tool.$avatars.empty();
			tool.$blanks.empty();
			tool.$elements = {};
			Q.each(extra && extra.participants, function (userId, participant) {
				if (participant.state !== 'participating') {
					return;
				}
				++c;
				if (!state.maxShow || ++i <= state.maxShow) {
					tool.addAvatar(userId);
				}
			}, { sort: 'insertedTime', ascending: false });
			state.count = c;
			tool.stateChanged('count');
			if (state.showBlanks) {
				var opacity = 50;
				Q.each(c, state.maxShow-1, 1, function () {
					var element = tool.addAvatar('');
					if (element) {
						element.style.opacity = String(opacity) + '%';
						opacity = opacity * 0.7;
					}
				});
			}
			_continue(tool, callback);

		}, {participants: state.maxLoad});
	},
	/**
	 * Toggles Q_overflowed, which shows the "See All" controls, when the strip
	 * can't show everyone: the avatars don't fit, or there are more than maxShow.
	 * @method _updateOverflow
	 */
	_updateOverflow: function () {
		var tool = this;
		var state = tool.state;
		tool._updateScrollFade && tool._updateScrollFade();
		if (!tool.$pc || !tool.$pc.length
		|| (state.legacyExpandButton && !state.showControls)) {
			return;
		}
		var $pcw = tool.$pc.innerWidth();
		var avatarsWidth = 0;
		$(".Streams_participants_invite", tool.$pc).add(".Users_avatar_tool", tool.$avatars).each(function () {
			avatarsWidth += $(this).outerWidth(true);
		});
		// the legacy button only expands what was already loaded into the strip,
		// while the dialog can also show the participants beyond maxShow
		var truncated = !state.legacyExpandButton
			&& state.maxShow && state.count > state.maxShow;
		var overflowed = ($pcw > 0 && (truncated || avatarsWidth > $pcw));
		$(tool.element).toggleClass('Q_overflowed', overflowed);
		if (!overflowed) {
			tool.$blanks.show();
		}
		state.overflowed = overflowed;
	},
	/**
	 * Check if avatar exists
	 * @method avatarExists
	 * @param {string} userId
	 */
	avatarExists: function (userId) {
		return this.$elements[userId];
	},
	/**
	 * Add avatar to participants list
	 * @method addAvatar
	 * @param {string} userId
	 * @param {boolean} prepend - if true, prepend avatar, otherwise append
	 */
	addAvatar: function (userId, prepend) {
		var tool = this;
		var state = this.state;
		var $te = $(tool.element);
		var $e = userId ? tool.$avatars : tool.$blanks;
		if (userId && tool.avatarExists(userId)) {
			return;
		}

		var $element = $(Q.Tool.setUpElement(
			'div',
			'Users/avatar',
			Q.extend({}, state.avatar, {
				userId: userId,
			}),
			userId || null,
			tool.prefix)
		);
		if (false === Q.handle(state.filter, tool, [userId, $element[0]])) {
			return;
		}

		$element[prepend ? 'prependTo' : 'appendTo']($e).activate(function () {
			tool.orderAvatars();
			Q.layout(tool.$pc[0], true);
		});
		return $element[0];
	},
	/**
	 * Remove avatar from participants list
	 * @method removeAvatar
	 * @param {string} userId
	 */
	removeAvatar: function (userId) {
		var tool = this;
		var $element = tool.$elements[userId];
		if ($element) {
			Q.removeElement($element[0], true);
			delete tool.$elements[userId];
			Q.layout(tool.$pc[0], true);
		}
	},
	/**
	 * Reorder avatars according to state.orders array
	 * @method orderAvatars
	 */
	orderAvatars: function () {
		var tool = this;
		var state = this.state;
		var $avatars = $(".Users_avatar_tool", tool.$avatars);

		// if state.ordering array empty, this method have no sense
		if (Q.isEmpty(state.ordering)) {
			return;
		}

		$avatars.each(function () {
			var avatarTool = Q.Tool.from(this, "Users/avatar");
			if (!avatarTool) {
				return;
			}

			var userId = avatarTool.state.userId;
			var $element = $(this);

			if (state.ordering.includes(userId)) {
				var elementInsertAfter = null;
				var $avatars = $(".Users_avatar_tool", tool.$avatars);

				for (var i = 0; i < state.ordering.length; i++) {
					if (state.ordering[i] === userId) {
						elementInsertAfter ? $element.insertAfter(elementInsertAfter) : $element.prependTo(tool.$avatars);
						break;
					}

					$avatars.each(function () {
						if (Q.getObject("state.userId", Q.Tool.from(this, "Users/avatar")) === state.ordering[i]) {
							elementInsertAfter = this;
						}
					});
				}

				$element.addClass("Streams_participants_ordered");
			} else {
				var $lastOrdered = $(".Streams_participants_ordered", tool.$avatars).last();
				if ($lastOrdered.length) {
					$element.insertAfter($lastOrdered);
				} else {
					$element.prependTo(tool.$avatars);
				}
			}
		});
	}
});

function _continue(tool, callback) {
	var $te = $(tool.element);
	var state = tool.state;
	tool.stateChanged('count');

	if (state.max) {
		tool.$max.text('/' + state.max);
	}

	// We will leave this even after tool is removed,
	// so that when its element is retained, we don't refresh it.
	// To remove pollution we could have used a WeakMap.
	tool.element.toolWasRendered = {
		count: state.count
	};
	
	// Tapping the count ("#") opens a dialog listing all participants. Simple and
	// familiar, like "see more" on a chat message, and it works regardless of the
	// layout (the strip often sits in a fixed-height slot that can't grow in place).
	// This is the default; legacyExpandButton restores the old in-place expand button.
	// Open a dialog listing all participants. Unlike the inline strip (one-shot
	// maxLoad), the dialog pages participants in via the Streams/participant
	// action as you scroll, up to state.maxOffset (the backend also caps each
	// page by getParticipantsLimit). If maxOffset <= what the strip already
	// loaded, the dialog won't fetch past that original amount.
	tool.showParticipantsDialog = function () {
		Q.Text.get('Streams/content', function (err, text) {
			var title = Q.getObject('participant.dialogTitle', text) || 'Participants';
			var $list = $("<div class='Streams_participants_dialog_list' />");
			var $scroll = $("<div class='Streams_participants_dialog_scroll' />").append($list);
			var pageSize = Math.max(1, Math.min(state.maxLoad || 100, 100));
			var offset = 0, done = false, loading = false;
			// Dynamic edge fade: fade whichever end has more content to scroll to.
			function updateFade() {
				var el = $scroll[0]; if (!el) { return; }
				var atTop = el.scrollTop <= 1;
				var atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
				var g = 'linear-gradient(to bottom, '
					+ (atTop ? '#000 0' : 'transparent 0, #000 24px') + ', '
					+ (atBottom ? '#000 100%' : '#000 calc(100% - 24px), transparent 100%') + ')';
				el.style.webkitMaskImage = g; el.style.maskImage = g;
			}
			function loadMore() {
				if (loading || done) { return; }
				if (offset >= state.maxOffset) { done = true; return; }
				loading = true;
				var limit = Math.min(pageSize, state.maxOffset - offset);
				Q.req('Streams/participant', ['participants'], function (err, response) {
					loading = false;
					var msg = Q.firstErrorMessage(err, response);
					if (msg) { done = true; return; }
					var participants = (response.slots && response.slots.participants) || {};
					var ids = Object.keys(participants);
					Q.each(participants, function (userId, pt) {
						// The same touchlabel as on the strip, or else from state.touchlabel
						// for people the strip didn't load.
						var $strip = tool.$elements && tool.$elements[userId];
						var label = $strip && $($strip).attr('data-touchlabel');
						if (!label) {
							var text = typeof state.touchlabel === 'function'
								&& state.touchlabel.call(tool, userId, pt);
							// touchlabels are rendered as HTML, so escape the text
							label = text ? String(text).encodeHTML() : null;
						}
						// Same presentation as the strip (icon over name), just wrapped
						// into a grid; icon bumped to 80 so it's crisp at dialog size.
						$("<div class='Streams_participants_dialog_item' />")
							.tool('Users/avatar', Q.extend({}, state.avatar, {
								userId: userId, icon: 80
							}))
							.attr({'data-touchlabel': label, 'data-userId': userId})
							.appendTo($list).activate();
					});
					offset += ids.length;
					if (ids.length < limit) { done = true; } // short page == end
					maybeLoadMore(); updateFade();
				}, { fields: {
					publisherId: state.publisherId, streamName: state.streamName,
					limit: limit, offset: offset, state: 'participating'
				} });
			}
			function maybeLoadMore() {
				if (done) { return; }
				var el = $scroll[0];
				if (!el) { return; }
				// keep filling until the list overflows the dialog, then on near-bottom
				if (el.scrollTop + el.clientHeight >= el.scrollHeight - 48) { loadMore(); }
			}
			// tapping someone does what tapping them on the strip would do
			$list.on(Q.Pointer.click, '.Streams_participants_dialog_item', function () {
				tool._tapFromDialog(this.getAttribute('data-userId'), this);
				return false;
			});
			$scroll.on('scroll', Q.throttle(function () { maybeLoadMore(); updateFade(); }, 100));
			Q.Pointer.activateTouchlabels(document.body);
			Q.Dialogs.push({
				emoji: '👥',
				title: title,
				className: 'Streams_participants_dialog',
				content: $scroll,
				onActivate: function () { loadMore(); updateFade(); }
			});
		});
	};

	// Closes the dialog, then taps the person's avatar on the strip, so whatever
	// handles taps there (bound on it, or delegated from the tool or the page)
	// runs the same way. Someone the strip didn't load has their avatar from
	// the dialog put in the strip, hidden, to receive the tap.
	tool._tapFromDialog = function (userId, dialogElement) {
		var element = tool.$elements && tool.$elements[userId]
			&& tool.$elements[userId][0];
		var isProxy = !element || !element.isConnected;
		if (isProxy) {
			element = dialogElement;
			$(element).removeClass('Streams_participants_dialog_item')
				.hide().appendTo(tool.$avatars);
		}
		Q.Dialogs.pop();
		Q.Pointer.started = element;
		Q.Pointer.canceledClick = false;
		// handlers may use Q.Pointer.fastclick or Q.Pointer.click
		$(element).trigger(Q.Pointer.end.eventName);
		$(element).trigger('click');
		if (isProxy) {
			setTimeout(function () {
				Q.removeElement(element, true);
			}, 1000);
		}
	};

	// $summary and $controls are created in refresh(), so defer binding until then.
	tool._bindExpandTriggers = function () {
		if (tool._expandBound
		|| !(tool.$controls && tool.$controls.length)
		|| !(tool.$summary && tool.$summary.length)) {
			return;
		}
		// the count opens the dialog in both modes
		tool.$summary.addClass('Streams_participants_summary_tappable')
			.plugin('Q/clickable')
			.on(Q.Pointer.fastclick, tool.showParticipantsDialog);
		if (state.legacyExpandButton) {
			tool.$controls.on(Q.Pointer.fastclick, function () {
				if (state.expanded) {
					state.expanded = false;
					tool.$pei.attr({ src: Q.url('{{Q}}/img/expand.png'), alt: 'expand' });
					tool.$pet.html('See All');
					$te.stop().animate({height: state.originalHeight}, function () {
						$te.removeClass('Streams_participants_expanded').css('height', '');
						tool.$blanks.show();
						tool._updateOverflow();
					});
				} else {
					state.expanded = true;
					state.originalHeight = $te.height();
					tool.$blanks.hide();
					// keep the current height while the avatars wrap, then grow to fit
					$te.stop().height(state.originalHeight).addClass('Streams_participants_expanded');
					tool.$pei.attr({ src: Q.url('{{Q}}/img/collapse.png'), alt: 'collapse' });
					tool.$pet.html('Fewer');
					$te.animate({height: tool.$pc[0].scrollHeight});
				}
			});
		} else {
			$te.addClass('Streams_participants_noLegacyExpand');
			// so does "See All", since apps often hide one of the two
			tool.$controls.addClass('Streams_participants_controls_tappable')
				.on(Q.Pointer.fastclick, tool.showParticipantsDialog);
		}
		tool._expandBound = true;
	};
	tool._bindExpandTriggers();

	// Dynamic trailing fade: show the "more to scroll" fade only while the strip
	// overflows and is not scrolled to its end; drop it once the end is reached.
	tool._updateScrollFade = function () {
		var el = tool.$pc && tool.$pc[0];
		if (!el) { return; }
		var atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
		$te.toggleClass('Streams_atScrollEnd', atEnd);
	};
	tool._initScrollFade = function () {
		if (state.noAdditionalScrolling) {
			$te.addClass('Streams_participants_noAdditionalScrolling');
		}
		if (!tool._scrollBound && tool.$pc && tool.$pc.length) {
			tool.$pc.on('scroll', Q.throttle(tool._updateScrollFade, 50));
			tool._scrollBound = true;
		}
		tool._updateScrollFade();
	};

	// adjust Streams_participants_container on tool width changed
	tool._initScrollFade();
	Q.onLayout(tool.$pc[0]).set(function () {
		tool._updateOverflow();
	}, tool);

	Q.Streams.retainWith(tool).get(state.publisherId, state.streamName, function () {
		var stream = this;
		stream.onMessage("Streams/joined")
		.set(function (message) {
			if (tool.avatarExists(message.byUserId)) {
				return;
			}

			tool.addAvatar(message.byUserId, true);
			++tool.state.count;
			tool.stateChanged('count');
		}, tool);
		stream.onMessage("Streams/left")
		.set(function (message) {
			if (!tool.avatarExists(message.byUserId)) {
				return;
			}

			tool.removeAvatar(message.byUserId);
			--tool.state.count;
			tool.stateChanged('count');
		}, tool);
		if (!stream.testReadLevel('participants')) {
			state.showSummary = false;
			tool.stateChanged('count');
		}
		var si = state.invite;
		if (!si || !stream.testAdminLevel('invite')) {
			Q.handle(callback, tool, []);
			return Q.handle(state.onRefresh, tool, []);
		}
		if (tool.$('.Streams_inviteTrigger').length) {
			return; // the invite button already rendered
		}
		Q.Text.get("Streams/content", function (err, result) {
			var text = result && result.invite;
			if (result && result.invite[state.templates.invite.fields.alt]) {
				state.templates.invite.fields.alt = text[state.templates.invite.fields.alt];
			} else {
				state.templates.invite.fields.alt = text.command;
			}
			if (result && result.invite[state.templates.invite.fields.title]) {
				state.templates.invite.fields.title = text[state.templates.invite.fields.title];
			} else {
				state.templates.invite.fields.title = text.command;
			}

			Q.Template.render(
				'Streams/participants/invite',
				state.templates.invite.fields,
				function (err, html) {
					if (err) return;
					var $element = tool.$invite = $(html).insertBefore(tool.$avatars);
					var filter = '.Streams_inviteTrigger, .Streams_participants_invite_button, .Users_avatar_icon_blank';
					$te.on(Q.Pointer.fastclick, filter, function () {
						var options = Q.extend({
							identifier: si.identifier
						}, si);
						Q.Streams.invite(
							state.publisherId, 
							state.streamName, 
							options,
							function (err, data) {
								state.onInvited.handle.call(tool, err, data);
							}
						);
						return false;
					}).on(Q.Pointer.click, filter, function () {
						return false;
					}).on(Q.Pointer.start.eventName, filter, function () {
						$te.addClass('Q_discouragePointerEvents');
						function _pointerEndHandler() {
							$te.removeClass('Q_discouragePointerEvents');
							$(window).off(Q.Pointer.end, _pointerEndHandler);
						}
						$(window).on(Q.Pointer.end, _pointerEndHandler);
					});

					if (si.clickable) {
						$('.Streams_inviteTrigger', $element).plugin(
							'Q/clickable', Q.extend({
								triggers: $element
							}, si.clickable)
						);
					}
					Q.handle(callback, tool, []);
					Q.handle(state.onRefresh, tool, []);
				},
				state.templates.invite
			);
		});
	});
}

Q.Template.set('Streams/participants/invite',
	'<div class="Streams_participants_invite Streams_inviteTrigger">' +
	'	<img class="Streams_invite_icon" src="{{{src}}}" alt="{{alt}}">' +
	'	<div class="Streams_invite_label">{{{title}}}</div>' +
	'</div>'
);

})(Q, Q.jQuery);