// Mawjoodly Team Live, Shoutout & PDF Drive Relay (Google Apps Script)
// 1. Use a standard @gmail.com account (corporate Workspace domains often block "Anyone" access)
// 2. Create a new Google Sheet -> Extensions -> Apps Script
// 3. Paste this entire file into Code.gs and Save (Ctrl + S)
// 4. Select "authorizeDrive" in the top dropdown and click Run -> Review permissions -> Allow
// 5. Deploy -> New deployment -> Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 6. Copy the Web App URL (https://script.google.com/macros/s/.../exec)
//    and paste it into Mawjoodly Admin Settings -> Team Live & Shoutout Relay URL.

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || "{}");
    var action = (data.action || "heartbeat").toString();
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var statusSheet = ensureSheet(ss, "Status", ["User", "Department", "Company", "Status", "Detail", "Version", "LastSeenISO"]);
    var shoutSheet = ensureSheet(ss, "Shoutouts", ["ID", "Target", "From", "Message", "CreatedAt", "AckedBy"]);

    if (action === "heartbeat") {
      var user = (data.user_name || "").toString().trim();
      if (user) {
        upsertStatus(statusSheet, [
          user,
          (data.department || "").toString(),
          (data.company_name || "").toString(),
          (data.status || "checked_out").toString(),
          (data.detail || "").toString(),
          (data.version || "").toString(),
          new Date().toISOString()
        ]);
      }
      var pending = getPendingShoutouts(shoutSheet, user);
      return jsonOut({ ok: true, shoutouts: pending });
    }

    if (action === "ack") {
      var sid = (data.id || "").toString();
      var ackUser = (data.user_name || "").toString().trim();
      markAcked(shoutSheet, sid, ackUser);
      return jsonOut({ ok: true });
    }

    if (action === "list") {
      var rows = statusSheet.getDataRange().getValues();
      var members = [];
      for (var i = 1; i < rows.length; i++) {
        members.push({
          user_name: rows[i][0],
          department: rows[i][1],
          company_name: rows[i][2],
          status: rows[i][3],
          detail: rows[i][4],
          version: rows[i][5],
          last_seen: rows[i][6]
        });
      }
      return jsonOut({ ok: true, members: members });
    }

    if (action === "shoutout") {
      var id = "SH_" + new Date().getTime();
      shoutSheet.appendRow([
        id,
        (data.target || "ALL").toString().trim(),
        (data.from || "Admin").toString().trim(),
        (data.message || "").toString().trim(),
        new Date().toISOString(),
        ""
      ]);
      return jsonOut({ ok: true, id: id });
    }

    if (action === "upload_pdf") {
      var fileName = (data.file_name || "Daily_Attendance.pdf").toString().trim();
      var b64 = (data.pdf_base64 || "").toString();
      var uName = (data.user_name || "User").toString().replace(/[^a-zA-Z0-9_-]/g, "_");
      var dStr = (data.date_str || "Reports").toString().replace(/[^a-zA-Z0-9_-]/g, "");
      if (!b64) return jsonOut({ ok: false, error: "Empty PDF" });

      var rootFolder = getOrCreateFolder(DriveApp.getRootFolder(), "Mawjoodly Reports");
      var dayFolder = getOrCreateFolder(rootFolder, dStr || "Reports");
      var finalName = uName + "_" + fileName;
      var blob = Utilities.newBlob(Utilities.base64Decode(b64), "application/pdf", finalName);
      var file = dayFolder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return jsonOut({ ok: true, url: file.getUrl() });
    }

    return jsonOut({ ok: false, error: "Unknown action" });
  } catch (err) {
    return jsonOut({ ok: false, error: err.toString() });
  }
}

function ensureSheet(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
  }
  return sh;
}

function upsertStatus(sh, rowVals) {
  var data = sh.getDataRange().getValues();
  var key = rowVals[0].toLowerCase();
  for (var i = 1; i < data.length; i++) {
    if (data[i][0].toString().trim().toLowerCase() === key) {
      sh.getRange(i + 1, 1, 1, rowVals.length).setValues([rowVals]);
      return;
    }
  }
  sh.appendRow(rowVals);
}

function getPendingShoutouts(sh, user) {
  if (!user) return [];
  var data = sh.getDataRange().getValues();
  var out = [];
  var uLower = user.toLowerCase();
  var cutoff = new Date().getTime() - (24 * 60 * 60 * 1000);
  for (var i = 1; i < data.length; i++) {
    var id = data[i][0].toString();
    var target = data[i][1].toString().trim().toLowerCase();
    var createdMs = Date.parse(data[i][4]);
    if (!isNaN(createdMs) && createdMs < cutoff) continue;
    var ackedBy = (data[i][5] || "").toString().toLowerCase().split(",");
    if ((target === "all" || target === uLower) && ackedBy.indexOf(uLower) === -1) {
      out.push({
        id: id,
        from: data[i][2].toString(),
        message: data[i][3].toString(),
        created_at: data[i][4].toString()
      });
    }
  }
  return out;
}

function markAcked(sh, id, user) {
  if (!id || !user) return;
  var data = sh.getDataRange().getValues();
  var uLower = user.toLowerCase();
  for (var i = 1; i < data.length; i++) {
    if (data[i][0].toString() === id) {
      var cur = (data[i][5] || "").toString();
      var parts = cur ? cur.split(",") : [];
      var exists = false;
      for (var j = 0; j < parts.length; j++) {
        if (parts[j].trim().toLowerCase() === uLower) { exists = true; break; }
      }
      if (!exists) {
        parts.push(user);
        sh.getRange(i + 1, 6).setValue(parts.join(","));
      }
      return;
    }
  }
}

function getOrCreateFolder(parent, name) {
  var it = parent.getFoldersByName(name);
  if (it.hasNext()) return it.next();
  return parent.createFolder(name);
}

function authorizeDrive() {
  getOrCreateFolder(DriveApp.getRootFolder(), "Mawjoodly Reports");
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
