<?php
// Copyright (C) 2022 nigel.bmlt@gmail.com
// 
// This file is part of bmlt-workflow.
// 
// bmlt-workflow is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
// 
// bmlt-workflow is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
// 
// You should have received a copy of the GNU General Public License
// along with bmlt-workflow.  If not, see <http://www.gnu.org/licenses/>.

if ((!defined('ABSPATH')&&(!defined('BMLTWF_RUNNING_UNDER_PHPUNIT')))) exit; // die if being called directly

use bmltwf\BMLTWF_Debug;

$active_tab = isset($_GET['tab']) ? $_GET['tab'] : 'bmlt-config';

$bmltwf_submitter_email_template_default = file_get_contents(BMLTWF_PLUGIN_DIR . 'templates/default_submitter_email_template.html');
$bmltwf_fso_email_template_default = file_get_contents(BMLTWF_PLUGIN_DIR . 'templates/default_fso_email_template.html');
$bmltwf_correspondence_submitter_email_template_default = file_get_contents(BMLTWF_PLUGIN_DIR . 'templates/default_correspondence_submitter_email_template.html');
$bmltwf_correspondence_admin_email_template_default = file_get_contents(BMLTWF_PLUGIN_DIR . 'templates/default_correspondence_admin_email_template.html');
$bmltwf_admin_notification_email_template_default = file_get_contents(BMLTWF_PLUGIN_DIR . 'templates/default_admin_notification_email_template.html');

echo '<div style="position:absolute; top:0; left:-500px;"><textarea rows="1" cols="2" id="bmltwf_submitter_email_template_default">' . esc_textarea($bmltwf_submitter_email_template_default) . '</textarea></div>';
echo '<div style="position:absolute; top:0; left:-500px;"><textarea rows="1" cols="2" id="bmltwf_fso_email_template_default">' . esc_textarea($bmltwf_fso_email_template_default) . '</textarea></div>';
echo '<div style="position:absolute; top:0; left:-500px;"><textarea rows="1" cols="2" id="bmltwf_correspondence_submitter_email_template_default">' . esc_textarea($bmltwf_correspondence_submitter_email_template_default) . '</textarea></div>';
echo '<div style="position:absolute; top:0; left:-500px;"><textarea rows="1" cols="2" id="bmltwf_correspondence_admin_email_template_default">' . esc_textarea($bmltwf_correspondence_admin_email_template_default) . '</textarea></div>';
echo '<div style="position:absolute; top:0; left:-500px;"><textarea rows="1" cols="2" id="bmltwf_admin_notification_email_template_default">' . esc_textarea($bmltwf_admin_notification_email_template_default) . '</textarea></div>';
echo '<div class="bmltwf_banner"></div>';

wp_nonce_field('wp_rest', '_wprestnonce');
echo '<hr class="bmltwf-error-message">';

echo '<div class="wrap">';
echo '<div class="card">';
echo '<h3>' . esc_html__('Support the BMLT Project', 'bmlt-workflow') . '</h3>';
echo '<p>' . esc_html__('BMLT Workflow is built and maintained by volunteers. Your donations help cover hosting, content delivery, and the other services that keep BMLT tools free for everyone who uses them.', 'bmlt-workflow') . '</p>';
echo '<p><a href="' . esc_url(BMLTWF_DONATE_URL) . '" target="_blank" rel="noopener noreferrer" class="button button-primary">' . esc_html__('Donate', 'bmlt-workflow') . '</a></p>';
echo '</div>';
echo '<h5 align="right">';
echo __( 'Plugin Version ', 'bmlt-workflow');
echo BMLTWF_PLUGIN_VERSION;
echo '</h5>';
echo '<p><h4 align="center">';
echo __( 'For BMLT Workflow plugin issues, bugs or suggestions please raise them at','bmlt-workflow');
echo ' <a href="https://github.com/bmlt-enabled/bmlt-workflow/issues">GitHub Issues</a>';
echo __(' or chat to us on bmlt-enabled slack, <b>#wordpress-bmlt-workflow</b>!','bmlt-workflow');
echo '<br>';
echo __('Plugin documentation can be found at','bmlt-workflow');
echo ' <a href="https://github.com/bmlt-enabled/bmlt-workflow/wiki">GitHub Wiki</a></h4>';

// Tab navigation
echo '<h2 class="nav-tab-wrapper">';
echo '<a href="?page=bmltwf-options&tab=bmlt-config" class="nav-tab ' . ($active_tab == 'bmlt-config' ? 'nav-tab-active' : '') . '">' . __('BMLT Configuration', 'bmlt-workflow') . '</a>';
echo '<a href="?page=bmltwf-options&tab=form-settings" class="nav-tab ' . ($active_tab == 'form-settings' ? 'nav-tab-active' : '') . '">' . __('Form Settings', 'bmlt-workflow') . '</a>';
echo '<a href="?page=bmltwf-options&tab=email-templates" class="nav-tab ' . ($active_tab == 'email-templates' ? 'nav-tab-active' : '') . '">' . __('Email Templates', 'bmlt-workflow') . '</a>';
echo '<a href="?page=bmltwf-options&tab=advanced" class="nav-tab ' . ($active_tab == 'advanced' ? 'nav-tab-active' : '') . '">' . __('Advanced', 'bmlt-workflow') . '</a>';
echo '</h2>';

echo '<form id="bmltwf_options_form" method="post" action="options.php">';
settings_errors();
settings_fields('bmltwf-settings-group');

// Display all tab content but hide inactive tabs
echo '<div id="bmlt-config-tab" class="tab-content" style="display: ' . ($active_tab == 'bmlt-config' ? 'block' : 'none') . '">';
do_settings_sections('bmltwf-bmlt-config');
echo '</div>';

