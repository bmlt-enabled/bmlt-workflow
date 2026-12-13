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

import { as } from "./models/admin_submissions.js";
import { ao } from "./models/admin_options.js";

import {
  restore_from_backup, 
  select_dropdown_by_text, 
  click_table_row_column, 
  click_dt_button_by_index, 
  click_dialog_button_by_index, 
  get_table_row_col,
  bmltwf_admin, 
  set_language_single,
  myip
   } from "./helpers/helper.js";

import testcafe from "testcafe"; const { RequestLogger, Selector } = testcafe;

import { userVariables } from "../../.testcaferc.cjs";

fixture`admin_submissions_fixture`
.beforeEach(async (t) => {

  await restore_from_backup(bmltwf_admin, userVariables.admin_settings_page_single,userVariables.admin_restore_json,myip(),"3001","hidden");
  await set_language_single(t, "en_EN");

  await t.useRole(bmltwf_admin).navigateTo(userVariables.admin_submissions_page_single);
});

test("Approve_New_Meeting", async (t) => {
  // new meeting = row 2
  var row = 2;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  await click_dt_button_by_index(as.dt_submission_wrapper, 0);

  await t.expect(as.approve_dialog_parent.visible).eql(true);

  await t.typeText(as.approve_dialog_textarea, "I approve this request");
  // press ok button
  await click_dialog_button_by_index(as.approve_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.approve_dialog_parent.visible).eql(false);
  // await t.debug();

  var column = 8;
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).notContains('None', { timeout: 30000 })
  .expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Approved", {timeout: 30000});
});

test("Approve_Modify_Meeting", async (t) => {
  // modify meeting = row 1
  var row = 1;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  await click_dt_button_by_index(as.dt_submission_wrapper, 0);

  await t.expect(as.approve_dialog_parent.visible).eql(true);

  await t.typeText(as.approve_dialog_textarea, "I approve this request");
  // press ok button
  await click_dialog_button_by_index(as.approve_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.approve_dialog_parent.visible).eql(false);

  // const s = Selector("#dt-submission tr:nth-child(1) td:nth-child(9)");
  var column = 8;
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).notContains('None', { timeout: 30000 })
  .expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Approved", {timeout: 30000});
});

test("Approve_Close_Meeting_With_Unpublish", async (t) => {

  // set it to unpublish
  await t.navigateTo(userVariables.admin_settings_page_single);
  await ao.navigateToTab(t, 'advanced');
  await select_dropdown_by_text(ao.bmltwf_delete_closed_meetings, "Unpublish");
  await t.click(ao.submit);
  await ao.settings_updated();
  await t.navigateTo(userVariables.admin_submissions_page_single);

  // close meeting = row 0
  var row = 0;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  await click_dt_button_by_index(as.dt_submission_wrapper, 0);

  await t.expect(as.approve_close_dialog_parent.visible).eql(true);

  await t.typeText(as.approve_close_dialog_textarea, "I approve this request");
  // press ok button
  await click_dialog_button_by_index(as.approve_close_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.approve_close_dialog_parent.visible).eql(false);
  var column = 8;
  // await t.debug();
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).notContains('None', { timeout: 30000 })
  .expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Approved", {timeout: 30000});
});

test("Approve_Close_Meeting_With_Delete", async (t) => {

  // set it to delete
  await t.navigateTo(userVariables.admin_settings_page_single);
  await ao.navigateToTab(t, 'advanced');
  await select_dropdown_by_text(ao.bmltwf_delete_closed_meetings, "Delete");
  await t.click(ao.submit);
  await ao.settings_updated();
  await t.navigateTo(userVariables.admin_submissions_page_single);

  // close meeting = row 0
  var row = 0;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  await click_dt_button_by_index(as.dt_submission_wrapper, 0);
// await t.debug();

  await t.expect(as.approve_close_dialog_parent.visible).eql(true);

  await t.typeText(as.approve_close_dialog_textarea, "I approve this request");
  // press ok button
  await click_dialog_button_by_index(as.approve_close_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.approve_close_dialog_parent.visible).eql(false);
  var column = 8;
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).notContains('None', { timeout: 30000 })
  .expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Approved", {timeout: 30000});
});

test("Reject_New_Meeting", async (t) => {
  // new meeting = row 2
  var row = 2;
  await click_table_row_column(as.dt_submission, row, 0);
  // reject
  await click_dt_button_by_index(as.dt_submission_wrapper, 1);

  await t.expect(as.reject_dialog_parent.visible).eql(true);

  await t.typeText(as.reject_dialog_textarea, "I reject this request");
  // press ok button
  await click_dialog_button_by_index(as.reject_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.reject_dialog_parent.visible).eql(false);

  var column = 8;
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Rejected");
});

