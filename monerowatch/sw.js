/* Retires the service worker of the old MoneroWatch address, so installed
   copies stop serving the cached app and follow the redirect to /blockheight-xmr/. */
"use strict";

self.addEventListener("install", function () {
	self.skipWaiting();
});

self.addEventListener("activate", function (e) {
	e.waitUntil(
		caches
			.keys()
			.then(function (keys) {
				return Promise.all(
					keys
						.filter(function (k) {
							return k.indexOf("monerowatch-") === 0;
						})
						.map(function (k) {
							return caches.delete(k);
						})
				);
			})
			.then(function () {
				return self.registration.unregister();
			})
	);
});
