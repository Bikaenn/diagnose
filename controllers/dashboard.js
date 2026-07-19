'use strict';

const winston = require.main.require('winston');

exports.render = async function (req, res) {
	winston.info('[Kapitalia] dashboard.render called, uid=' + req.uid);
	res.send('<h1>Kapitalia Dashboard – Routing funktioniert!</h1><p>uid: ' + req.uid + '</p>');
};