test("Reject_Modify_Meeting", async (t) => {
  // modify meeting = row 1
  var row = 1;
  await click_table_row_column(as.dt_submission, row, 0);
  // reject
  await click_dt_button_by_index(as.dt_submission_wrapper, 1);

  await t.expect(as.reject_dialog_parent.visible).eql(true);

  await t.typeText(as.reject_dialog_textarea, "I reject this request");
  // press ok button
  await click_dialog_button_by_index(as.reject_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.reject_dialog_parent.visible).eql(false);

  // const s = Selector("#dt-submission tr:nth-child(1) td:nth-child(9)");
  var column = 8;
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Rejected");
});

test("Reject_Close_Meeting", async (t) => {
  // close meeting = row 0
  var row = 0;
  await click_table_row_column(as.dt_submission, row, 0);
  // reject
  await click_dt_button_by_index(as.dt_submission_wrapper, 1);

  await t.expect(as.reject_dialog_parent.visible).eql(true);

  await t.typeText(as.reject_dialog_textarea, "I reject this request");
  // press ok button
  await click_dialog_button_by_index(as.reject_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.reject_dialog_parent.visible).eql(false);

  var column = 8;
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Rejected");
});

test("Multi_Line_Delete_Buttons_And_Function", async (t) => {
  // Select multiple rows (row 1 and row 2)
  await click_table_row_column(as.dt_submission, 1, 0);
  // Hold Shift and click second row for multi-selection
  await t.click(as.dt_submission.child("tbody").child(2).child(0), { modifiers: {shift:true} });
  
  // Verify that multiple rows are selected
  const selectedRows = as.dt_submission.find('tbody tr.selected');
  await t.expect(selectedRows.count).eql(2);
  
  // When multiple rows selected, only delete button should be enabled
  // approve button should be disabled
  var g = as.dt_submission_wrapper.find("button").nth(0);
  await t.expect(g.hasAttribute("disabled")).ok();
  // reject button should be disabled
  g = as.dt_submission_wrapper.find("button").nth(1);
  await t.expect(g.hasAttribute("disabled")).ok();
  // correspondence button should be disabled
  g = as.dt_submission_wrapper.find("button").nth(2);
  await t.expect(g.hasAttribute("disabled")).ok();
  // quickedit button should be disabled
  g = as.dt_submission_wrapper.find("button").nth(3);
  await t.expect(g.hasAttribute("disabled")).ok();
  // delete button should be enabled
  g = as.dt_submission_wrapper.find("button").nth(4);
  await t.expect(g.hasAttribute("disabled")).notOk();
  
  // Click delete button to open multi-delete dialog
  await click_dt_button_by_index(as.dt_submission_wrapper, 4);
  
  // Multi-delete dialog should be visible
  await t.expect(as.multi_delete_dialog_parent.visible).eql(true);
  
  // Dialog should show count of 2 submissions
  await t.expect(as.multi_delete_count.innerText).contains("2");
  
  // Click OK to confirm deletion
  await click_dialog_button_by_index(as.multi_delete_dialog_parent, 1);
  
  // Dialog should close
  await t.expect(as.multi_delete_dialog_parent.visible).eql(false);
  
  // Wait for table to reload and verify submissions are deleted
  await t.wait(2000);
});

