<?php
/**
 * @module Streams
 */
/**
 * Class representing 'Request' rows in the 'Streams' database
 * You can create an object of this class either to
 * access its non-static methods, or to actually
 * represent a request row in the Streams database.
 *
 * @class Streams_Request
 * @extends Base_Streams_Request
 */
class Streams_Request extends Base_Streams_Request
{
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
	 * Whether it is still waiting for an answer
	 * @method isPending
	 * @return {boolean}
	 */
	function isPending()
	{
		if ($this->state !== 'pending') {
			return false;
		}
		if (empty($this->expireTime)) {
			return true;
		}
		$db = self::db();
		return $db->fromDateTime($this->expireTime) > $db->getCurrentTimestamp();
	}

	/**
	 * @method getAllExtras
	 * @return {array} All extras set in this request
	 */
	function getAllExtras()
	{
		return empty($this->extra)
			? array()
			: json_decode($this->extra, true);
	}

	/**
	 * @method getExtra
	 * @param {string} $extraName The name of the extra to get
	 * @param {mixed} $default The value to return if the extra is missing
	 * @return {mixed}
	 */
	function getExtra($extraName, $default = null)
	{
		$extras = $this->getAllExtras();
		return isset($extras[$extraName]) ? $extras[$extraName] : $default;
	}

	/**
	 * @method setExtra
	 * @param {string|array} $extraName The name of the extra to set,
	 *  or an array of $extraName => $extraValue pairs
	 * @param {mixed} [$value] The value to set the extra to
	 * @return {Streams_Request}
	 */
	function setExtra($extraName, $value = null)
	{
		$extras = $this->getAllExtras();
		if (is_array($extraName)) {
			foreach ($extraName as $k => $v) {
				$extras[$k] = $v;
			}
		} else {
			$extras[$extraName] = $value;
		}
		$this->extra = Q::json_encode($extras, Q::JSON_FORCE_OBJECT);
		return $this;
	}

	/**
	 * @method clearExtra
	 * @param {string} $extraName
	 * @return {Streams_Request}
	 */
	function clearExtra($extraName)
	{
		$extras = $this->getAllExtras();
		unset($extras[$extraName]);
		$this->extra = Q::json_encode($extras, Q::JSON_FORCE_OBJECT);
		return $this;
	}

	/**
	 * Implements the __set_state method, so it can work with
	 * with var_export and be re-imported successfully.
	 * @method __set_state
	 * @param {array} $array
	 * @return {Streams_Request} Class instance
	 */
	static function __set_state(array $array) {
		$result = new Streams_Request();
		foreach($array as $k => $v)
			$result->$k = $v;
		return $result;
	}
};