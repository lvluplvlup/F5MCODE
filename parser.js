let COMMANDS = {};

// تحميل commands.json
fetch("commands.json")
  .then(res => res.json())
  .then(data => {
    COMMANDS = data;
  });

function translateF5M(code) {
  let lines = code.split("\n");
  let output = [];

  for (let line of lines) {
    let newLine = line;

    for (let key in COMMANDS) {
      let value = COMMANDS[key];
      let regex = new RegExp(`\\b${key}\\b`, "g");
      newLine = newLine.replace(regex, value);
    }

    output.push(newLine);
  }

  return output.join("\n");
}