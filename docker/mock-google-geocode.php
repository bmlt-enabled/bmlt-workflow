<?php
/*
 * Plugin Name: BMLTWF test - mock Google geocoding
 * Description: Test-only. Reroutes server-side Google Geocoding API calls to a mock
 * endpoint. The Google key served by the mock BMLT server is IP-restricted, so
 * direct lookups fail from CI runners. Installed by sync-plugin.sh only when
 * BMLTWF_MOCK_GEOCODE_URL is set; never shipped with the plugin.
 */

// Base URL of the mock (e.g. http://bmltmock:3010); Google's path and query are kept.
define('BMLTWF_MOCK_GEOCODE_URL', '__BMLTWF_MOCK_GEOCODE_URL__');

add_filter('pre_http_request', function ($preempt, $args, $url) {
    $google = 'https://maps.googleapis.com';
    if (strpos($url, $google . '/maps/api/geocode/json') !== 0) {
        return $preempt;
    }
    return wp_remote_get(rtrim(BMLTWF_MOCK_GEOCODE_URL, '/') . substr($url, strlen($google)), array('headers' => array('Accept' => 'application/json')));
}, 10, 3);