test("Submission_Buttons_Active_correctly", async (t) => {
  // new meeting = row 2
  var row = 2;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  var g = as.dt_submission_wrapper.find("button").nth(0);
  await t.expect(g.hasAttribute("disabled")).notOk();
  // reject
  g = as.dt_submission_wrapper.find("button").nth(1);
  await t.expect(g.hasAttribute("disabled")).notOk();
  // quickedit
  g = as.dt_submission_wrapper.find("button").nth(3);
  await t.expect(g.hasAttribute("disabled")).notOk();

  // change meeting = row 1
  var row = 1;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  g = as.dt_submission_wrapper.find("button").nth(0);
  await t.expect(g.hasAttribute("disabled")).notOk();
  // reject
  g = as.dt_submission_wrapper.find("button").nth(1);
  await t.expect(g.hasAttribute("disabled")).notOk();
  // quickedit
  g = as.dt_submission_wrapper.find("button").nth(3);
  await t.expect(g.hasAttribute("disabled")).notOk();

  // close meeting = row 0
  var row = 0;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  g = as.dt_submission_wrapper.find("button").nth(0);
  await t.expect(g.hasAttribute("disabled")).notOk();
  // reject
  g = as.dt_submission_wrapper.find("button").nth(1);
  await t.expect(g.hasAttribute("disabled")).notOk();
  // quickedit
  g = as.dt_submission_wrapper.find("button").nth(3);
  await t.expect(g.hasAttribute("disabled")).ok();

  // reject a request then we check the buttons again
  var row = 0;
  await click_table_row_column(as.dt_submission, row, 0);
  await click_table_row_column(as.dt_submission, row, 0);
  // reject
  await click_dt_button_by_index(as.dt_submission_wrapper, 1);

  await t.expect(as.reject_dialog_parent.visible).eql(true);

  await t.typeText(as.reject_dialog_textarea, "I reject this request");
  // press ok button
  await click_dialog_button_by_index(as.reject_dialog_parent, 1);
  // dialog closes after ok button
  await t.expect(as.reject_dialog_parent.visible).eql(false);

  var column = 8;
  await t.expect(as.dt_submission.child("tbody").child(row).child(column).innerText).eql("Rejected");

  // rejected request has no approve, reject, quickedit
  // close meeting = row 0
  var row = 0;
  await click_table_row_column(as.dt_submission, row, 0);
  // approve
  g = as.dt_submission_wrapper.find("button").nth(0);
  await t.expect(g.hasAttribute("disabled")).ok();
  // reject
  g = as.dt_submission_wrapper.find("button").nth(1);
  await t.expect(g.hasAttribute("disabled")).ok();
  // quickedit
  g = as.dt_submission_wrapper.find("button").nth(3);
  await t.expect(g.hasAttribute("disabled")).ok();
});

test('Quickedit_New_Meeting', async t => {

await t.useRole(bmltwf_admin);

    // new meeting = row 2
    var row = 2;
    await click_table_row_column(as.dt_submission,row,0);
    // quickedit
    await click_dt_button_by_index(as.dt_submission_wrapper,3);

    await t
    .expect(as.quickedit_dialog_parent.visible).eql(true)

    // '{"name":"my test meeting",
    // "startTime":"10:40",
    // "duration":"04:30",
    // "location_text":"my location",
    // "location_street":"110 avoca st",
    // "location_info":"info",
    // "location_municipality":"Randwick",
    // "location_province":"NSW",
    // "location_postal_code_1":"2031",
    // "day":"4",
    // "serviceBodyId":1009,
    // "formatIds":"2,5",
    // "contact_number":"12345",
    // "group_relationship":"Group Member",
    // "add_contact":"yes",
    // "additional_info":"some extra info",
    // "virtual_meeting_additional_info":"Zoom ID 83037287669 Passcode: testing",
    // "phone_meeting_number":"12345",
    // "virtual_meeting_link":"https:\\\/\\\/us02web.zoom.us\\\/j\\\/83037287669?pwd=OWRRQU52ZC91TUpEUUExUU40eTh2dz09",
    // "starter_kit_required":"no",
    // "venueType":3}',
    .expect(as.quickedit_name.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_name.value).eql("my test meeting")
    .expect(as.quickedit_startTime.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_startTime.value).eql("10:40")
    .expect(as.quickedit_day.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_day.value).eql("4")
    .expect(as.quickedit_duration_hours.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_duration_hours.value).eql("04")
    .expect(as.quickedit_duration_minutes.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_duration_minutes.value).eql("30")
    .expect(as.quickedit_virtual_meeting_additional_info.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_virtual_meeting_additional_info.value).eql("Zoom ID 83037287669 Passcode: testing")
    .expect(as.quickedit_phone_meeting_number.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_phone_meeting_number.value).eql("12345")
    .expect(as.quickedit_virtual_meeting_link.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_virtual_meeting_link.value).eql("https://us02web.zoom.us/j/83037287669?pwd=OWRRQU52ZC91TUpEUUExUU40eTh2dz09")
    .expect(as.quickedit_additional_info.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_additional_info.value).eql("some extra info")
    .expect(as.quickedit_venueType.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_venueType.value).eql("3")
    .expect(as.quickedit_location_text.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_location_text.value).eql("my location")
    .expect(as.quickedit_location_street.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_location_street.value).eql("110 avoca st")
    .expect(as.quickedit_location_info.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_location_info.value).eql("info")
    .expect(as.quickedit_location_municipality.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_location_municipality.value).eql("Randwick")
    .expect(as.quickedit_location_province.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_location_province.value).eql("NSW")
    .expect(as.quickedit_location_postal_code_1.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_location_postal_code_1.value).eql("2031")
    // we dont have sub province or nation visible so these should not be shown
    .expect(as.quickedit_location_sub_province.visible).eql(false)
    .expect(as.quickedit_location_nation.visible).eql(false)
});

