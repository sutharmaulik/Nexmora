/**
 * Saves images sent by the Nexmora admin panel into your Google Drive.
 * Paste this into https://script.google.com and deploy as a Web app
 * (Execute as: Me, Who has access: Anyone). See GOOGLE_DRIVE_SETUP.md.
 */

// Only these admin logins may upload. Must match the email you sign in to the admin panel with.
var ADMIN_EMAILS = ["nexmoraengineering@gmail.com"];

// Public web key of the Firebase project that handles admin sign-in.
var FIREBASE_API_KEY = "AIzaSyCu9sxu1lg8YsOM246luzLdXKqyUWyQpIE";

var FOLDER_NAME = "Nexmora Website Uploads";
var ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
var MAX_BYTES = 10 * 1024 * 1024;

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    if (!isAdmin(body.token)) return reply({ error: "This login is not allowed to upload." });
    if (ALLOWED_TYPES.indexOf(body.type) === -1) return reply({ error: "Only JPG, PNG, WebP or GIF images." });

    var bytes = Utilities.base64Decode(body.data);
    if (bytes.length > MAX_BYTES) return reply({ error: "Image is larger than 10 MB." });

    var name = Date.now() + "_" + String(body.name || "image");
    var file = getFolder().createFile(Utilities.newBlob(bytes, body.type, name));
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    return reply({ url: "https://drive.google.com/thumbnail?id=" + file.getId() + "&sz=w2000" });
  } catch (err) {
    return reply({ error: String(err) });
  }
}

// Asks Firebase who the sign-in token belongs to, so strangers can't fill your Drive.
function isAdmin(token) {
  if (!token) return false;
  var res = UrlFetchApp.fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + FIREBASE_API_KEY,
    { method: "post", contentType: "application/json", payload: JSON.stringify({ idToken: token }), muteHttpExceptions: true }
  );
  if (res.getResponseCode() !== 200) return false;
  var user = (JSON.parse(res.getContentText()).users || [])[0];
  return Boolean(user && ADMIN_EMAILS.indexOf(user.email) !== -1);
}

function getFolder() {
  var found = DriveApp.getFoldersByName(FOLDER_NAME);
  return found.hasNext() ? found.next() : DriveApp.createFolder(FOLDER_NAME);
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