echo '<div id="form-settings-tab" class="tab-content" style="display: ' . ($active_tab == 'form-settings' ? 'block' : 'none') . '">';
do_settings_sections('bmltwf-form-settings');
echo '</div>';

echo '<div id="email-templates-tab" class="tab-content" style="display: ' . ($active_tab == 'email-templates' ? 'block' : 'none') . '">';
do_settings_sections('bmltwf-email-templates');
echo '</div>';

echo '<div id="advanced-tab" class="tab-content" style="display: ' . ($active_tab == 'advanced' ? 'block' : 'none') . '">';
do_settings_sections('bmltwf-advanced');
echo '</div>';

submit_button();

echo '</form></div>';
?>

<div id="bmltwf_bmlt_configuration_dialog" class="hidden" style="max-width:800px">
    <div class="options_dialog_bmltwf_error_message"></div>
    <br>
    <div class="options_dialog_bmltwf_info_text">
        <br><?php echo __( 'Enter your BMLT Root Server address, and a BMLT Root Server username and password.', 'bmlt-workflow' ); ?>
        <br>
        <br>
    </div>

    <br><label for="bmltwf_bmlt_server_address"><b><?php echo __( 'BMLT Root Server Address', 'bmlt-workflow' ); ?>:</b></label>
    <input type="url" size="50" id="bmltwf_bmlt_server_address" name="bmltwf_bmlt_server_address" value="<?php echo esc_url_raw(get_option('bmltwf_bmlt_server_address')) ?>" />
    <div id="bmltwf_bmlt_server_address_test_yes" style="display: inline-block;" ><span class="dashicons dashicons-yes-alt" style="color: cornflowerblue;"></span></div>
    <div id="bmltwf_bmlt_server_address_test_no" style="display: inline-block;" ><span class="dashicons dashicons-no" style="color: red;"></span></div>
    <br><label for="bmltwf_bmlt_username"><b><?php echo __( 'Username', 'bmlt-workflow' ); ?>:</b></label>
    <input type="text" size="50" id="bmltwf_bmlt_username" name="bmltwf_bmlt_username" value="<?php echo esc_attr(get_option('bmltwf_bmlt_username')) ?>" />

    <br><label for="bmltwf_bmlt_password"><b><?php echo __( 'Password', 'bmlt-workflow' ); ?>:</b></label>
    <input type="password" size="50" id="bmltwf_bmlt_password" name="bmltwf_bmlt_password" />
    <div id="bmltwf_bmlt_login_test_yes" style="display: inline-block; vertical-align: middle" ><span class="dashicons dashicons-yes-alt" style="color: cornflowerblue;"></span></div>
    <div id="bmltwf_bmlt_login_test_no" style="display: inline-block; vertical-align: middle" ><span class="dashicons dashicons-no" style="color: red;"></span></div>

    <br><br>
    <div class="options_dialog_bmltwf_info_text">
        <br><?php echo __( 'The BMLT root server username and password is used to action meeting approvals/rejections as well as perform any BMLT related actions on the Wordpress users behalf.', 'bmlt-workflow' ); ?>
        <br><br><?php echo __( 'This user must be configured as a service body administrator and have access within the BMLT Root Server to edit all service bodies that are used in BMLTWF form submissions.', 'bmlt-workflow' ); ?>
        <br>
        <br><?php echo __( 'The server address is the full URL to your BMLT Root Server installation. For example: <code>https://na.test.zzz/main_server/</code>', 'bmlt-workflow' ); ?>
        <br>
        <br>
    </div>
</div>

<div id="bmltwf_restore_warning_dialog" class="hidden" style="max-width:800px">
    <div class="options_dialog_bmltwf_error_message"></div>
    <br>
    <div class="options_dialog_bmltwf_warning_text">
        <br><?php echo __( 'WARNING: If you proceed with the restore, your existing plugin configuration, including submissions, settings and service bodies will be removed.', 'bmlt-workflow' ); ?>
        <br><br><b>Note:</b> <?php echo __( 'this only affects the plugin configuration within Wordpress. Nothing outside of this, particularly any BMLT configuration, will be touched.', 'bmlt-workflow' ); ?>
        <br><br><?php echo __( 'Are you sure you wish to do this?', 'bmlt-workflow' ); ?>
        <br><br>
    </div>
    
<div id="bmltwf_bmlt_change_server_warning_dialog" class="hidden" style="max-width:800px">
<div class="options_dialog_bmltwf_warning_text">

    <br><?php echo __( 'WARNING: Changing the BMLT Root Server settings will remove your service body configuration and existing submissions within the plugin.', 'bmlt-workflow' ); ?>
    <br><br><?php echo __( 'Use the BACKUP option before pressing Ok if you do not wish to lose your submissions.', 'bmlt-workflow' ); ?>
    <br><br><?php echo __( 'If you press Ok, your service bodies, service body permissions and ALL SUBMISSIONS will be removed.', 'bmlt-workflow' ); ?>
    <br><br><b>Note:</b> <?php echo __( 'this only affects the plugin configuration within Wordpress. Nothing outside of this, particularly any BMLT configuration, will be touched.', 'bmlt-workflow' ); ?>
    <br><br>
    <br><br><?php echo __( 'Are you sure you wish to do this?', 'bmlt-workflow' ); ?>
    <br><br>
    <label for="yesimsure"><?php echo __( "Yes I'm sure!", 'bmlt-workflow' ); ?></label>
    <input type="checkbox" id="yesimsure" name="yesimsure">
    <br><br>
    <div>

</div>