test('Quickedit_Change_Meeting', async t => {

  await t.useRole(bmltwf_admin);

    // change meeting = row 1
    var row = 1;
    await click_table_row_column(as.dt_submission,row,0);
    // quickedit
    await click_dt_button_by_index(as.dt_submission_wrapper,3);

    await t
    .expect(as.quickedit_dialog_parent.visible).eql(true)
    // changes_requested: '{
    // "name":"update",
    // "original_name":"2nd Chance Group",
    // "original_startTime":"18:30:00",
    // "original_duration":"01:30:00",
    // "location_text":"update location",
    // "original_location_street":"360 Warren Street",
    // "original_location_municipality":"Hudson",
    // "original_location_province":"NY",
    // "original_location_nation":"US",
    // "original_location_sub_province":"Columbia",
    // "original_day":"3",
    // "original_serviceBodyId":"1009",
    // "original_formatIds":"3,17,36",
    // "original_venueType":"1",
    // "contact_number":"12345",
    // "group_relationship":"Group Member",
    // "add_contact":"yes",
    // "additional_info":"please action asap"}',

    // these changed
    .expect(as.quickedit_name.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_name.value).eql("update")
    .expect(as.quickedit_additional_info.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_additional_info.value).eql("please action asap")
    .expect(as.quickedit_location_text.hasClass("bmltwf-changed")).ok()
    .expect(as.quickedit_location_text.value).eql("update location")
    // these didnt change
    .expect(as.quickedit_startTime.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_day.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_duration_hours.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_duration_minutes.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_virtual_meeting_additional_info.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_phone_meeting_number.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_virtual_meeting_link.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_venueType.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_location_street.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_location_info.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_location_municipality.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_location_province.hasClass("bmltwf-changed")).notOk()
    .expect(as.quickedit_location_postal_code_1.hasClass("bmltwf-changed")).notOk()
    // we dont have sub province or nation visible so these should not be shown
    .expect(as.quickedit_location_sub_province.visible).eql(false)
    .expect(as.quickedit_location_nation.visible).eql(false)
  });


test('Quickedit_States_Dropdowns', async t => {
  await restore_from_backup(bmltwf_admin, userVariables.admin_settings_page_single,userVariables.admin_restore_json,myip(),"3003","display");
  await set_language_single(t, "en_EN");
  await t.navigateTo(userVariables.admin_submissions_page_single);
  // change meeting = row 1
  var row = 1;
  await click_table_row_column(as.dt_submission,row,0);
  // quickedit
  await click_dt_button_by_index(as.dt_submission_wrapper,3);
  await t
  .expect(as.quickedit_dialog_parent.visible).eql(true)
  .expect(as.quickedit_location_sub_province.hasClass("bmltwf-changed")).notOk()
  .expect(as.quickedit_location_sub_province.value).eql("Columbia")
  .expect(as.quickedit_location_province.hasClass("bmltwf-changed")).notOk()
  .expect(as.quickedit_location_province.value).eql("NY")
  // make sure they are select dropdowns
  .expect(as.quickedit_location_sub_province_select.exists).eql(true)
  .expect(as.quickedit_location_province_select.exists).eql(true)
  // make sure sub province is even showing up
  .expect(as.quickedit_location_sub_province.visible).eql(true)

});

const submissionslogger = RequestLogger(/bmltwf\/v1\/submissions\/93$/,
{
  logRequestBody: true,
  logRequestHeaders: true,
  stringifyRequestBody: true,
  method: 'PATCH'
}
);

test('Quickedit_Saves_No_Changes_Correctly', async t => {

    // new meeting = row 2
    var row = 2;
    await click_table_row_column(as.dt_submission,row,0);
    // quickedit
    await click_dt_button_by_index(as.dt_submission_wrapper,3);

    await t
    .expect(as.quickedit_dialog_parent.visible).eql(true)
    await t.click(as.quickedit_dialog_parent.find("button.ui-corner-all").nth(2))
    .wait(1000);
    var f = JSON.parse(submissionslogger.requests[0].request.body.toString());
    // console.log(f.changes_requested.name);
    await t.expect(f.changes_requested.name).eql("my test meeting");

}).requestHooks(submissionslogger);

