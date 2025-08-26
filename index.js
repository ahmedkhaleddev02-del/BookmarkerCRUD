var siteName = document.getElementById("siteName");
var siteURL = document.getElementById("siteURL");

var testMessage = document.getElementById("testMessage");

var checkName = document.getElementById("checkName");
var checkUrl = document.getElementById("checkUrl");

var nonDataShowMessage = document.getElementById("nonDataShowMessage");

var websiteList = [];
if (JSON.parse(localStorage.getItem("websiteContainer") !== null)) {
  websiteList = JSON.parse(localStorage.getItem("websiteContainer"));
  displayData();
}

function addWebsite() {
  if (validationName() == true && validationUrl() == true) {
    var websites = {
      name: siteName.value,
      URL: siteURL.value,
    };
    websiteList.push(websites);
    localStorage.setItem("websiteContainer", JSON.stringify(websiteList));
    console.log(websiteList);
    displayData();
    clearForm();
    testMessage.classList.remove("d-none");
    testMessage.classList.remove("alert-danger");
    testMessage.classList.add("alert-success");
    testMessage.innerHTML = "Website added successfully!";
  } else {
    testMessage.classList.remove("d-none");
    testMessage.classList.add("alert-danger");
    testMessage.classList.remove("alert-success");
    testMessage.innerHTML = "can not be added";
  }
}

function displayData() {
  var cartona = "";
  if (websiteList.length === 0) {
    nonDataShowMessage.classList.remove("d-none");
    document.getElementById("displayTable").innerHTML = ""; // فضي الجدول
    return;
  } else {
    nonDataShowMessage.classList.add("d-none");
  }
  for (var i = 0; i < websiteList.length; i++) {
    cartona += `<tr>
        <td>${i}</td>
        <td>${websiteList[i].name}</td>
<td>
  <a class="btn btn-visit" href="${websiteList[i].URL}" target="_blank" rel="noopener noreferrer">
    <i class="bi bi-eye-fill"></i> Visit
  </a>
</td>

<td>
<button onclick = "deleteData(${i})" class="btn btn-delete"><i class="bi bi-trash-fill"></i> Delete</button>
</td>
      </tr>`;
  }
  document.getElementById("displayTable").innerHTML = cartona;
}

function deleteData(item) {
  websiteList.splice(item, 1);
  displayData();
  localStorage.setItem("websiteContainer", JSON.stringify(websiteList));
}

function clearForm() {
  siteName.value = null;
  siteURL.value = null;

  siteName.classList.remove("is-valid")
  siteURL.classList.remove("is-valid")
}

function validationUrl() {
  var text = siteURL.value;
  var regex = /^https:\/\/www\.[a-z]{3,9}\.com$/;
  //   testMessage.classList.remove("d-none");
  if (regex.test(text) == true) {
    siteURL.classList.add("is-valid");
    siteURL.classList.remove("is-invalid");
    checkUrl.classList.add("d-none");
    // testMessage.innerHTML = "valid url";
    return true;
  } else {
    siteURL.classList.add("is-invalid");
    siteURL.classList.remove("is-valid");
    checkUrl.classList.remove("d-none");
    // testMessage.innerHTML = "invalid url ";
    return false;
  }
}

function validationName() {
  var text = siteName.value;
  var regex = /^[a-z]{3,9}$/;
  if (regex.test(text) == true) {
    siteName.classList.add("is-valid");
    siteName.classList.remove("is-invalid");
    checkName.classList.add("d-none");
    return true;
  } else {
    siteName.classList.add("is-invalid");
    siteName.classList.remove("is-valid");
    checkName.classList.remove("d-none");
    return false;
  }
}
