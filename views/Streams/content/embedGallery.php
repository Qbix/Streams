<?php
/**
 * Public landing page for the Qbix embed system. Explains what the
 * embed does, lists the registered types with copy-ready snippets, and
 * names the vocabulary / action registry so a site operator can tell
 * at a glance what they can reference and what actions a template may
 * declare.
 *
 * Options passed in by Streams_embedGallery_response:
 *   types, vocabulary, actions, allowedTools, origin
 */
?>
<div id="content" class="Streams_embedGallery_page">
    <header class="Streams_embedGallery_hero">
        <h1>Qbix embeds</h1>
        <p class="Streams_embedGallery_tagline">
            Drop a reactive Qbix widget into any site. Two lines on
            your page; one sanitized, versioned template on ours.
        </p>
    </header>

    <section class="Streams_embedGallery_howto">
        <h2>How it works</h2>
        <p>
            Include the parent-side bridge, then mount an iframe pointed
            at a stream. The bridge handles session bridging, autoHeight,
            and the event channel; the server sanitizer guarantees the
            embed can't inject script into your page.
        </p>
<pre><code>&lt;script src="<?php echo Q_Html::text($origin); ?>/Q/plugins/Users/Embed.js"&gt;&lt;/script&gt;
&lt;div id="my-embed"&gt;&lt;/div&gt;
&lt;script&gt;
  var frame = Q.Users.Embed.stream({
    publisherId: 'alice',
    streamName:  'Streams/event/summer-mixer',
    container:   document.getElementById('my-embed')
  });
  Q.Users.Embed.on(frame, 'embed:action', function (data) {
    // RSVP or submit from inside the embed arrives here.
    console.log('embed action', data);
  });
&lt;/script&gt;</code></pre>
    </section>

    <section class="Streams_embedGallery_types">
        <h2>Registered stream types</h2>
        <p>
            Each entry below has an embed template shipped with Qbix.
            Admins of any stream of these types can override the
            template per-stream in the <a href="<?php echo $origin; ?>/Q/plugins/Streams/embedEditor">embed editor</a>.
        </p>
        <?php if (empty($types)): ?>
            <p class="Streams_embedGallery_empty">No embed types registered yet.</p>
        <?php else: ?>
            <ul class="Streams_embedGallery_typeList">
                <?php foreach ($types as $typeName => $spec): ?>
                    <li class="Streams_embedGallery_type">
                        <h3><code><?php echo Q_Html::text($typeName); ?></code></h3>
                        <details>
                            <summary>Show template source</summary>
                            <pre><code><?php echo Q_Html::text(isset($spec['html']) ? $spec['html'] : ''); ?></code></pre>
                        </details>
                    </li>
                <?php endforeach; ?>
            </ul>
        <?php endif; ?>
    </section>

    <section class="Streams_embedGallery_vocabulary">
        <h2>Vocabulary</h2>
        <p>
            Every path a template references must start with one of these
            roots. Paths outside the vocabulary are rejected at save time,
            so an embed can never read anything it wasn't granted.
        </p>
        <?php if (empty($vocabulary)): ?>
            <p class="Streams_embedGallery_empty">No vocabulary configured.</p>
        <?php else: ?>
            <table class="Streams_embedGallery_vocabTable">
                <thead><tr><th>Root</th><th>Fields</th></tr></thead>
                <tbody>
                <?php foreach ($vocabulary as $root => $fields): ?>
                    <tr>
                        <td><code><?php echo Q_Html::text($root); ?></code></td>
                        <td><?php echo Q_Html::text(implode(', ', (array)$fields)); ?></td>
                    </tr>
                <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>
    </section>

    <section class="Streams_embedGallery_actions">
        <h2>Actions</h2>
        <p>
            Buttons in a template can carry <code>data-action="name"</code>.
            Only these names are accepted at save time. Each has a fixed
            return shape: <code>redirect</code> (server names a URL and the
            iframe navigates there), <code>postMessage</code> (iframe
            posts the payload up to the parent page via
            <code>Q.Users.Embed.sendEvent</code>), <code>inline</code>
            (merge payload into the embed's reactive scope with no
            navigation), or <code>callbackUrl</code> (iframe navigates
            its own window to a URL the host configured via
            <code>Q.Users.Embed.stream({callbackUrl: ...})</code>, with
            the payload JSON-encoded as a <code>data</code> query param
            &mdash; use this when postMessage cannot deliver, e.g. the
            iframe is intercepted by a browser extension and no longer
            shares a stable origin with the parent).
        </p>
        <?php if (empty($actions)): ?>
            <p class="Streams_embedGallery_empty">No actions configured.</p>
        <?php else: ?>
            <table class="Streams_embedGallery_actionTable">
                <thead><tr><th>Name</th><th>Return shape</th><th>Requires selection</th></tr></thead>
                <tbody>
                <?php foreach ($actions as $name => $spec): ?>
                    <tr>
                        <td><code><?php echo Q_Html::text($name); ?></code></td>
                        <td><?php echo Q_Html::text(isset($spec['returnShape']) ? $spec['returnShape'] : 'inline'); ?></td>
                        <td><?php echo !empty($spec['requiredSelection']) ? 'yes' : 'no'; ?></td>
                    </tr>
                <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>
    </section>

    <section class="Streams_embedGallery_tools">
        <h2>Tools you can use inside a template</h2>
        <?php if (empty($allowedTools)): ?>
            <p class="Streams_embedGallery_empty">No tools whitelisted yet.</p>
        <?php else: ?>
            <table class="Streams_embedGallery_toolTable">
                <thead><tr><th>Tool</th><th>Attributes</th></tr></thead>
                <tbody>
                <?php foreach ($allowedTools as $toolName => $spec): ?>
                    <tr>
                        <td><code><?php echo Q_Html::text($toolName); ?></code></td>
                        <td><?php echo Q_Html::text(implode(', ', isset($spec['optionAttributes']) ? $spec['optionAttributes'] : array())); ?></td>
                    </tr>
                <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>
    </section>
</div>
