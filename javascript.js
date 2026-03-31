function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1'); // Change to your sheet name
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(), data.name, data.email, data.phone || '', data.address || '', data.membershipType || '', data.message || '']);
  return ContentService.createTextOutput('Success').setMimeType(ContentService.MimeType.TEXT);
}