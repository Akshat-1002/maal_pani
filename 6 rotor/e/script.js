document.addEventListener('DOMContentLoaded', function() {
  // Updated to 6 rotors (I-VI)
  const rotors = {
    I: "EKMFLGDQVZNTOWYHXUSPAIBRCJ",
    II: "AJDKSIRUXBLHWTMCQGZNPYFVOE",
    III: "BDFHJLCPRTXVZNYEIWGAKMUSQO",
    IV: "ESOVPZJAYQUIRHXLNFTGKDCMWB", 
    V: "VZBRGITYUPSDNHLXAWMJQOFECK",
    VI: "JPGVOUMFYQBENHZRDKASXLICTW"
  };

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let plugboardMap = {};

  // Plugboard functions remain unchanged
  function updatePlugboardMap() {
    const newMap = {};
    const usedLetters = new Set();
    let hasError = false;

    document.querySelectorAll('.plugboard-pair').forEach(pair => {
      const inputA = pair.querySelector('.plug-a').value.toUpperCase();
      const inputB = pair.querySelector('.plug-b').value.toUpperCase();

      if (inputA && inputB) {
        if (!alphabet.includes(inputA) || !alphabet.includes(inputB) ||
            inputA === inputB || usedLetters.has(inputA) || usedLetters.has(inputB)) {
          pair.style.border = "1px solid red";
          hasError = true;
          return;
        }
        newMap[inputA] = inputB;
        newMap[inputB] = inputA;
        usedLetters.add(inputA).add(inputB);
        pair.style.border = "";
      } else if (inputA || inputB) {
        pair.style.border = "1px solid orange";
        hasError = true;
      } else {
        pair.style.border = "";
      }
    });

    if (!hasError) plugboardMap = newMap;
  }

  function addPlugboardPair() {
    const pairDiv = document.createElement("div");
    pairDiv.className = "plugboard-pair";
    
    ['A', 'B'].forEach((type, i) => {
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 1;
      input.className = `plug-${type.toLowerCase()}`;
      input.placeholder = type;
      input.addEventListener("input", updatePlugboardMap);
      if (i === 0) input.focus();
      pairDiv.appendChild(input);
      if (i === 0) pairDiv.appendChild(document.createTextNode(" ↔ "));
    });

    document.getElementById("plugboard-pairs").appendChild(pairDiv);
    updatePlugboardMap();
  }

  // Encryption function remains unchanged
  function encryptChar(char, rotor, rotorOffset) {
    if (!alphabet.includes(char.toUpperCase())) return char;

    const isUpper = char === char.toUpperCase();
    let processedChar = char.toUpperCase();

    // Plugboard in
    processedChar = plugboardMap[processedChar] || processedChar;

    // Rotor transformation
    const inputIndex = (alphabet.indexOf(processedChar) + rotorOffset) % 26;
    const encryptedChar = rotor[inputIndex];
    const finalIndex = (alphabet.indexOf(encryptedChar) - rotorOffset + 26) % 26;
    processedChar = alphabet[finalIndex];

    // Plugboard out
    processedChar = plugboardMap[processedChar] || processedChar;

    return isUpper ? processedChar : processedChar.toLowerCase();
  }

  // Initialize (unchanged except for the 6-rotor support)
  function init() {
    addPlugboardPair();
    
    document.getElementById("message").addEventListener("input", encryptMessage);
    document.getElementById("rotorPos1").addEventListener("input", function() {
      if (this.value.length > 1) this.value = this.value.slice(0, 1);
      encryptMessage();
    });
    document.getElementById("rotor1").addEventListener("change", encryptMessage);
    document.getElementById("add-pair").addEventListener("click", addPlugboardPair);
    
    encryptMessage();
  }

  function encryptMessage() {
    try {
      const rotor = rotors[document.getElementById("rotor1").value];
      const rotorOffset = alphabet.indexOf(document.getElementById("rotorPos1").value.toUpperCase());
      let encrypted = "";

      for (let i = 0; i < document.getElementById("message").value.length; i++) {
        encrypted += encryptChar(
          document.getElementById("message").value[i], 
          rotor, 
          (rotorOffset + i) % 26
        );
      }

      document.getElementById("outputText").textContent = encrypted;
    } catch (error) {
      console.error("Encryption error:", error);
    }
  }

  init();
});