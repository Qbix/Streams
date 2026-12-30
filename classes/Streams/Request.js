/**
 * Class representing request rows.
 *
 * @module Streams
 */
var Q = require('Q');
var Db = Q.require('Db');

/**
 * Class representing 'Request' rows in the 'Streams' database
 * <br/>stored primarily on publisherId's Qbix server
 * @namespace Streams
 * @class Request
 * @extends Base.Streams.Request
 * @constructor
 * @param fields {object} The fields values to initialize table row as
 * an associative array of `{column: value}` pairs
 */
function Streams_Request (fields) {

	// Run constructors of mixed in objects
	Streams_Request.constructors.apply(this, arguments);

	/*
	 * Add any privileged methods to the model class here.
	 * Public methods should probably be added further below.
	 * If file 'Request.js.inc' exists, its content is included
	 * * * */

	/* * * */
}

Q.mixin(Streams_Request, Q.require('Base/Streams/Request'));

/*
 * Add any public methods here by assigning them to Streams_Request.prototype
 */

 /**
  * The setUp() method is called the first time
  * an object of this class is constructed.
  * @method setUp
  */
 Streams_Request.prototype.setUp = function () {
 	// put any code here
 	// overrides the Base class
 };

/**
 * @method getAllExtras
 * @return {Object} All extras set in this request
 */
Streams_Request.prototype.getAllExtras = function () {
	return this.fields.extra ? JSON.parse(this.fields.extra) : {};
};

/**
 * @method getExtra
 * @param {String} name The name of the extra to get
 * @param {mixed} [defaultValue] The value to return if the extra is missing
 * @return {mixed}
 */
Streams_Request.prototype.getExtra = function (name, defaultValue) {
	var extras = this.getAllExtras();
	return name in extras ? extras[name] : defaultValue;
};

/**
 * @method setExtra
 * @param {String|Object} name The name of the extra to set, or an object of them
 * @param {mixed} [value] The value to set the extra to
 */
Streams_Request.prototype.setExtra = function (name, value) {
	var extras = this.getAllExtras();
	if (Q.isPlainObject(name)) {
		Q.extend(extras, name);
	} else {
		extras[name] = value;
	}
	this.fields.extra = JSON.stringify(extras);
};

/**
 * @method clearExtra
 * @param {String} name
 */
Streams_Request.prototype.clearExtra = function (name) {
	var extras = this.getAllExtras();
	delete extras[name];
	this.fields.extra = JSON.stringify(extras);
};

module.exports = Streams_Request;