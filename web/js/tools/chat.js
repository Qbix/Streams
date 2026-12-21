(function (Q, $) {

/**
 * Streams Tools
 * @module Streams-tools
 */

/**
 * Chatroom for people chat in a stream that allows posting messages with type "Streams/chat/message"
 * @class Streams chat
 * @constructor
 * @param {Object} [options] this object contains function parameters
 *   @param {String} [options.publisherId] Required if stream option is empty. The publisher's user id.
 *   @param {String} [options.streamName] Required if stream option is empty. The stream's name.
 *   @param {Stream} [options.stream] Optionally pass a Streams.Stream object here if you have it already
 *   @param {Stream} [options.stream] Optionally pass a Streams.Stream object here if you have it already
 *   @param {String} [options.inputType="text"] Can be either "text" or "textarea"
 *   @param {String} [options.drafts="Streams/chat"] Name of the local cache to save drafts in. Set to false to skip saving drafts.
 *   @param {String} [options.messagesToLoad] The number of "Streams/chat" messages to load at a time.
 *   @param {String} [options.messageMaxHeight] The maximum height, in pixels, of a rendered message
 *   @param {Stream} [options.seen] Whether the tool should mark rendered chat messages as seen
 *   @param {String} [options.animations] Options for animations, which can include:
 *   @param {String} [options.animations.duration=300] The duration of the animation
 *   @param {Object} [options.invoke] options for Q.invoke()
 *   @param {Object} [options.invoke.skipColumns=true] set to false, to invoke items in a column, otherwise it uses dialogs
 *   @param {Object} [options.controls={}] Controls to show next to each chat message
 *   @param {Boolean|Array} [options.controls.up] Can be true or an array of [off, on] image urls.
 *   @param {Boolean|Array} [options.controls.down] Can be true or an array of [off, on] image urls.
 *   @param {Boolean|Array} [options.controls.flag] Can be true or an array of [off, on] image urls.
 *   @param {Object} [options.loadMore] May be "scroll", "click" or null/false. Defaults to "click".
 *     <ul>
 *         <li>"click" will show label with "Click to see earlier messages" (configurable in Q.text.Streams.chat.loadMore.click string), and when the user clicks it, new messages will be loaded.</li>
 *         <li>"scroll" means new messages will be loaded when the scrollbar of the chat container reaches the top (for desktop) or whole document scrollbar reaches the top (android). On all other browsers it would use pull-to-refresh ... meaning, it will show "Pull to see earlier messages" (html configurable in Q.text.Streams.chat.loadMore.pull string) and as you pull "too far" you trigger the load. As for the indicator of "pulling too far", we will worry about that later, for now skip it. But remember to discuss it with me afterwards.</li>
 *         <li>null/false/etc. - no interface to load earlier messages</li>
 *     </ul>
 *   @param {Object} [options.startWebRTC=false] If true, start webrtc once tool activated. Also if startWebRTC exist somewhere in GET params.
 *   @param {Object} [options.preprocess=[]] Array of functions which call one by one before message post.
 *   Each function will get callback as argument. Need to call this callback when ready to go further.
 *   @param {Array} [option.allowedRelatedStreams] Array of related streams types allowed to display as chat message.
 *   @param {Q.Event} [options.onRefresh] Event for when the entire chat has been updated

 *   @param {Q.Event} [options.onError] Event for when an error occurs, and the error is passed
 *   @param {Q.Event} [options.onClose] Event for when chat stream closed
 *   @param {Q.Event} [options.onMessageRender] Event for when message rendered
 *   @param {Q.Event} [options.onContextualCreated] Event for when contextual menu for addons rendered
 *   @param {Q.Event} [options.beforePost] Execute before message post (before calling Q.Message.post). Pass fields as argument.
 *   @param {Q.Event} [options.afterPost] Execute after message post.
 */
Q.Tool.define('Streams/chat', function(options) {
	var tool = this;
	var $toolElement = $(tool.element);
	var state = tool.state;

	// earlierCommentsButton (falsy by default): when true, keep the classic
	// "earlier comments" button at the top (loadMore 'click'). When false (the
	// default) the chat scrolls to the latest message and pages earlier ones in
	// as you scroll up (loadMore 'scroll') — no button. Set it to true to
	// restore the old button.
	state.loadMore = state.earlierCommentsButton ? 'click' : 'scroll';
	state.more = {};
	switch (state.loadMore) {
		case 'click': state.more.isClick = true; break;
		case 'scroll': state.more.isScroll = true; break;
		default: break;
	}
	if (state.stream) {
		state.publisherId = state.stream.fields.publisherId;
		state.streamName = state.stream.fields.name;
	}
	if (!state.publisherId) {
		throw new Q.Error("Streams/chat: missing publisherId option");
	}
	if (!state.streamName) {
		throw new Q.Error("Streams/chat: missing streamName option");
	}

	// Wide messages scroll horizontally (hidden scrollbar + dynamic trailing
	// fade) instead of breaking layout; a message only scrolls when it overflows.
	// noAdditionalScrolling (default false) enables this; true suppresses it.
	if (state.noAdditionalScrolling) {
		$toolElement.addClass('Streams_chat_noAdditionalScrolling');
	}
	state.onRefresh.set(function () { tool.updateScrollFades(); }, tool);
	Q.onLayout(tool.element).set(function () { tool.updateScrollFades(); }, tool);
	// scroll does not bubble, so track per-message fades in the capture phase
	tool.element.addEventListener('scroll', Q.throttle(function (e) {
		var el = e.target;
		if (el && el.classList && el.classList.contains('Streams_chat_message_content')) {
			tool._updateOneFade(el);
		}
	}, 50), true);
	if (!Q.isEmpty(state.vote)) {
		$toolElement.addClass('Streams_chat_with_vote');
		for (var k in state.vote) {
			state.vote[k].src = Q.url(state.vote[k].src);
			state.vote[k].activeSrc = Q.url(state.vote[k].activeSrc);
		}
	}

	if (state.drafts) {
		tool.cache = Q.Cache.session('Streams/chat');
	}

	tool.refresh(null, true); // use cached stream first time, if available

	var counters = {};
	Q.Optimistic.onBegin("message", state.publisherId, state.streamName, "Streams/chat/message")
	.set(function (o) {
		var key = state.publisherId + "\t" + state.streamName;
		var base = state.latest || (tool.stream && tool.stream.fields.messageCount) || 0;
		counters[key] = (counters[key] || base) + 1;
		var tempId = o.optimisticId
		var fields = {
			// fake the ordinal for now
			ordinal: counters[key],
			byUserId: Q.Users.loggedInUserId(),
			content: o.msg && o.msg.content,
			sentTime: (new Date()).toDateTime(),
			instructions: "{}",
			type: "Streams/chat/message",
			time: Date.now()/1000,
			classes: "Streams_chat_from_me Q_optimistic",
			_tempId: tempId
		};
		tool.renderMessage(fields);
		tool.$('.Q_optimistic:last').attr('data-tempid', tempId)
	}, tool);

	Q.Optimistic.onResolve("message", state.publisherId, state.streamName, "Streams/chat/message")
	.set(function (o) {
		// var $msg = tool.$('[data-tempid="' + o.optimisticId + '"]')
		// if (!$msg.length) return
		// $msg.attr("data-ordinal", o.message.ordinal)
		// 	.removeAttr("data-tempid")
		// 	.removeClass("Q_optimistic")
		// $msg.find(".Streams_chat_timestamp")
		// 	.attr("data-time", Date.fromDateTime(o.message.sentTime).getTime())
		tool.$('[data-tempid="' + o.optimisticId + '"]').remove()
	}, tool);

	Q.Optimistic.onReject("message", state.publisherId, state.streamName, "Streams/chat/message")
	.set(function (o) {
		tool.$('[data-tempid="' + o.optimisticId + '"]').remove()
		tool.scrollToComposer()
	}, tool);


	Q.Streams.refresh.beforeRequest.add(function () {
		if (state.stream && state.stream.refresh) {
			state.stream.refresh(null, {messages: true});
		}
	}, tool);
	Q.Users.onLogin.set(function () {
		tool.updateOnLogin();
	}, this);
	Q.Users.onLogout.set(function () {
		tool.refresh();
	}, this);
	Q.Users.onLoginLost.set(function () {
		tool.refresh();
	}, this);

	// close chat button handler
	$toolElement.on(Q.Pointer.fastclick, "button[name=close]", function (event) {
		event.stopPropagation();
		event.preventDefault();

		var button = $(this);
		var stream = state.stream;
		if (!stream) {
			return;
		}

		Q.confirm(tool.text.chat.closeChatConfirm, function (res) {
			if (!res) return;


			button.addClass("Q_working");
			Q.Streams.Stream.close(stream.fields.publisherId, stream.fields.name, function(err, response){
				var msg = Q.firstErrorMessage(err);
				button.removeClass("Q_working");
				if (msg) {
					return Q.alert(msg);
				}

				Q.handle(state.onClose, tool, [stream]);
			});
		}, {
			ok: tool.text.chat.closeChatConfirmYes,
			cancel: tool.text.chat.closeChatConfirmNo,
			title: tool.text.chat.closeChatConfirmTitle
		});

		return false;
	});

	// need to listen stream messages
	Q.Streams.retainWith(tool).get(state.publisherId, state.streamName);
},

{
	messageMaxHeight: '200px',
	messagesToLoad: 10,
	loadMore: 'click',
	earlierCommentsButton: false, // false: scroll to the latest, infinite-scroll up for history (no button). true: show the classic "earlier comments" button.
	animations: {
		duration: 300
	},
	drafts: true,
	invoke: {
		skipColumns: true
	},
	vote: {
		up: {
			src: '{{Streams}}/img/chat/vote-up.png',
			activeSrc: '{{Streams}}/img/chat/vote-up-active.png'
		},
		down: {
			src: '{{Streams}}/img/chat/vote-down.png',
			activeSrc: '{{Streams}}/img/chat/vote-down-active.png'
		},
		flag: {
			src: '{{Streams}}/img/chat/vote-flag.png',
			activeSrc: '{{Streams}}/img/chat/vote-flag-active.png'
		}
	},
	allowedRelatedStreams: Q.getObject("chat.allowedRelatedStreams", Q.Streams) || [],
	seen: true,
	scrollToComposer: true,
	noAdditionalScrolling: false, // false: wide messages scroll horizontally (hidden scrollbar + trailing fade); true: suppress (wrap/clip)
	overflowed: {
		srcToMe: '{{Streams}}/img/chat/message-overflowed-to-me.png',
		srcFromMe: '{{Streams}}/img/chat/message-overflowed-from-me.png',
		title: 'Message from {{displayName}}'
	},
	closeable: false,
	startWebRTC: false,
	onRefresh: new Q.Event(),
	onClose: new Q.Event(function () {
		// remove tool when chat stream closed
		this.remove();
	}),
	onMessageRender: new Q.Event(),
	onContextualCreated: new Q.Event(),
	beforePost: new Q.Event(),
	afterPost: new Q.Event(),
	preprocess: [],
	openInSameColumn: [],
	handleTheirOwnClicks: ["Streams/question", "Streams/answer", "Media/webrtc"],
	templates: {
		main: {
			dir: '{{Streams}}/views',
			name: 'Streams/chat/main',
			fields: {
				placeholder: null
			}
		},
		Streams_chat_noMessages: {
			dir: '{{Streams}}/views',
			name: 'Streams/chat/Streams_chat_noMessages',
			fields: { }
		},
		message: {
			item: {
				dir: '{{Streams}}/views',
				name: 'Streams/chat/message/bubble',
				fields: { }
			},
			notification: {
				dir: '{{Streams}}/views',
				name: 'Streams/chat/message/notification',
				fields: { }
			},
			error: {
				dir: '{{Streams}}/views',
				name: 'Streams/chat/message/error',
				fields: { }
			}
		}
	}
},

{
	Q: {
		onRetain: function () {
			var $last = this.$('.Streams_chat_bubble').last();
			var selector = '.Streams_chat_item';
			var $nextAll = $last.length
				? $last.nextAll(selector)
				: this.$(selector);
			this.refresh(function () {
				this.$('.Streams_chat_messages')
					.append($nextAll)
					.scrollTop(this.state.lastScrollTop);
			});
		},
		beforeRemove: function () {
			if ($(this.addonsContextual).length) {
				$(this.addonsContextual).plugin("Q/contextual").remove();
			}
		}
	},
	/**
	 * Call this method to set whether the tool will mark rendered Streams/chat/message
	 * messages as seen.
	 * @method seen
	 * @param {Boolean} value
	 *  Pass true to enable the tool to mark rendered messages as seen.
	 *  Pass false to pause the tool from marking rendered messages as seen.
	 *  Or pass nothing to get the current value.
	 * @return {Boolean} The new value
	 */
	seen: function (value) {
		var state = this.state;
		state.seen = value;
		if (value && this._isDisplayed()) {
			Q.Streams.Message.Total.seen(
				state.publisherId,
				state.streamName,
				'Streams/chat/message',
				true
			);
		}
		return state.seen;
	},
	_isDisplayed: function () {
		var el = this.element;
		return !!(el && (el.isConnected !== undefined ? el.isConnected : document.body.contains(el)));
	},
	_implementCloseButton: function () {
		var tool = this;
		var $placeholder = tool.$('.Streams_chat_close[data-placeholder=true]');
		if (!$placeholder.length) {
			return;
		}
		Q.Template.render('Streams/chat/close', {
			text: tool.text.chat
		}, function (err, html) {
			if (err) { return; }
			$placeholder.replaceWith(html);
		});
	},
	_implementAddons: function () {
		var tool = this;
		var $toolElement = $(tool.element);
		var state = tool.state;
		var $placeholder = tool.$('.Streams_chat_addons[data-placeholder="true"]');
		if (!$placeholder.length) {
			return;
		}

		// Activate extensions
		Q.each(Q.Streams.Chat.extensions, function (i, name) {
			$toolElement.tool(name);
		});
		$toolElement.activate();

		// Render subscription button
		var subscribed = ('yes' === Q.getObject('stream.participant.subscribed', state));
		var touchlabel = subscribed ? tool.text.chat.Subscribed : tool.text.chat.Unsubscribed;

		Q.Template.render('Streams/chat/addons', {}, function (err, html) {
			if (err) { return; }
			$placeholder.replaceWith(html);

			Q.addScript("{{Q}}/js/contextual.js", function () {
				tool.$('.Streams_chat_addons').plugin('Q/contextual', {
					className: "Streams_chat_addons",
					fadeTime: 300,
					doubleBlink: true,
					onConstruct: function (contextual) {
						tool.addonsContextual = this;
						Q.handle(state.onContextualCreated, tool, [contextual]);
					}
				});
		
				tool.addMenuItem('subscription', {
					title: touchlabel,
					weight: 1000, // always the item closest to the + button
					className: "Streams_chat_subscription",
					attributes: {
						"data-subscribed": subscribed,
						"data-hide": false
					},
					handler: function (element) {
						var $this = $(element);
						var status = $this.attr('data-subscribed');
						var callback = function (err, participant) {
							if (err) {
								return console.warn(err);
							}
		
							$(".Streams_chat_addon_title", $this).html(participant.subscribed === 'yes' ? tool.text.chat.Subscribed : tool.text.chat.Unsubscribed);
							$this.attr({'data-subscribed': participant.subscribed === 'yes'});
						};
		
						$this.attr('data-subscribed', 'loading');
		
						if (status === 'true') {
							state.stream.unsubscribe(callback);
						} else {
							state.stream.subscribe(callback);
						}
		
						return false;
					}
				});

				$(".Streams_chat_addon_title", tool.$('.Streams_chat_subscription')).html(touchlabel);
				tool.$('.Streams_chat_subscription').attr({'data-subscribed': subscribed});	
			});
		});
	},
	/**
	 * Disables the textarea, preventing the user from writing
	 * a message using the provided interface. They are still able to POST
	 * to the server, however, e.g. manually.
	 * @method prevent
	 * @param {String|false} message
	 *  The text to display in the placeholder of the textarea while input is prevented.
	 *  Pass false here to re-enable the textarea.
	 * @return {HTMLElement} the div that replaces the textarea
	 */
	prevent: function (message) {
		var tool = this;
		var state = tool.state;
		var $ie = state.$inputElement;
		if (state.prevented && message === false) {
			$ie.attr('placeholder', state.lastPlaceholder)
			.removeAttr('disabled')
			.css('cursor', 'text')
			.trigger('Q_refresh');
		} else if (!state.prevented && message !== false) {
			state.lastPlaceholder = $ie.attr('placeholder')
				|| $ie.data('Q-placeholder').text();
			$ie.val('')
			.attr('placeholder', message)
			.trigger('Q_refresh')
			.attr('disabled', 'disabled')
			.css('cursor', 'not-allowed');
		}
		state.prevented = !!message;
	},
	prepareMessages: function(messages, action){
		var res  = {};
		var tool = this;
		var state = tool.state;
		if (Q.isEmpty(messages)) {
			return res;
		}

		if ('content' in messages) {
			// this is a single message
			var m = messages;
			messages = {};
			messages[m.ordinal] = m;
		}

		for (var ordinal in messages) {
			var message = messages[ordinal];
			var r = res[ordinal] = Q.extend({
				time       : Date.fromDateTime(message.sentTime).getTime() / 1000,
				classes    : (message.byUserId === Q.Users.loggedInUserId())
								? ' Streams_chat_from_me'
								: ' Streams_chat_to_me'
			}, message);
			r.action = action;
		}

		return res;
	},

	render: function(callback){
		var tool = this;
		var $te = $(tool.element);
		var state = tool.state;
		var loggedInUserId = Q.Users.loggedInUserId();
		var isPublisher = loggedInUserId === Q.getObject("stream.fields.publisherId", state);
		var fields = Q.extend({}, state.more, state.templates.main.fields);
		fields.textarea = (state.inputType === 'textarea');
		fields.text = tool.text.chat;
		fields.earlierSrc = Q.url('{{Streams}}/img/chat/earlier.png');
		
		if (!fields.placeholder) {
			var isPrivate = state.stream && !state.stream.inviteIsAllowed();
			var placeholderKey = isPrivate ? 'Private' : 'Public';
			fields.placeholder = Q.text.Streams.chat.placeholders[placeholderKey];
		}

		Q.Template.render(
			'Streams/chat/main',
			fields,
			function(error, html){
				if (error) { return error; }
				$te.html(html, true).activate(function () {
					if (tool.cache) {
						var data = tool.cache.get(Q.Streams.key(
							state.publisherId, state.streamName
						));
						if (data) {
							$te.find('.Streams_chat_composer input')
							.val(data.params[0]); // restore any draft
						}
					}
				});

				if (state.closeable && isPublisher) {
					tool._implementCloseButton();
				}

				if (loggedInUserId) {
					tool._implementAddons();
				}

				if (loggedInUserId && !state.stream.testWriteLevel('post')) {
					tool.$('.Streams_chat_composer').hide();
				}

				tool.$('.Streams_chat_composer').submit(function () {
					return false;
				});

				state.$inputElement = tool.$('.Streams_chat_composer :input').eq(0);
				callback && callback();
			},
			state.templates.main
		);
	},
	/**
	 * Add element to addons contextual menu
	 * @method addMenuItem
	 * @param {String} key
	 * @param {Object} params
	 * @param {String} params.title Element text
	 * @param {String} [params.icon] Element icon url
	 * @param {String} [params.className] Element class
	 * @param {Object} [params.attributes] Element attributes
	 * @param {function} [params.handler] click event handler
	 * @param {Number} [params.weight=0] Items are ordered by weight. The larger the weight,
	 *  the closer the item sits to the + button that opens the menu (the bottom of the list).
	 *  Items with equal weight keep the order in which they were added.
	 * @return {jQuery} Result element
	 */
	addMenuItem: function (key, params) {
		if (this.menuItems[key]) {
			return this.menuItems[key];
		}

		var $element = $("<li class='Streams_chat_addon'></li>");
		var $div = $("<div class='Streams_chat_addon_icon'>").appendTo($element);
		if (params.icon) {
			$div.append($('<img />').attr('src', Q.url(params.icon)));
		} else if (params.emoji) {
			$div.append($('<span class="Streams_chat_addon_emoji">').text(params.emoji));
		}

		$("<span class='Streams_chat_addon_title'>" + params.title + "</span>").appendTo($element);

		if (params.className) {
			$element.addClass(params.className);
		}

		if (Q.typeOf(params.attributes) === "object") {
			$element.attr(params.attributes);
		}

		if (Q.typeOf(params.handler) === "function") {
			$element.data("handler", params.handler);
		}

		var weight = Number(params.weight) || 0;
		$element.data("weight", weight);

		this.state.onContextualCreated.add(function (contextual) {
			var $ul = $("ul.Q_listing", contextual);
			if (params.className && $("." + params.className, $ul).length) {
				return;
			}

			// insert before the first item that has a larger weight, else append,
			// so the order doesn't depend on when each extension finished loading
			var $after = $ul.children().filter(function () {
				return ($(this).data("weight") || 0) > weight;
			}).first();
			if ($after.length) {
				$element.insertBefore($after);
			} else {
				$ul.append($element);
			}
		}, 'Streams_chat_menuItem_' + key);
		// An explicit key per item is required. Without one, Q.Event.add derives
		// the key from the tool being activated, so several items added by one
		// extension tool would overwrite each other and only the last would show.

		return this.menuItems[key] = $element[0];
	},
	renderMessages: function(messages, callback){
		var tool = this;
		var state = this.state;

		if (Q.isEmpty(messages)) {
			return Q.Template.render(
				'Streams/chat/Streams_chat_noMessages',
				{
					text: tool.text.chat
				},
				function(error, html){
					if (error) { return error; }
					tool.$('.Streams_chat_messages').html(html, true);
					Q.handle(callback, tool, [[], []]);
				},
				state.templates.Streams_chat_noMessages
			);
		}

		function _processMessage(ordinal, fields) {
			// TODO: in the future, render stream players inside message template
			// according to the instructions in the message
			var byMe = (fields.byUserId === Q.Users.loggedInUserId());
			if (!byMe) {
				fields = Q.extend({}, fields, { vote: state.vote });
			}

			Q.Template.render('Streams/chat/message/bubble', fields, function (err, html) {
				var $html = $(html);
				$html.addClass("Streams_chat_message_skipOverflowed")
					.attr('data-ordinal', ordinal)
					.data('Streams_message', fields);

				// generate special message for related streams
				if (fields.type === "Streams/relatedTo") {
					tool.renderRelatedStream(fields, function (preview) {
						if (!preview) {
							return p.fill(ordinal)(null, null);
						}

						$(".Streams_chat_message_content", $html).html(preview, true);
						Q.handle(state.onMessageRender, tool, [fields, $html]);
						p.fill(ordinal)(null, $html);
					});
				} else {
					// Pass a jQuery element (not the raw HTML string) so
					// onMessageRender hooks can decorate it with $html.find(...);
					// the SAME decorated element is then appended to the DOM.
					// Tag it with data-ordinal so extensions can re-map messages.
					if (fields.html) {
						Q.handle(state.onMessageRender, tool, [fields, fields.html]);
						p.fill(ordinal)(err, fields.html);
					} else {
						var $html = $(html).attr('data-ordinal', ordinal)
							.data('Streams_message', fields);
						Q.handle(state.onMessageRender, tool, [fields, $html]);
						p.fill(ordinal)(err, $html);
					}
				}
			});
			ordinals.push(ordinal);
		}
		var p = new Q.Pipe();
		var ordinals = [];
		Q.each(messages, _processMessage, {ascending: true, numeric: true});
		p.add(ordinals, 1, function (params) {
			var items = {};
			for (var ordinal in params) {
				var $element = params[ordinal][1];

				if (Q.isEmpty($element)) {
					continue;
				}

				if (!($element instanceof jQuery)) {
					$element = $($element);
				}
				$('.Streams_chat_avatar_icon', $element).each(function () {
					var byUserId = $(this).attr('data-byUserId');
					if (byUserId == null || byUserId === 'null') {
						byUserId = '';
					}
					Q.Tool.setUpElement(this, 'Users/avatar', {
						userId: byUserId,
						icon: true,
						contents: false
					}, null, tool.prefix);
				});
				$('.Streams_chat_avatar_name', $element).each(function () {
					var byUserId = $(this).attr('data-byUserId');
					if (byUserId == null || byUserId === 'null') {
						byUserId = '';
					}
					Q.Tool.setUpElement(this, 'Users/avatar', {
						userId: byUserId,
						icon: false,
						short: true
					}, null, tool.prefix);
				});
				$('.Streams_chat_timestamp', $element).each(function () {
					Q.Tool.setUpElement(this, 'Q/timestamp', {
						time: $(this).attr('data-time')
					}, null, tool.prefix);
				});
				$element.find('.Streams_chat_vote')
				.plugin('Q/clickable')
				.on(Q.Pointer.click, function () {
					var $this = $(this);
					var thisType = $this.attr('data-vote');
					$this.closest('.Streams_chat_item')
					.find('.Streams_chat_vote')
					.each(function () {
						var $this = $(this);
						var type = $this.attr('data-vote');
						var src = $this.attr('src');
						src = (type === thisType && src === state.vote[type].src)
							? state.vote[type].activeSrc
							: state.vote[type].src;
						$this.attr('src', src);
						if (type === 'flag' && src === state.vote[type].activeSrc) {
							Q.alert(tool.text.chat.flaggedForAdminReview);
							var fields = {type: type};
							Q.req('Streams/chatVote', function () {
								// Vote up/down/flag has been submitted
							}, { fields: fields, method: 'post' });
						}
					});
				});

				// set handler for each tool activated in chat message
				$element[0].forEachTool(function () {
					var previewState = this.state;
					var $toolElement = $(this.element);
					var $chatItem = $toolElement.closest(".Streams_chat_item");

					this.state.onError && this.state.onError.set(function () {
						$chatItem.remove();
					}, tool);
					this.state.onAfterClose && this.state.onAfterClose.set(function () {
						$chatItem.remove();
					}, tool);

					previewState.onInvoke && previewState.onInvoke.set(function (stream) {
						if (!Q.Streams.isStream(stream)) {
							return;
						}

						if (state.handleTheirOwnClicks.includes(stream.fields.type)) {
							// let the tool handle click event itself
							return;
						}

						// need to request stream again, because stream may be modified since it requested when message created
						Q.Streams.get(stream.fields.publisherId, stream.fields.name, function (err) {
							var stream = err ? null :this;
							if (!stream) {
								return;
							}

							var streamType = stream.fields.type;

							// possible tool names like ["Streams/audio", "Q/audio", "Streams/audio/preview"]
							var possibleToolNames = [streamType, streamType.replace(/(.*)\//, "Q/"), streamType + '/preview'];
							var toolName = null;
							for (var i=0, l=possibleToolNames.length; i<l; ++i) {
								if (Q.Tool.defined(possibleToolNames[i])) {
									toolName = possibleToolNames[i];
									break;
								}
							}

							var element = "div";
							// if tool is preview, apply Streams/preview tool first, because it may be required
							if (toolName && toolName.endsWith("/preview")) {
								element = Q.Tool.setUpElement(element, "Streams/preview", Q.Tool.from($toolElement[0], "Streams/preview").state);
							}

							var fields = Q.extend({}, stream.getAllAttributes(), {
								publisherId: stream.fields.publisherId,
								streamName: stream.fields.name,
								url: stream.fileUrl() || stream.iconUrl('1000x')
							});

							element = Q.Tool.setUpElement(element, toolName, fields);
							var defaultTitle = Q.info.isTouchscreen
								? Q.text.Q.imagepicker.cropping.touchscreen
								: Q.text.Q.imagepicker.cropping.notTouchscreen;
							Q.invoke(Q.extend({
								title: stream.fields.title || defaultTitle,
								className: "Streams_chat_" + Q.normalize(stream.fields.type),
								content: element,
								trigger: $toolElement[0],
								columnIndex: state.openInSameColumn.includes(stream.fields.type) ? "current" : null
							}, state.invoke));
						});
					}, tool);
				}, tool);

				items[ordinal] = $element;
			}
			callback(items, messages);
		}).run();

		if (state.seen && tool._isDisplayed()) {
			Q.Streams.Message.Total.seen(
				state.publisherId,
				state.streamName,
				'Streams/chat/message',
				true
			);
		}
	},

	renderNotification: function(message){
		var tool = this;
		var state = tool.state;
		var notificationTemplate = tool.text.chat.Notifications[message.action.toCapitalized()];
		var m = Q.extend({
			time: Date.now() / 1000
		}, message);

		function _renderNotification() {
			m.notificationHTML = notificationTemplate.interpolate(m);
			Q.Template.render(
				state.templates.message.notification.name,
				m,
				function(error, html){
					if (error) { return error }

					tool.$('.Streams_chat_noMessages').remove();
					tool.$('.Streams_chat_messages').append(html);
				},
				state.templates.message.notification
			);
		}

		if (!message.byUserId) {
			m.displayName = Q.text.Users && Q.text.Users.avatar
				? Q.text.Users.avatar.Someone
				: 'Someone';
			return _renderNotification();
		}

		Q.Streams.Avatar.get(message.byUserId, function (err, avatar) {
			m.displayName = avatar.displayName();
			_renderNotification();
		});
	},

	renderError: function(msg, message){
		var tool = this;
		var state = tool.state;

		if (!msg) return;
		var fields = {
			errorText: msg
		};

		Q.Template.render(
			'Streams/chat/message/error',
			fields,
			function(error, html){
				if (error) { return error; }

				tool.$('.Streams_chat_noMessages').remove();
				tool.$('.Streams_chat_messages').append(html);
				var timestamp = Date.now()/1000;
				tool.findMessage('last')
					.find('.Streams_chat_timestamp')
					.tool("Q/timestamp", {
						time: timestamp * 1000,
						capitalized: true
					}).activate();
			},
			state.templates.message.error
		);
	},

	more: function (callback) {
		// for backward compatibility
		this.earlierMessages.apply(this, arguments);
	},

	earlierMessages: function(callback){
		var tool = this;
		var state = tool.state;
		if (!state.stream) {
			return callback.call(this, false);
		}
		var params = {
			max  : state.earliest ? state.earliest - 1 : state.stream.fields.messageCount,
			limit: state.messagesToLoad,
			type: ["Streams/chat/message", "Streams/relatedTo"],
			withMessageTotals: ["Streams/chat/message", "Streams/relatedTo"],
			ascending: false
		};
		if (params.max - params.limit <= 0) {
			$(tool.element).addClass('Streams_chat_reachedEarliest');
		}

		Q.Streams.Message.get(state.publisherId, state.streamName, params,
		function(err, messages){
			if (err) {
				return Q.handle(state.onError, this, [err]);
			}

			Q.each(messages, function (ordinal) {
				state.earliest = state.earliest 
					? Math.min(state.earliest, ordinal)
					: ordinal;
				state.latest = Math.max(state.latest, ordinal);
				return false;
			}, {ascending: true, numeric: true});
			callback.call(tool, messages);
		});
	},

	laterMessages: function (callback) {
		var tool = this;
		var state = tool.state;
		if (!state.stream) {
			return callback(false);
		}
		var params = {
			min  : state.latest+1
		};

		Q.Streams.Message.get(state.publisherId, state.streamName, params,
		function(err, messages){
			if (err) {
				return Q.handle(state.onError, this, [err]);
			}
			var results = tool.prepareMessages(messages);
			tool.renderMessages(results, function (items) {
				tool.$('.Q_optimistic').remove();
				var $scm = tool.$('.Streams_chat_messages');
				Q.each(items, function (ordinal, $element) {
					$element.appendTo($scm).activate();
				}, {ascending: false});
				$scm.scrollTop($scm[0].scrollHeight);
				tool.processDOM();
			});
			Q.each(messages, function (ordinal) {
				state.latest = state.latest 
					? Math.max(state.latest, ordinal)
					: ordinal;
				return false;
			}, {ascending: true, numeric: true});
			callback.call(tool, messages);
		});
	},

	/**
	 * get more messages
	*/
	renderMore: function (messages) {
		var tool = this;
		var results = tool.prepareMessages(messages);
		var $more = tool.$('.Streams_chat_more');
		if (Q.isEmpty(results)) {
			return $more.hide();
		}
		var $scm = tool.$('.Streams_chat_messages');
		tool.renderMessages(results, function (items) {
			tool.$('.Streams_chat_noMessages').remove();
			tool.$('.Q_optimistic').remove();
			var least = 1000;
			var totalHeight = 0;
			Q.each(items, function (ordinal, $element) {
				$element.prependTo($scm).activate();
				least = ordinal;
				totalHeight += ($element.outerHeight(true) + $element.outerHeight())/2;
			}, {ascending: false});
			$more.prependTo($scm);
			$scm.scrollTop(totalHeight);
			if (least <= 1) {
				return $more.hide();
			}
			tool.processDOM();
		});
	},
	/**
	 * Render single message
	 * @method renderMessage
	 * @param message
	 */
	renderMessage: function(message) {
		var tool = this;
		tool.renderMessages(tool.prepareMessages(message), function (items) {
			tool.$('.Streams_chat_noMessages').remove();
			tool.$('.Q_optimistic').remove();
			var $scm = tool.$('.Streams_chat_messages');
			Q.each(items, function (key, $html) {
				$html.appendTo($scm).activate();
			}, {ascending: true});
			tool.processDOM();
		});
		// TODO: don't scroll to bottom, show "V 10 new messages" button
		// on the bottom left of Streams/chat, and then jump to bottom and refresh
		tool.scrollToComposer();
	},
	addEvents: function(){
		var tool    = this,
			state   = this.state,
			blocked = false,
			$te = $(this.element);

		if (state.more.isClick) {
			tool.$('.Streams_chat_more').click(function(){
				tool.earlierMessages(tool.renderMore);
			});
		} else {
			this.niceScroll(function(){
				tool.earlierMessages(tool.renderMore);
			});
		}

		$te.on(Q.Pointer.click, '.Streams_chat_message, .Streams_chat_more_link',
		function(e) {
			var $item = $(this).closest('.Streams_chat_item');
			if (!$item.length || $item.hasClass("Streams_chat_message_skipOverflowed")) {
				return; // already expanded
			}
			var isLink = $(this).hasClass('Streams_chat_more_link');
			var $message = $('.Streams_chat_message', $item).first();
			if (!isLink && (!$message.length || !$message[0].isOverflowed())) {
				return; // tapping a message that fits does nothing
			}
			// Expand the message in place and drop the "More…" affordance.
			$item.addClass('Streams_chat_message_skipOverflowed');
			$item.find('.Streams_chat_more_link').remove();
			$item.find('.Streams_chat_bubble').removeClass('Streams_chat_overflowed');
			if (isLink) { e.stopPropagation(); }
		});

		// new message arrived
		Q.Streams.Stream.onMessage(state.publisherId, state.streamName, 'Streams/chat/message')
		.set(function (message) {
			if (!tool._isDisplayed()) {
				return;
			}
			Q.Streams.get(message.publisherId, message.streamName, function (err) {
				state.stream = err ? null : this;
			});
			tool.renderMessage(message);
		}, tool);
		// a new stream was related (including a call)
		Q.Streams.Stream.onMessage(state.publisherId, state.streamName, 'Streams/relatedTo')
		.set(function(message) {
			if (!tool._isDisplayed()) {
				return;
			}
			Q.Streams.get(message.publisherId, message.streamName, function (err) {
				state.stream = err ? null : this;
			});
			tool.renderMessage(message);
		}, tool);
		// a new stream was related (including a call)
		Q.Streams.Stream.onMessage(state.publisherId, state.streamName, 'Streams/unrelatedTo')
		.set(function(message) {
			Q.Streams.get(message.publisherId, message.streamName, function (err) {
				state.stream = err ? null : this;
			});
			var instructions = JSON.parse(message.instructions);
			var fromPublisherId = Q.getObject("fromPublisherId", instructions);
			var fromStreamName = Q.getObject("fromStreamName", instructions);

			if (!fromStreamName || !fromPublisherId) {
				return;
			}

			// search preview for this stream and remove
			$(".Streams_preview_tool", $te).each(function () {
				var previewTool = Q.Tool.from(this, "Streams/preview");
				if (previewTool && previewTool.state.publisherId === fromPublisherId && previewTool.state.streamName === fromStreamName) {
					Q.handle(previewTool.state.onAfterClose, previewTool);
				}
			});
		}, tool);

		// new user joined
		Q.Streams.Stream.onMessage(state.publisherId, state.streamName, 'Streams/joined')
		.set(function(message) {
			Q.Streams.get(message.publisherId, message.streamName, function (err) {
				state.stream = err ? null : this;
			});
			var messages = tool.prepareMessages(message, 'join');
			tool.renderNotification(Q.first(messages));
		}, tool);

		// new user left
		Q.Streams.Stream.onMessage(state.publisherId, state.streamName, 'Streams/left')
		.set(function(message) {
			Q.Streams.get(message.publisherId, message.streamName, function (err) {
				state.stream = err ? null : this;
			});
			var messages = tool.prepareMessages(message, 'leave');
			tool.renderNotification(Q.first(messages));
		}, tool);

		// new user left
		Q.Streams.Stream.onMessage(state.publisherId, state.streamName, 'Streams/subscribed').set(function(message) {
			Q.Streams.get(message.publisherId, message.streamName, function (err) {
				state.stream = err ? null : this;
			});
			$te.find('.Streams_chat_subscription').attr({
				'data-subscribed': 'true'
			})
		}, tool);

		/*
		 * activate the composer
		 */
		var isTextarea = (state.inputType === 'textarea');
		var sel1 = '.Streams_chat_composer textarea';
		var sel2 = '.Streams_chat_composer input[type=text]';
		var $input = tool.$input = tool.$(isTextarea ? sel1: sel2);
		$input.plugin('Q/placeholders', null, function () {
			if (isTextarea) {
				this.plugin('Q/autogrow', {
					maxWidth: $te.width()
				});
			}
			Q.handle(state.onRefresh, tool);
		}).on('keypress change input focus paste blur Q_refresh', Q.debounce(function(event) {
			var $this = $(this);
			var $form = $this.closest('form');
			var $submit = $form.find('.Streams_chat_submit');
			var $replacement = $form.find('.Streams_chat_submit_replacement');
			var content = $this.val().trim();
			var key = Q.Streams.key(
				state.publisherId, state.streamName
			);

			if (tool.cache) {
				if (content) {
					tool.cache.set(key, 0, null, [content]);
				} else {
					tool.cache.remove(key);
				}
			}

			if (content) {
				$submit.removeClass('Q_disappear').addClass('Q_appear');
				$replacement.removeClass('Q_appear').addClass('Q_disappear');
			} else {
				$submit.removeClass('Q_appear').addClass('Q_disappear');
				$replacement.removeClass('Q_disappear').addClass('Q_appear');
			}
		}, state.debounce || 100)).on('keypress', function () {
			// 'enter' key handler
			// TODO: perhaps better to just handle form submit?
			if (event.keyCode === 13) {
				var key = Q.Streams.key(
					state.publisherId, state.streamName
				)
				Q.handle(_submit, this, [$(this), key]);
				return false;
			}
		})
		// when virtual keyboard appear, trying to scroll body to input element position
		.on('focus', tool.scrollToComposer.bind(tool, null, false));

		// submit button handler
		tool.$(".Streams_chat_composer .Streams_chat_submit").on(Q.Pointer.fastclick, function(){
			Q.handle(_submit, $input[0], [$input]);
		});

		function _submit ($this, key) {
			if (blocked) {
				return false;
			}
			var content = $this.val().trim();
			if (content.length === 0) {
				return false;
			}

			state.hadFocus = true;

			blocked = true;
			$this.attr('disabled', 'disabled');

			if (Q.Users.loggedInUser) {
				_postMessage();
			} else {
				tool.element.setAttribute('data-Q-retain', '');
				$this.addClass('Streams_chat_waiting');
				Q.Users.login({
					ignoreRedirect: true,
					onSuccess: {
						"Streams/chat": function () {
							_postMessage();
						}
					},
					onCancel: { "Streams/chat": function () {
						tool.element.removeAttribute('data-Q-retain');
						$this.removeClass('Streams_chat_waiting');
						if (!Q.info.isTouchscreen && state.hadFocus) {
							$this.plugin('Q/clickfocus');
						}
						state.hadFocus = false;
					}},
					onResult: { "Streams/chat": function () {
						tool.element.removeAttribute('data-Q-retain');
						blocked = false;
						$this.removeAttr('disabled');
						$this.removeClass('Streams_chat_waiting');
					}},
					calledBy: tool
				});
			}

			function __postMessage() {
				var fields = {
					'publisherId' : state.publisherId,
					'streamName'  : state.streamName,
					'type'        : 'Streams/chat/message',
					'content'	  : content
				};

				Q.handle(state.beforePost, tool, [fields]);

				Q.Streams.Message.post(fields, function(err, message, messages, extras) {
					blocked = false;
					$this.removeAttr('disabled');
					$this.removeClass('Streams_chat_waiting');
					if (err) {
						tool.renderError(err, message, messages, extras);
						tool.scrollToComposer();
						return;
					}

					if (tool.cache && key) { // remove draft after successful post
						tool.cache.remove(key);
					}

					Q.handle(state.afterPost, tool, [fields, message, messages]);

					$this.val('').trigger('Q_refresh');
					if (!Q.info.isTouchscreen && state.hadFocus) {
						$this.plugin('Q/clickfocus');
					}
					if (Q.info.isTouchscreen) {
						$this.blur();
					}
					state.hadFocus = false;
					if (state.seen && tool._isDisplayed()) {
						Q.Streams.Message.Total.seen(
							state.publisherId,
							state.streamName,
							'Streams/chat/message',
							true
						);
					}
				});
			}

			function _postMessage (preprocessCounter) {
				preprocessCounter = preprocessCounter || 0;

				Q.handle(state.preprocess[preprocessCounter], tool, [function () {
					_postMessage(preprocessCounter + 1);
				}]);

				if (preprocessCounter === state.preprocess.length) {
					__postMessage();
				}
			}
		}
	},

	niceScroll: function(callback) {
		if (Q.info.formFactor === 'desktop') {
			return false;
		}

		var tool = this;
		// TODO - when user scrolled in message container not running this function
		var isScrollNow = false,
			startY      = null;

		function touchstart(event){
			isScrollNow = true;
			startY      = event.originalEvent.touches[0].pageY;
		};

		function touchend(event){
			isScrollNow = false;
			startY      = null;
		};

		$(document.body)
			.on('touchstart', touchstart)
			.on('touchend', touchend)
			.on('touchmove', function(event){

			if (isScrollNow && event.originalEvent.touches[0].pageY > startY) {
				// isset scollbar in window
				if (0 > $(window).height() - $(document.body).height()) {
					$(document.body)
						.off('touchstart')
						.off('touchend')
						.off('touchmove');

					tool.$('.Streams_chat_messages').scroll(function(event){
						if ($(this).scrollToTop() == 0) {
							callback && callback();
						}
					});
				} else {
					callback && callback();
				}
			}
		});
	},
	/**
	 * Render related stream as chat message
	 * @method renderRelatedStream
	 * @param {object} message
	 * @param {function} callback
	 */
	renderRelatedStream: function (message, callback) {
		var tool = this;
		var state = this.state;

		if (Q.getObject("constructor.name", message) !== "Streams_Message") {
			message = Q.Streams.Message.construct(message);
		}

		var instructions = message.getAllInstructions();

		if (!state.allowedRelatedStreams.includes(instructions.fromType)) {
			return Q.handle(callback, message, [null]);
		}

		var previewToolName = instructions.fromType + '/preview';
		if (!Q.Tool.defined(previewToolName)) {
			Q.handle(callback, message, [null]);
			return console.warn("tool " + previewToolName + " not found");
		}

		var fields = {
			publisherId: instructions.fromPublisherId,
			streamName: instructions.fromStreamName
		};

		if (["Streams/image/preview", "Streams/video/preview"].includes(previewToolName)) {
			fields.imagepicker = {showSize: "200x", useAnySize: true};
			fields.editable = false;
		}

		Q.Streams.get(fields.publisherId, fields.streamName, function (err) {
			if (err || this.fields.closedTime) {
				return Q.handle(callback, message, [null]);
			}

			Q.handle(callback, message, [Q.Tool.setUpElementHTML($(Q.Tool.setUpElementHTML("div", "Streams/preview", fields))[0], previewToolName, fields)]);
		});
	},
	getOrdinal: function(action, ordinal){
		if (ordinal) {
			ordinal = 'data-ordinal='+ordinal;
		}

		var data = this.findMessageData.call(this, action, ordinal);
		return data ? data.ordinal : null;
	},

	/*
	* find by options [first, last] or/and param
	* or only by param
	* @return {String|null} data attribute or null
	*/
	findMessageData: function(action, byParam){
		var message = this.findMessage(action, byParam);
		return message ? message.data() : null;
	},

	findMessage: function(action, byParam) {
		var tool = this,
			query = '.Streams_chat_item';

		byParam = (byParam ? '['+byParam+']' : '');

		if (!action && byParam) {
			return tool.$(query+byParam);
		}

		if (typeof(action) === 'string') {
			switch(action){
				case 'first':
				case 'last':
					return tool.$(query+':'+action+byParam);
			}
		} else if (typeof(action) === 'number') {
			var messages = tool.$(query+byParam);
			return messages.length <= action ? $(messages.get(action)) : null;
		}

		return null;
	},

	scrollToBottom: function _scrollToBottom() {
		this.scrollToComposer.apply(this, arguments);
	},

	scrollToComposer: function _scrollToComposer(callback, stayAtComposerUntilUserScroll) {
		var $composer = this.$('.Streams_chat_composer');
		var isTextarea = (this.state.inputType === 'textarea');
		var sel1 = '.Streams_chat_composer textarea';
		var sel2 = '.Streams_chat_composer input[type=text]';
		var $input = this.$(isTextarea ? sel1: sel2);
		var stopScrollingToComposer;
		var tool = this;
		var state = this.state;
		var $scrolling = null;
		setTimeout(_doScrollToComposer, 100);
		function _doScrollToComposer (recursive) {
			if (stopScrollingToComposer
			|| !$(tool.element).is(':visible')) {
				return;
			}
			var $scm = tool.$('.Streams_chat_messages');
			var overflow = $scm.css('overflow-y');
			// commented out because chat might be at the bottom of a container
			// with more stuff above it
			// if (!$scm.children().not('.Streams_chat_more').length) {
			// 	return false; // no messages to scroll yet
			// }
			if (['scroll', 'auto'].indexOf(overflow) >= 0
			&& $scm[0].clientHeight
			&& $scm[0].clientHeight < $scm[0].scrollHeight) {
				$scrolling = $scm;
			}
			if (!$scrolling || !$scrolling.length) {
				$scrolling = state.$scrolling || $($scm[0] && $scm[0].scrollingParent(true));
				if ($scrolling[0] === document.documentElement) {
					$scrolling = null;
				}
			}
			if (!$scrolling || !$scrolling.length) {
				_stayAtComposer();
				return null;
			}
			var s = $scrolling[0];
			s.addClass('Q_forceDisplayBlock');
			var scrollHeight = s.scrollHeight;
			s.removeClass('Q_forceDisplayBlock');
			var c = $composer[0];
			if (c) {
				var m = c.scrollIntoViewIfNeeded || c.scrollIntoView;
				// Save window scroll position before scrollIntoView,
				// which can scroll ancestors including the window
				// when the chat column hasn't established its own
				// scroll context yet
				var wScrollTop = window.scrollY
					|| document.documentElement.scrollTop;
				if (recursive) {
					m.call(c, {
						behavior: "instant",
						block: "nearest",
						inline: "nearest"
					});
					s.scrollTop = scrollHeight;
					window.scrollTo(0, wScrollTop);
					_stayAtComposer();
				} else {
					m.call(c, {
						behavior: "smooth",
						block: "nearest",
						inline: "nearest"
					});
					window.scrollTo(0, wScrollTop);
					setTimeout(function () {
						window.scrollTo(0, wScrollTop);
						stopScrollingToComposer = false;
						_stayAtComposer();
						Q.handle(callback, $(s), [s]);
					}, 500);
				}
			}
			return $scrolling;
		}
		function _stayAtComposer() {
			if (!stayAtComposerUntilUserScroll) {
				return;
			}
			if (!stopScrollingToComposer) {
				setTimeout(function () {
					_doScrollToComposer(true);
				}, 300);
				var sp = tool.element;
				while (sp = sp.scrollingParent()) {
					Q.Event.from(sp, 'scroll').set(function () {
						stopScrollingToComposer = true;
					}, tool);
				}
				Q.Dialogs.push.options.onActivate.set(function () {
					stopScrollingToComposer = true;
				}, tool);
			}

			if (!$scrolling || !$scrolling.length) {
				return;
			}

			$scrolling.off('scroll.Streams_chat')
			.on('scroll.Streams_chat', function (event) {
				// user started scrolling manually
				if (!checkScrolling(event.target)) {
					return;
				}

				stopScrollingToComposer = true;
				$scrolling.off('scroll.Streams_chat');
			});
		}
		function checkScrolling (element) {
			return element.scrollTop + 1 < element.scrollHeight - element.clientHeight;
		}
	},

	scrollToTop: function() {
		var $scm = this.$('.Streams_chat_messages');
		$scm.animate({ scrollTop: 0 }, this.state.animations.duration);
	},

	processDOM: function() {
		var tool = this;
		var state = tool.state;
		var moreText = Q.getObject('chat.more', tool.text) || 'More…';
		this.$('.Streams_chat_message').each(function () {
			var $this = $(this);

			if ($this.closest(".Streams_chat_message_skipOverflowed").length || !this.isOverflowed()) {
				return;
			}

			this.style.cursor = 'pointer';
			var $bubble = $this.closest('.Streams_chat_bubble');
			if ($bubble.children('.Streams_chat_more_link').length) {
				return; // already marked
			}
			// A plain blue "More…" link (same blue as the rest of the chat) instead
			// of a fade/indicator image; tapping it expands the message in place.
			var $indicator = $('<a />', { "class": "Streams_chat_more_link" }).text(moreText);
			$bubble.addClass('Streams_chat_overflowed').append($indicator);
		});
		if (!Q.info.isTouchscreen && state.hadFocus) {
			$(state.$inputElement).plugin('Q/clickfocus');
		}
		state.hadFocus = false;
	},

	updateOnLogin: function () {
		var tool = this;
		var state = tool.state;

		tool.element.removeAttribute('data-Q-retain');

		if (!state.stream) {
			return;
		}

		Q.Streams.retainWith(tool)
		.get.force(state.publisherId, state.streamName, function (err) {
			if (err) {
				return;
			}
			var stream = state.stream = this;

			var loggedInUserId = Q.Users.loggedInUserId();
			var isPublisher = loggedInUserId === stream.fields.publisherId;
			var $composer = tool.$('.Streams_chat_composer');
			var canPost = stream.testWriteLevel('post');

			if (canPost) {
				$composer.show();
			} else {
				$composer.hide();
			}

			if (loggedInUserId) {
				tool._implementAddons();
			}

			if (state.closeable) {
				var $close = tool.$('button[name=close]');
				if (isPublisher) {
					if (!$close.length) {
						tool._implementCloseButton();
					}
				} else {
					$close.remove();
				}
			}

			var $input = state.$inputElement;
			if ($input && $input.length) {
				var isPrivate = !stream.inviteIsAllowed();
				var placeholderKey = isPrivate ? 'Private' : 'Public';
				$input.attr('placeholder', Q.text.Streams.chat.placeholders[placeholderKey]).trigger('Q_refresh');
			}

			if (state.seen && tool._isDisplayed()) {
				Q.Streams.Message.Total.seen(
					state.publisherId,
					state.streamName,
					'Streams/chat/message',
					true
				);
			}

			stream.refresh(null, {
				messages: true,
				unlessSocket: true,
				evenIfNotRetained: true
			});
		}, {
			withParticipant: true
		});
	},

	/**
	 * Mark each overflowing message content as scrollable and track whether it is
	 * scrolled to its end, so the trailing fade shows only when more sits to the
	 * right. No-op when noAdditionalScrolling is set.
	 * @method updateScrollFades
	 */
	updateScrollFades: function () {
		var tool = this;
		if (tool.state.noAdditionalScrolling) { return; }
		tool.$('.Streams_chat_message_content').each(function () {
			tool._updateOneFade(this);
		});
	},
	_updateOneFade: function (el) {
		var overflows = el.scrollWidth > el.clientWidth + 1;
		el.classList.toggle('Streams_chat_scrollable', overflows);
		var atEnd = !overflows || (el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
		el.classList.toggle('Streams_atScrollEnd', atEnd);
	},
	refresh: function (callback, useCached) {
		var tool = this;
		var state = tool.state;
		tool.menuItems = {};
		state.earliest = null;
		state.latest = null;
		callback = callback || function () {
			Q.Visual.waitUntilVisible(tool, function () {
				Q.activate(tool.element, function () {
					// all message bubbles should have stabilized
					// their height at this point
					Q.Visual.waitUntilAnimationsEnd(function () {
						tool.scrollToComposer(null, true);
					});
				});
			});
		};

		function _render(messages) {
			if (!state.stream) {
				return;
			}
			state.shownMessageCount = 0;
			Q.each(messages, function (ordinal, message) {
				state.earliest = state.earliest 
					? Math.min(state.earliest, ordinal)
					: ordinal;
				state.latest = Math.max(state.latest, ordinal);
			}, {ascending: true, numeric: true});
			tool.render(function() {
				tool.renderMessages(
					tool.prepareMessages(messages),
					function (items) {
						tool.$('.Streams_chat_noMessages').remove();
						var $scm = tool.$('.Streams_chat_messages');
						Q.each(items, function (key, $html) {
							$html.appendTo($scm);
							++state.shownMessageCount;
						});
						$scm.off('scroll.Streams_chat')
						.on('scroll.Streams_chat', function () {
							state.lastScrollTop = $scm.scrollTop();
						});
						tool.processDOM();
						tool.addEvents();
						Q.handle(callback, tool);

						// whether to show the 
						var $more = tool.$('.Streams_chat_more');
						$more[0] && $more[0].setClassIf(state.shownMessageCount < state.messagesToLoad, 'Q_hidden');

						// if startWebRTC is true, start webrtc
						if (state.startWebRTC
						|| (location.href.indexOf(state.stream.url() >= 0)
						&& location.href.indexOf('startWebRTC') >= 0
						)) {
							tool.startWebRTC && tool.startWebRTC();
						}
					}
				);
			});
		}

		Q.Streams.onPreloaded.addOnce(function () {
			if (useCached) {
				// Won't be able to set participant.
				// This is typically used for logged-out users.
				Q.Streams.retainWith(tool)
				.get(state.publisherId, state.streamName, _continue);
			} else {
				Q.Streams.retainWith(tool)
				.get.force(state.publisherId, state.streamName, _continue, {
					withParticipant: true
				});
			}
			function _continue(err) {
				state.stream = err ? null : this;
				tool.earlierMessages(function () {
					_render.apply(this, arguments);
	
					state.stream && state.stream.refresh(null, {
						messages: true,
						unlessSocket: true,
						evenIfNotRetained: true
					});
				});
			}
		});
	}
});

Q.Template.set('Streams/chat/message/bubble',
	'<div class="Streams_chat_item {{classes}}" '+
			'data-byUserId="{{byUserId}}" '+
			'data-ordinal="{{ordinal}}" ' +
			'data-instructions="{{instructions}}">'+
		'<div class="Streams_chat_avatar_icon" data-byUserId="{{byUserId}}"></div>'+
		'<div class="Streams_chat_bubble">'+
			'<div class="Streams_chat_tick"></div>'+
			'<div class="Streams_chat_message">'+
				'<div class="Streams_chat_avatar_name" data-byUserId="{{byUserId}}"></div>'+
				'<span class="Streams_chat_message_content">{{content}}</span>'+
			'</div>'+
			'<div class="Q_clear"></div>'+
		'</div>'+
		'<div class="Streams_chat_timestamp" data-time="{{time}}"></div>'+
		'{{#if vote}}' +
		'<div class="Streams_chat_vote_container">' +
			'<img class="Streams_chat_vote_up Streams_chat_vote" data-vote="up" src="{{vote.up.src}}">' +
			'<img class="Streams_chat_vote_down Streams_chat_vote" data-vote="down" src="{{vote.down.src}}">' +
			'<img class="Streams_chat_vote_flag Streams_chat_vote" data-vote="flag" src="{{vote.flag.src}}">' +
		'</div>' +
		'{{/if}}' +
		'<div class="Q_clear"></div>'+
	'</div>'
);

Q.Template.set('Streams/chat/message/notification',
	'<div class="Streams_chat_notification">'+
		'<div class="Streams_chat_timestamp" data-time="{{time}}"></div>'+
		'{{{notificationHTML}}}'+
	'</div>',
	
	{ text: ['Streams/content'] }
);

Q.Template.set('Streams/chat/message/error',
	'<div class="Streams_chat_item Q_error">'+
		'<div class="Streams_chat_container">'+
			'<div class="Streams_chat_timestamp"></div>'+
			'<div class="Streams_chat_error">'+
				'{{errorText}}'+
			'</div>'+
		'</div>'+
		'<div class="Q_clear"></div>'+
	'</div>'
);

Q.Template.set('Streams/chat/Streams_chat_noMessages',
	'<i class="Streams_chat_noMessages">{{text.noOneSaid}}</i>'
);

Q.Template.set('Streams/chat/addons',
	'<div class="Streams_chat_addons">+</div>'
);

Q.Template.set('Streams/chat/close',
	'<button class="Q_button Q_tool Q_clickable_tool" style="display: block; margin: 0 auto;" name="close">{{text.closeChatButton}}</button>'
);

Q.Template.set('Streams/chat/main',
	'<div class="Q_clear"></div>'+
	'<div class="Streams_chat_messages">'+
		'{{#isClick}}'+
			'<div class="Streams_chat_more">'+
				'<img src="{{earlierSrc}}">{{text.earlierComments}}'+
			'</div>'+
		'{{/isClick}}'+
		'<!-- messages -->'+
	'</div>'+
	'<form class="Streams_chat_composer" action="" method="post">'+
		'<div class="Streams_chat_addons" data-placeholder="true" style="display:none"></div>' +
		'{{#if textarea}}' +
			'<textarea placeholder="{{placeholder}}"></textarea>'+
		'{{else}}' +
			'<input type="text" placeholder="{{placeholder}}">'+
		'{{/if}}' +
		'<div class="Streams_chat_submit Q_disappear"></div>' +
	'</form>'+
	'<hr />'+
	'<div class="Streams_chat_close" data-placeholder="true" style="display:none"></div>' +
	'<div class="Q_clear"></div>'
);

Q.Cache.session('Streams/chat', 100); // create a cache

})(Q, Q.jQuery);