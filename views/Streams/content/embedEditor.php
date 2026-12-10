<?php
/**
 * Content view for /Q/plugins/Streams/embedEditor. Minimal textarea
 * authoring surface: shows the active HTML (override or type default),
 * posts to Streams/embedEditor on save, displays the sanitizer error
 * inline on reject, and links to the live embed in a new tab. No
 * visual composer here -- that's a follow-on project (see Safe Studio).
 *
 * Options passed in by Streams_embedEditor_response:
 *   stream, override, typeDefault, active, previewUrl
 */
?>
<div id="content" class="Streams_embedEditor_page">
    <header class="Streams_embedEditor_header">
        <h1>Embed editor</h1>
        <p>
            <strong><?php echo Q_Html::text($stream->publisherId); ?></strong>
            / <strong><?php echo Q_Html::text($stream->name); ?></strong>
            <span class="Streams_embedEditor_type">(type: <?php echo Q_Html::text($stream->type); ?>)</span>
        </p>
        <p>
            Preview this embed at
            <a href="<?php echo Q_Html::text($previewUrl); ?>" target="_blank" rel="noopener">
                <?php echo Q_Html::text($previewUrl); ?>
            </a>
        </p>
    </header>

    <form class="Streams_embedEditor_form" method="post"
          action="<?php echo Q_Request::baseUrl(); ?>/action.php/Streams/embedEditor">
        <input type="hidden" name="publisherId" value="<?php echo Q_Html::text($stream->publisherId); ?>">
        <input type="hidden" name="streamName" value="<?php echo Q_Html::text($stream->name); ?>">

        <label class="Streams_embedEditor_label">
            Embed HTML (empty clears the override and falls back to the
            type default for <code><?php echo Q_Html::text($stream->type); ?></code>)
        </label>
        <textarea name="html" rows="18" class="Streams_embedEditor_textarea"
                  spellcheck="false"><?php echo Q_Html::text($active); ?></textarea>

        <div class="Streams_embedEditor_status"></div>

        <div class="Streams_embedEditor_buttons">
            <button type="submit" class="Q_button Streams_embedEditor_save">Save</button>
        </div>

        <details class="Streams_embedEditor_default">
            <summary>Show type default</summary>
            <pre><?php echo Q_Html::text($typeDefault !== '' ? $typeDefault : '(none configured)'); ?></pre>
        </details>

        <details class="Streams_embedEditor_vocabulary">
            <summary>Vocabulary (what you can reference)</summary>
            <?php
            $vocab = Q_Config::get('Q', 'Embed', 'vocabulary', array());
            ?>
            <ul>
                <?php foreach ($vocab as $root => $fields): ?>
                    <li><code><?php echo Q_Html::text($root); ?></code>:
                        <?php echo Q_Html::text(implode(', ', (array)$fields)); ?>
                    </li>
                <?php endforeach; ?>
            </ul>
        </details>
    </form>
</div>

<script>
Q.addScript(function () {
    // Minimal client wiring: intercept submit, POST as JSON via Q.request,
    // show success / sanitizer error inline without a page reload.
    var form = document.querySelector('.Streams_embedEditor_form');
    if (!form) return;
    form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var html = form.html.value;
        var status = form.querySelector('.Streams_embedEditor_status');
        status.textContent = 'Saving...';
        status.className = 'Streams_embedEditor_status Streams_embedEditor_status-pending';
        Q.request(form.action, { slotNames: 'result' }, function (err, data) {
            if (err || (data && data.errors && data.errors.length)) {
                var msg = (data && data.errors && data.errors[0] && data.errors[0].message)
                    || (err && err.message) || 'save failed';
                status.textContent = 'Error: ' + msg;
                status.className = 'Streams_embedEditor_status Streams_embedEditor_status-error';
                return;
            }
            var result = data.slots && data.slots.result;
            status.innerHTML = 'Saved. '
                + '<a href="' + (result && result.previewUrl) + '" target="_blank" rel="noopener">Open preview</a>';
            status.className = 'Streams_embedEditor_status Streams_embedEditor_status-ok';
        }, { method: 'post', fields: { html: html,
            publisherId: form.publisherId.value, streamName: form.streamName.value } });
    });
});
</script>
