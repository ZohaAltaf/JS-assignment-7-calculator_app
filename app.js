var display = document.getElementById("display");
var exp = "";
var ops = ["+", "-", "*", "/", "%"];

function addVal(val) {
  var last = exp.slice(-1);

  if (ops.indexOf(val) !== -1) {
    if (exp === "" && val !== "-") {
      return;
    }
    if (ops.indexOf(last) !== -1) {
      exp = exp.slice(0, -1) + val;
      display.value = exp;
      return;
    }
  }

  if (val === ".") {
    var parts = exp.split(/[+\-*/%]/);
    var curr = parts[parts.length - 1];
    if (curr.indexOf(".") !== -1) {
      return;
    }
  }

  exp = exp + val;
  display.value = exp;
}

function clearAll() {
  exp = "";
  display.value = "0";
}

function deleteLast() {
  exp = exp.slice(0, -1);
  if (exp === "") {
    display.value = "0";
  } else {
    display.value = exp;
  }
}

function calcResult() {
  if (exp === "") {
    return;
  }

  try {
    var ans = eval(exp);
    if (!isFinite(ans)) {
      display.value = "Error";
      exp = "";
      return;
    }
    ans = Math.round(ans * 1000000) / 1000000;
    exp = String(ans);
    display.value = exp;
  } catch (e) {
    display.value = "Error";
    exp = "";
  }
}