const submissions2logger = RequestLogger(/bmltwf\/v1\/submissions\/94$/,
{
  logRequestBody: true,
}
);

test('Quickedit_Hides_Virtual_Meeting_Publish', async t => {

  // change meeting = row 1
  var row = 1;
  await click_table_row_column(as.dt_submission,row,0);
  // quickedit
  await click_dt_button_by_index(as.dt_submission_wrapper,3);

  await t
  .expect(as.quickedit_dialog_parent.visible).eql(true)
  .expect(as.quickedit_virtualna_published.visible).eql(false)
  await t.click(as.quickedit_dialog_parent.find("button.ui-corner-all").nth(2))
  .wait(1000);

  var f = JSON.parse(submissions2logger.requests[0].request.body.toString());
  await t.expect(f.changes_requested.virtualna_published).typeOf("undefined");

}).requestHooks(submissions2logger);

const submissions1logger = RequestLogger(/bmltwf\/v1\/submissions\/93$/,
{
logRequestBody: true,
}
);

test('Quickedit_Saves_Changes_Correctly', async t => {

    // new meeting = row 2
    var row = 2;
    await click_table_row_column(as.dt_submission,row,0);
    // quickedit
    await click_dt_button_by_index(as.dt_submission_wrapper,3);

    await t
    .expect(as.quickedit_dialog_parent.visible).eql(true)
    .typeText(as.quickedit_location_info,'garbage', {replace: true})
    .typeText(as.quickedit_virtual_meeting_additional_info,'meetinginfo', {replace: true})
    .typeText(as.quickedit_virtual_meeting_link,'meetinglink', {replace: true})
    await t.click(as.quickedit_dialog_parent.find("button.ui-corner-all").nth(2))
    .wait(1000);

    var f = JSON.parse(submissions1logger.requests[0].request.body.toString());
    // console.log(f.changes_requested);
    await t.expect(f.changes_requested.location_info).eql("garbage")
    .expect(f.changes_requested.virtual_meeting_additional_info).eql("meetinginfo")
    .expect(f.changes_requested.virtual_meeting_link).eql("meetinglink");

}).requestHooks(submissions1logger);

const commentsLogger = RequestLogger(/bmltwf\/v1\/submissions\/93$/,
{
  logRequestBody: true,
}
);

test('Quickedit_Comments_Field_Editable', async t => {
  // new meeting = row 2
  var row = 2;
  await click_table_row_column(as.dt_submission, row, 0);
  // quickedit
  await click_dt_button_by_index(as.dt_submission_wrapper, 3);

  await t
    .expect(as.quickedit_dialog_parent.visible).eql(true)
    .expect(as.quickedit_comments.visible).eql(true)
    .expect(as.quickedit_comments.value).eql('Test meeting comments for new meeting')
    .expect(as.quickedit_comments.hasAttribute('disabled')).notOk()
    .typeText(as.quickedit_comments, 'Updated comments via quickedit', {replace: true})
    .click(as.quickedit_dialog_parent.find("button.ui-corner-all").nth(2))
    .wait(1000);

  var f = JSON.parse(commentsLogger.requests[0].request.body.toString());
  await t.expect(f.changes_requested.comments).eql('Updated comments via quickedit');

}).requestHooks(commentsLogger);

test("Approve_New_Meeting_Geocoding", async (t) => {

  // new meeting = row 2
  var row = 2;
  await click_table_row_column(as.dt_submission, row, 0);

  // quickedit
  await click_dt_button_by_index(as.dt_submission_wrapper,3);
  // geocode div should be visible
  await t.expect(as.optional_auto_geocode_enabled.visible).eql(true)

  // check the geocode button is enabled
  await t.expect((as.quickedit_dialog_parent).find("button.ui-corner-all").nth(1).hasAttribute("disabled")).notOk();
});

const formatIdsLogger = RequestLogger(/bmltwf\/v1\/submissions\/93$/,
{
  logRequestBody: true,
}
);

