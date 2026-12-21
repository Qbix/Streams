<?php

/**
 * @module Streams
 */

/**
 * Class representing workspace rows in the Streams plugin.
 * Workspaces are virtual publisher namespaces of the form "$publisherId~$workspaceName".
 * They allow copy-on-write forking of streams, similar to git branches or ZFS clones.
 * The stack is passed per-request via workspaces[] query parameter — no server-side state.
 * @class Streams_Workspace
 * @extends Base_Streams_Workspace
 */
class Streams_Workspace extends Base_Streams_Workspace
{
    /**
     * Get the workspace stack from the current request.
     * Reads workspaces[] from $_REQUEST.
     * @method fromRequest
	 * @param {array} $options
	 * @param {array} [$options.workspaces]
     * @static
     * @return {array} Ordered array of workspace names, top of stack first.
     */
	static function fromRequest($options = array())
	{
		$workspaces = Q::ifset($options, 'workspaces',
			Q_Request::special('Streams.workspaces', null)
		);
		if (!isset($workspaces)) {
			return array();
		}
		if (is_string($workspaces)) {
			$workspaces = explode(',', $workspaces);
		}
		return array_values(array_filter(array_map('strval', (array)$workspaces)));
	}

    /**
     * Given a base publisherId and a workspace stack, return the full ordered
     * array of publisherIds to use in a CASCADE WHERE clause.
     *
     * The stack is given in navigation order, base-to-tip, so the LAST element
     * is the most important (the current / deepest context you pushed). This
     * matches the column order (root on the left, current on the right) and the
     * draft lineage (Original > draft > tip). The cascade is built tip-first so
     * first-match-wins picks the tip, and writes (which target $ids[0]) land in
     * the tip workspace; the base publisher has the lowest priority (last).
     *
     * e.g. ("alice", ["ws1", "ws2"]) => ["alice~ws2", "alice~ws1", "alice"]
     *      (ws2 was pushed last, so it wins first-match and receives writes).
     * @method stackedPublisherIds
     * @static
     * @param {string} $publisherId The base publisher id
     * @param {array} $workspaceNames Workspace names in navigation order, tip (most important) last
     * @return {array} Publisher ids in cascade order, most-specific first, base last
     */
    static function stackedPublisherIds($publisherId, array $workspaceNames)
    {
        if (empty($workspaceNames)) {
            return array($publisherId);
        }
        $ids = array();
        // Tip (last pushed) is most important, so build the cascade tip-first.
        foreach (array_reverse($workspaceNames) as $wsname) {
            $ids[] = "$publisherId~$wsname";
        }
        $ids[] = $publisherId;
        return $ids;
    }

    /**
     * Given a virtual workspace publisherId like "alice~ws2",
     * return just the workspace name "ws2".
     * Returns null if not a workspace publisherId.
     * @method nameFromPublisherId
     * @static
     * @param {string} $publisherId
     * @return {string|null}
     */
    static function nameFromPublisherId($publisherId)
    {
        $pos = strpos($publisherId, '~');
        if ($pos === false) {
            return null;
        }
        return substr($publisherId, $pos + 1);
    }

    /**
     * Check whether a workspace exists in the database.
     * @method exists
     * @static
     * @param {string} $name
     * @return {boolean}
     */
    static function exists($name)
    {
        $ws = new Streams_Workspace();
        $ws->name = $name;
        return (bool)$ws->retrieve();
    }

    /**
     * Create a workspace if it doesn't already exist.
     * @method ensure
     * @static
     * @param {string} $name
     * @param {string} [$parentName=null]
     * @return {Streams_Workspace}
     */
    static function ensure($name, $parentName = null)
    {
        $ws = new Streams_Workspace();
        $ws->name = $name;
		$ws->parentName = $parentName;
        $ws->save(true);
        return $ws;
    }

    /**
     * Ensure a workspace holds an overlay copy of a base stream, so relations
     * (including tombstones) can be written under the "base~ws" publisher.
     * Relating redirects the publisher to the workspace, and the write path
     * requires the toStream to exist there; this copies the base stream's row
     * into the workspace namespace once, if it is missing.
     * @method ensureOverlay
     * @static
     * @param {string} $basePublisherId     The publisher the base stream lives under
     * @param {string} $workspacePublisherId The "base~ws" virtual publisher
     * @param {string} $streamName
     * @param {string} [$asUserId=null]      Acting user, for the base fetch
     * @return {Streams_Stream} the overlay stream in the workspace namespace
     */
    static function ensureOverlay($basePublisherId, $workspacePublisherId, $streamName, $asUserId = null)
    {
        $row = new Streams_Stream();
        $row->publisherId = $workspacePublisherId;
        $row->name = $streamName;
        if ($existing = $row->retrieve()) {
            return $existing;
        }
        $base = Streams::fetch($asUserId, $basePublisherId, $streamName, '*', array('refetch' => true));
        $base = is_array($base) ? reset($base) : $base;
        if (!$base) {
            throw new Q_Exception_MissingRow(array(
                'table' => 'stream',
                'criteria' => "$basePublisherId/$streamName"
            ));
        }
        $s = new Streams_Stream();
        $s->publisherId = $workspacePublisherId;
        $s->name = $streamName;
        foreach (array('type','title','content','icon','attributes') as $f) {
            if (isset($base->$f)) { $s->$f = $base->$f; }
        }
        $s->readLevel  = isset($base->readLevel)  ? $base->readLevel  : 40;
        $s->writeLevel = isset($base->writeLevel) ? $base->writeLevel : 40;
        $s->adminLevel = isset($base->adminLevel) ? $base->adminLevel : 40;
        $s->save();
        return $s;
    }

    /**
     * Get all ancestors of a workspace, from immediate parent up to root.
     * @method ancestors
     * @static
     * @param {string} $name
     * @return {array} Array of Streams_Workspace objects, nearest first
     */
    static function ancestors($name)
    {
        $result = array();
        $current = $name;
        $seen = array();
        while ($current) {
            if (isset($seen[$current])) break; // cycle guard
            $seen[$current] = true;
            $ws = new Streams_Workspace();
            $ws->name = $current;
            if (!$ws->retrieve()) break;
            $result[] = $ws;
            $current = $ws->parentName;
        }
        array_shift($result); // drop the starting workspace itself
        return $result;
    }

    /**
     * The setUp() method is called the first time
     * an object of this class is constructed.
     * @method setUp
     */
    function setUp()
    {
        parent::setUp();
    }

    /**
     * Implements the __set_state method, so it can work with
     * var_export and be re-imported successfully.
     * @method __set_state
     * @static
     * @param {array} $array
     * @return {Streams_Workspace}
     */
    static function __set_state(array $array)
    {
        $result = new Streams_Workspace();
        foreach ($array as $k => $v) {
            $result->$k = $v;
        }
        return $result;
    }
}