test('Quickedit_JSON_Format_Validation', async t => {
  // Select a meeting and open quickedit
  const row = 2; // new meeting
  await click_table_row_column(as.dt_submission, row, 0);
  await click_dt_button_by_index(as.dt_submission_wrapper, 3);
  
  // Make some changes to ensure fields are marked as changed
  await t
    .expect(as.quickedit_dialog_parent.visible).eql(true)
    // Change format IDs to test array handling
    .click(as.quickedit_formatIds)
    .click(Selector('li[id^="select2-quickedit_formatIds-result"]').withText('(B)-Beginners'))
    .click(as.quickedit_formatIds)
    .click(Selector('li[id^="select2-quickedit_formatIds-result"]').withText('(C)-Closed'))
    .click(as.quickedit_formatIds)
    .click(Selector('li[id^="select2-quickedit_formatIds-result"]').withText('(D)-Discussion'))
       // Change time fields to test HH:MM format
    .click(as.quickedit_startTime)
    .pressKey('ctrl+a delete')
    .typeText(as.quickedit_startTime, '14:30:00')
    .click(as.quickedit_duration_hours)
    .click(Selector('option').withText('2'))
    .click(as.quickedit_duration_minutes)
    .click(Selector('option').withText('45'))
    // Save the changes
    .click(as.quickedit_dialog_parent.find("button.ui-corner-all").nth(2))
    .wait(1000);
  
  // Get the request that was sent
  const requestBody = JSON.parse(formatIdsLogger.requests[0].request.body.toString());
  
  // Validate the JSON format
  await t
    // Check that formatIds is an array of integers
    .expect(Array.isArray(requestBody.changes_requested.formatIds)).ok('formatIds should be an array')
    .expect(requestBody.changes_requested.formatIds.every(id => Number.isInteger(id))).ok('formatIds should contain only integers')
    // Check that duration is in HH:MM format (no seconds)
    .expect(requestBody.changes_requested.duration).match(/^\d{2}:\d{2}$/, 'duration should be in HH:MM format')
    // Check that startTime is in HH:MM format (no seconds)
    .expect(requestBody.changes_requested.startTime).match(/^\d{2}:\d{2}$/, 'startTime should be in HH:MM format');
}).requestHooks(formatIdsLogger);
test("DataTable_Search_Functionality", async (t) => {
  // Wait for the datatable to load
  await t.wait(2000);
  
  // Test search by submitter name
  await t
    .typeText(as.dt_submission_search_input, 'first l', { replace: true })
    .wait(2000); // Wait for server-side search to complete
  
  // Verify that only matching results are shown
  const tableRows = as.dt_submission.find('tbody tr');
  await t.expect(tableRows.count).gte(1);
  
  // Check that the visible row contains the search term
  await t.expect((await get_table_row_col(as.dt_submission, 0, 1)).innerText).contains('first l');
  
  // Clear search and test search by email
  await t
    .typeText(as.dt_submission_search_input, 'test@example.com', { replace: true })
    .wait(2000);
  
  // Verify email search works
  await t.expect((await get_table_row_col(as.dt_submission, 0, 2)).innerText).contains('test@example.com');
  
  // Test search by change ID
  await t
    .typeText(as.dt_submission_search_input, '94', { replace: true })
    .wait(2000);
  
  // Verify change ID search works
  await t.expect((await get_table_row_col(as.dt_submission, 0, 0)).innerText).contains('94');
  
  // Clear search to show all results
  await t
    .selectText(as.dt_submission_search_input)
    .pressKey('delete')
    .wait(2000);
  
  // Verify all results are shown again
  await t.expect(tableRows.count).gte(3);
});
// Regression guard for the Quick Edit "required" markers. The optional location
// field labels are quickedit-prefixed (e.g. #quickedit_location_sub_province_label);
// admin_submissions.js previously appended the "*" marker to the non-prefixed ids,
// so the required marker never rendered when a field was set to "displayrequired".
fixture`admin_submissions_required_markers_fixture`
.beforeEach(async (t) => {
  // sub_province set to "displayrequired" via the restore helper's subprovince arg
  await restore_from_backup(bmltwf_admin, userVariables.admin_settings_page_single, userVariables.admin_restore_json, myip(), "3001", "displayrequired");
  await set_language_single(t, "en_EN");
  await t.useRole(bmltwf_admin).navigateTo(userVariables.admin_submissions_page_single);
});

test("Quickedit_Displayrequired_Field_Shows_Required_Marker", async (t) => {
  // open quick edit on the new meeting row
  var row = 2;
  await click_table_row_column(as.dt_submission, row, 0);
  await click_dt_button_by_index(as.dt_submission_wrapper, 3);
  await t.expect(as.quickedit_dialog_parent.visible).eql(true);

  // the required marker must render on the correct (quickedit-prefixed) label
  await t
    .expect(as.quickedit_location_sub_province_label.find(".bmltwf-required-field").exists).ok()
    .expect(as.quickedit_location_sub_province_label.find(".bmltwf-required-field").count).eql(1);
});
